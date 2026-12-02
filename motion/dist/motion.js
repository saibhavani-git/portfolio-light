var YE = Object.defineProperty;
var KE = (n, a, i) => a in n ? YE(n, a, { enumerable: !0, configurable: !0, writable: !0, value: i }) : n[a] = i;
var Ke = (n, a, i) => KE(n, typeof a != "symbol" ? a + "" : a, i);
function XE(n) {
  return n && n.__esModule && Object.prototype.hasOwnProperty.call(n, "default") ? n.default : n;
}
var zh = { exports: {} }, su = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var bb;
function QE() {
  if (bb) return su;
  bb = 1;
  var n = Symbol.for("react.transitional.element"), a = Symbol.for("react.fragment");
  function i(l, u, s) {
    var m = null;
    if (s !== void 0 && (m = "" + s), u.key !== void 0 && (m = "" + u.key), "key" in u) {
      s = {};
      for (var p in u)
        p !== "key" && (s[p] = u[p]);
    } else s = u;
    return u = s.ref, {
      $$typeof: n,
      type: l,
      key: m,
      ref: u !== void 0 ? u : null,
      props: s
    };
  }
  return su.Fragment = a, su.jsx = i, su.jsxs = i, su;
}
var wb;
function ZE() {
  return wb || (wb = 1, zh.exports = QE()), zh.exports;
}
var x = ZE(), Lh = { exports: {} }, cu = {}, jh = { exports: {} }, Fh = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Sb;
function WE() {
  return Sb || (Sb = 1, (function(n) {
    function a($, D) {
      var z = $.length;
      $.push(D);
      e: for (; 0 < z; ) {
        var U = z - 1 >>> 1, ee = $[U];
        if (0 < u(ee, D))
          $[U] = D, $[z] = ee, z = U;
        else break e;
      }
    }
    function i($) {
      return $.length === 0 ? null : $[0];
    }
    function l($) {
      if ($.length === 0) return null;
      var D = $[0], z = $.pop();
      if (z !== D) {
        $[0] = z;
        e: for (var U = 0, ee = $.length, oe = ee >>> 1; U < oe; ) {
          var fe = 2 * (U + 1) - 1, ue = $[fe], _ = fe + 1, j = $[_];
          if (0 > u(ue, z))
            _ < ee && 0 > u(j, ue) ? ($[U] = j, $[_] = z, U = _) : ($[U] = ue, $[fe] = z, U = fe);
          else if (_ < ee && 0 > u(j, z))
            $[U] = j, $[_] = z, U = _;
          else break e;
        }
      }
      return D;
    }
    function u($, D) {
      var z = $.sortIndex - D.sortIndex;
      return z !== 0 ? z : $.id - D.id;
    }
    if (n.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var s = performance;
      n.unstable_now = function() {
        return s.now();
      };
    } else {
      var m = Date, p = m.now();
      n.unstable_now = function() {
        return m.now() - p;
      };
    }
    var h = [], y = [], g = 1, v = null, b = 3, S = !1, C = !1, E = !1, A = !1, N = typeof setTimeout == "function" ? setTimeout : null, M = typeof clearTimeout == "function" ? clearTimeout : null, T = typeof setImmediate < "u" ? setImmediate : null;
    function I($) {
      for (var D = i(y); D !== null; ) {
        if (D.callback === null) l(y);
        else if (D.startTime <= $)
          l(y), D.sortIndex = D.expirationTime, a(h, D);
        else break;
        D = i(y);
      }
    }
    function L($) {
      if (E = !1, I($), !C)
        if (i(h) !== null)
          C = !0, O || (O = !0, J());
        else {
          var D = i(y);
          D !== null && re(L, D.startTime - $);
        }
    }
    var O = !1, k = -1, V = 5, q = -1;
    function X() {
      return A ? !0 : !(n.unstable_now() - q < V);
    }
    function G() {
      if (A = !1, O) {
        var $ = n.unstable_now();
        q = $;
        var D = !0;
        try {
          e: {
            C = !1, E && (E = !1, M(k), k = -1), S = !0;
            var z = b;
            try {
              t: {
                for (I($), v = i(h); v !== null && !(v.expirationTime > $ && X()); ) {
                  var U = v.callback;
                  if (typeof U == "function") {
                    v.callback = null, b = v.priorityLevel;
                    var ee = U(
                      v.expirationTime <= $
                    );
                    if ($ = n.unstable_now(), typeof ee == "function") {
                      v.callback = ee, I($), D = !0;
                      break t;
                    }
                    v === i(h) && l(h), I($);
                  } else l(h);
                  v = i(h);
                }
                if (v !== null) D = !0;
                else {
                  var oe = i(y);
                  oe !== null && re(
                    L,
                    oe.startTime - $
                  ), D = !1;
                }
              }
              break e;
            } finally {
              v = null, b = z, S = !1;
            }
            D = void 0;
          }
        } finally {
          D ? J() : O = !1;
        }
      }
    }
    var J;
    if (typeof T == "function")
      J = function() {
        T(G);
      };
    else if (typeof MessageChannel < "u") {
      var Y = new MessageChannel(), W = Y.port2;
      Y.port1.onmessage = G, J = function() {
        W.postMessage(null);
      };
    } else
      J = function() {
        N(G, 0);
      };
    function re($, D) {
      k = N(function() {
        $(n.unstable_now());
      }, D);
    }
    n.unstable_IdlePriority = 5, n.unstable_ImmediatePriority = 1, n.unstable_LowPriority = 4, n.unstable_NormalPriority = 3, n.unstable_Profiling = null, n.unstable_UserBlockingPriority = 2, n.unstable_cancelCallback = function($) {
      $.callback = null;
    }, n.unstable_forceFrameRate = function($) {
      0 > $ || 125 < $ ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : V = 0 < $ ? Math.floor(1e3 / $) : 5;
    }, n.unstable_getCurrentPriorityLevel = function() {
      return b;
    }, n.unstable_next = function($) {
      switch (b) {
        case 1:
        case 2:
        case 3:
          var D = 3;
          break;
        default:
          D = b;
      }
      var z = b;
      b = D;
      try {
        return $();
      } finally {
        b = z;
      }
    }, n.unstable_requestPaint = function() {
      A = !0;
    }, n.unstable_runWithPriority = function($, D) {
      switch ($) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          $ = 3;
      }
      var z = b;
      b = $;
      try {
        return D();
      } finally {
        b = z;
      }
    }, n.unstable_scheduleCallback = function($, D, z) {
      var U = n.unstable_now();
      switch (typeof z == "object" && z !== null ? (z = z.delay, z = typeof z == "number" && 0 < z ? U + z : U) : z = U, $) {
        case 1:
          var ee = -1;
          break;
        case 2:
          ee = 250;
          break;
        case 5:
          ee = 1073741823;
          break;
        case 4:
          ee = 1e4;
          break;
        default:
          ee = 5e3;
      }
      return ee = z + ee, $ = {
        id: g++,
        callback: D,
        priorityLevel: $,
        startTime: z,
        expirationTime: ee,
        sortIndex: -1
      }, z > U ? ($.sortIndex = z, a(y, $), i(h) === null && $ === i(y) && (E ? (M(k), k = -1) : E = !0, re(L, z - U))) : ($.sortIndex = ee, a(h, $), C || S || (C = !0, O || (O = !0, J()))), $;
    }, n.unstable_shouldYield = X, n.unstable_wrapCallback = function($) {
      var D = b;
      return function() {
        var z = b;
        b = D;
        try {
          return $.apply(this, arguments);
        } finally {
          b = z;
        }
      };
    };
  })(Fh)), Fh;
}
var Eb;
function JE() {
  return Eb || (Eb = 1, jh.exports = WE()), jh.exports;
}
var kh = { exports: {} }, De = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var xb;
function ex() {
  if (xb) return De;
  xb = 1;
  var n = Symbol.for("react.transitional.element"), a = Symbol.for("react.portal"), i = Symbol.for("react.fragment"), l = Symbol.for("react.strict_mode"), u = Symbol.for("react.profiler"), s = Symbol.for("react.consumer"), m = Symbol.for("react.context"), p = Symbol.for("react.forward_ref"), h = Symbol.for("react.suspense"), y = Symbol.for("react.memo"), g = Symbol.for("react.lazy"), v = Symbol.for("react.activity"), b = Symbol.for("react.view_transition"), S = Symbol.iterator;
  function C(_) {
    return _ === null || typeof _ != "object" ? null : (_ = S && _[S] || _["@@iterator"], typeof _ == "function" ? _ : null);
  }
  var E = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, A = Object.assign, N = {};
  function M(_, j, H) {
    this.props = _, this.context = j, this.refs = N, this.updater = H || E;
  }
  M.prototype.isReactComponent = {}, M.prototype.setState = function(_, j) {
    if (typeof _ != "object" && typeof _ != "function" && _ != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, _, j, "setState");
  }, M.prototype.forceUpdate = function(_) {
    this.updater.enqueueForceUpdate(this, _, "forceUpdate");
  };
  function T() {
  }
  T.prototype = M.prototype;
  function I(_, j, H) {
    this.props = _, this.context = j, this.refs = N, this.updater = H || E;
  }
  var L = I.prototype = new T();
  L.constructor = I, A(L, M.prototype), L.isPureReactComponent = !0;
  var O = Array.isArray;
  function k() {
  }
  var V = { H: null, A: null, T: null, S: null }, q = Object.prototype.hasOwnProperty;
  function X(_, j, H) {
    var P = H.ref;
    return {
      $$typeof: n,
      type: _,
      key: j,
      ref: P !== void 0 ? P : null,
      props: H
    };
  }
  function G(_, j) {
    return X(_.type, j, _.props);
  }
  function J(_) {
    return typeof _ == "object" && _ !== null && _.$$typeof === n;
  }
  function Y(_) {
    var j = { "=": "=0", ":": "=2" };
    return "$" + _.replace(/[=:]/g, function(H) {
      return j[H];
    });
  }
  var W = /\/+/g;
  function re(_, j) {
    return typeof _ == "object" && _ !== null && _.key != null ? Y("" + _.key) : j.toString(36);
  }
  function $(_) {
    switch (_.status) {
      case "fulfilled":
        return _.value;
      case "rejected":
        throw _.reason;
      default:
        switch (typeof _.status == "string" ? _.then(k, k) : (_.status = "pending", _.then(
          function(j) {
            _.status === "pending" && (_.status = "fulfilled", _.value = j);
          },
          function(j) {
            _.status === "pending" && (_.status = "rejected", _.reason = j);
          }
        )), _.status) {
          case "fulfilled":
            return _.value;
          case "rejected":
            throw _.reason;
        }
    }
    throw _;
  }
  function D(_, j, H, P, ne) {
    var de = typeof _;
    (de === "undefined" || de === "boolean") && (_ = null);
    var se = !1;
    if (_ === null) se = !0;
    else
      switch (de) {
        case "bigint":
        case "string":
        case "number":
          se = !0;
          break;
        case "object":
          switch (_.$$typeof) {
            case n:
            case a:
              se = !0;
              break;
            case g:
              return se = _._init, D(
                se(_._payload),
                j,
                H,
                P,
                ne
              );
          }
      }
    if (se)
      return ne = ne(_), se = P === "" ? "." + re(_, 0) : P, O(ne) ? (H = "", se != null && (H = se.replace(W, "$&/") + "/"), D(ne, j, H, "", function(ve) {
        return ve;
      })) : ne != null && (J(ne) && (ne = G(
        ne,
        H + (ne.key == null || _ && _.key === ne.key ? "" : ("" + ne.key).replace(
          W,
          "$&/"
        ) + "/") + se
      )), j.push(ne)), 1;
    se = 0;
    var ae = P === "" ? "." : P + ":";
    if (O(_))
      for (var ce = 0; ce < _.length; ce++)
        P = _[ce], de = ae + re(P, ce), se += D(
          P,
          j,
          H,
          de,
          ne
        );
    else if (ce = C(_), typeof ce == "function")
      for (_ = ce.call(_), ce = 0; !(P = _.next()).done; )
        P = P.value, de = ae + re(P, ce++), se += D(
          P,
          j,
          H,
          de,
          ne
        );
    else if (de === "object") {
      if (typeof _.then == "function")
        return D(
          $(_),
          j,
          H,
          P,
          ne
        );
      throw j = String(_), Error(
        "Objects are not valid as a React child (found: " + (j === "[object Object]" ? "object with keys {" + Object.keys(_).join(", ") + "}" : j) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return se;
  }
  function z(_, j, H) {
    if (_ == null) return _;
    var P = [], ne = 0;
    return D(_, P, "", "", function(de) {
      return j.call(H, de, ne++);
    }), P;
  }
  function U(_) {
    if (_._status === -1) {
      var j = _._result, H = j();
      H.then(
        function(P) {
          (_._status === 0 || _._status === -1) && (_._status = 1, _._result = P, H.status === void 0 && (H.status = "fulfilled", H.value = P));
        },
        function(P) {
          (_._status === 0 || _._status === -1) && (_._status = 2, _._result = P, H.status === void 0 && (H.status = "rejected", H.reason = P));
        }
      ), _._status === -1 && (_._status = 0, _._result = H);
    }
    if (_._status === 1) return _._result.default;
    throw _._result;
  }
  var ee = typeof reportError == "function" ? reportError : function(_) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var j = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof _ == "object" && _ !== null && typeof _.message == "string" ? String(_.message) : String(_),
        error: _
      });
      if (!window.dispatchEvent(j)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", _);
      return;
    }
    console.error(_);
  };
  function oe(_) {
    var j = V.T, H = {};
    H.types = j !== null ? j.types : null, V.T = H;
    try {
      var P = _(), ne = V.S;
      ne !== null && ne(H, P), typeof P == "object" && P !== null && typeof P.then == "function" && P.then(k, ee);
    } catch (de) {
      ee(de);
    } finally {
      j !== null && H.types !== null && (j.types = H.types), V.T = j;
    }
  }
  function fe(_) {
    var j = V.T;
    if (j !== null) {
      var H = j.types;
      H === null ? j.types = [_] : H.indexOf(_) === -1 && H.push(_);
    } else oe(fe.bind(null, _));
  }
  var ue = {
    map: z,
    forEach: function(_, j, H) {
      z(
        _,
        function() {
          j.apply(this, arguments);
        },
        H
      );
    },
    count: function(_) {
      var j = 0;
      return z(_, function() {
        j++;
      }), j;
    },
    toArray: function(_) {
      return z(_, function(j) {
        return j;
      }) || [];
    },
    only: function(_) {
      if (!J(_))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return _;
    }
  };
  return De.Activity = v, De.Children = ue, De.Component = M, De.Fragment = i, De.Profiler = u, De.PureComponent = I, De.StrictMode = l, De.Suspense = h, De.ViewTransition = b, De.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = V, De.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(_) {
      return V.H.useMemoCache(_);
    }
  }, De.addTransitionType = fe, De.cache = function(_) {
    return function() {
      return _.apply(null, arguments);
    };
  }, De.cacheSignal = function() {
    return null;
  }, De.cloneElement = function(_, j, H) {
    if (_ == null)
      throw Error(
        "The argument must be a React element, but you passed " + _ + "."
      );
    var P = A({}, _.props), ne = _.key;
    if (j != null)
      for (de in j.key !== void 0 && (ne = "" + j.key), j)
        !q.call(j, de) || de === "key" || de === "__self" || de === "__source" || de === "ref" && j.ref === void 0 || (P[de] = j[de]);
    var de = arguments.length - 2;
    if (de === 1) P.children = H;
    else if (1 < de) {
      for (var se = Array(de), ae = 0; ae < de; ae++)
        se[ae] = arguments[ae + 2];
      P.children = se;
    }
    return X(_.type, ne, P);
  }, De.createContext = function(_) {
    return _ = {
      $$typeof: m,
      _currentValue: _,
      _currentValue2: _,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, _.Provider = _, _.Consumer = {
      $$typeof: s,
      _context: _
    }, _;
  }, De.createElement = function(_, j, H) {
    var P, ne = {}, de = null;
    if (j != null)
      for (P in j.key !== void 0 && (de = "" + j.key), j)
        q.call(j, P) && P !== "key" && P !== "__self" && P !== "__source" && (ne[P] = j[P]);
    var se = arguments.length - 2;
    if (se === 1) ne.children = H;
    else if (1 < se) {
      for (var ae = Array(se), ce = 0; ce < se; ce++)
        ae[ce] = arguments[ce + 2];
      ne.children = ae;
    }
    if (_ && _.defaultProps)
      for (P in se = _.defaultProps, se)
        ne[P] === void 0 && (ne[P] = se[P]);
    return X(_, de, ne);
  }, De.createRef = function() {
    return { current: null };
  }, De.forwardRef = function(_) {
    return { $$typeof: p, render: _ };
  }, De.isValidElement = J, De.lazy = function(_) {
    return {
      $$typeof: g,
      _payload: { _status: -1, _result: _ },
      _init: U
    };
  }, De.memo = function(_, j) {
    return {
      $$typeof: y,
      type: _,
      compare: j === void 0 ? null : j
    };
  }, De.startTransition = oe, De.unstable_useCacheRefresh = function() {
    return V.H.useCacheRefresh();
  }, De.use = function(_) {
    return V.H.use(_);
  }, De.useActionState = function(_, j, H) {
    return V.H.useActionState(_, j, H);
  }, De.useCallback = function(_, j) {
    return V.H.useCallback(_, j);
  }, De.useContext = function(_) {
    return V.H.useContext(_);
  }, De.useDebugValue = function() {
  }, De.useDeferredValue = function(_, j) {
    return V.H.useDeferredValue(_, j);
  }, De.useEffect = function(_, j) {
    return V.H.useEffect(_, j);
  }, De.useEffectEvent = function(_) {
    return V.H.useEffectEvent(_);
  }, De.useId = function() {
    return V.H.useId();
  }, De.useImperativeHandle = function(_, j, H) {
    return V.H.useImperativeHandle(_, j, H);
  }, De.useInsertionEffect = function(_, j) {
    return V.H.useInsertionEffect(_, j);
  }, De.useLayoutEffect = function(_, j) {
    return V.H.useLayoutEffect(_, j);
  }, De.useMemo = function(_, j) {
    return V.H.useMemo(_, j);
  }, De.useOptimistic = function(_, j) {
    return V.H.useOptimistic(_, j);
  }, De.useReducer = function(_, j, H) {
    return V.H.useReducer(_, j, H);
  }, De.useRef = function(_) {
    return V.H.useRef(_);
  }, De.useState = function(_) {
    return V.H.useState(_);
  }, De.useSyncExternalStore = function(_, j, H) {
    return V.H.useSyncExternalStore(
      _,
      j,
      H
    );
  }, De.useTransition = function() {
    return V.H.useTransition();
  }, De.version = "19.3.1", De;
}
var Cb;
function Z0() {
  return Cb || (Cb = 1, kh.exports = ex()), kh.exports;
}
var Ph = { exports: {} }, nn = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Tb;
function tx() {
  if (Tb) return nn;
  Tb = 1;
  var n = Z0();
  function a(g) {
    var v = "https://react.dev/errors/" + g;
    if (1 < arguments.length) {
      v += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var b = 2; b < arguments.length; b++)
        v += "&args[]=" + encodeURIComponent(arguments[b]);
    }
    return "Minified React error #" + g + "; visit " + v + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function i() {
  }
  var l = {
    d: {
      f: i,
      r: function() {
        throw Error(a(522));
      },
      D: i,
      C: i,
      L: i,
      m: i,
      X: i,
      S: i,
      M: i
    },
    p: 0,
    findDOMNode: null
  }, u = Symbol.for("react.portal"), s = Symbol.for("react.recoverable"), m = Symbol.for("react.optimistic_key");
  function p(g, v, b) {
    var S = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: u,
      key: S == null ? null : S === m ? m : "" + S,
      children: g,
      containerInfo: v,
      implementation: b
    };
  }
  var h = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function y(g, v) {
    if (g === "font") return "";
    if (typeof v == "string")
      return v === "use-credentials" ? v : "";
  }
  return nn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = l, nn.browser = function(g) {
    return { $$typeof: s, _reason: g };
  }, nn.createPortal = function(g, v) {
    var b = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!v || v.nodeType !== 1 && v.nodeType !== 9 && v.nodeType !== 11)
      throw Error(a(299));
    return p(g, v, null, b);
  }, nn.flushSync = function(g) {
    var v = h.T, b = l.p;
    try {
      if (h.T = null, l.p = 2, g) return g();
    } finally {
      h.T = v, l.p = b, l.d.f();
    }
  }, nn.preconnect = function(g, v) {
    typeof g == "string" && (v ? (v = v.crossOrigin, v = typeof v == "string" ? v === "use-credentials" ? v : "" : void 0) : v = null, l.d.C(g, v));
  }, nn.prefetchDNS = function(g) {
    typeof g == "string" && l.d.D(g);
  }, nn.preinit = function(g, v) {
    if (typeof g == "string" && v && typeof v.as == "string") {
      var b = v.as, S = y(b, v.crossOrigin), C = typeof v.integrity == "string" ? v.integrity : void 0, E = typeof v.fetchPriority == "string" ? v.fetchPriority : void 0;
      b === "style" ? l.d.S(
        g,
        typeof v.precedence == "string" ? v.precedence : void 0,
        {
          crossOrigin: S,
          integrity: C,
          fetchPriority: E
        }
      ) : b === "script" && l.d.X(g, {
        crossOrigin: S,
        integrity: C,
        fetchPriority: E,
        nonce: typeof v.nonce == "string" ? v.nonce : void 0
      });
    }
  }, nn.preinitModule = function(g, v) {
    if (typeof g == "string")
      if (typeof v == "object" && v !== null) {
        if (v.as == null || v.as === "script") {
          var b = y(
            v.as,
            v.crossOrigin
          );
          l.d.M(g, {
            crossOrigin: b,
            integrity: typeof v.integrity == "string" ? v.integrity : void 0,
            nonce: typeof v.nonce == "string" ? v.nonce : void 0,
            fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0
          });
        }
      } else v == null && l.d.M(g);
  }, nn.preload = function(g, v) {
    if (typeof g == "string" && typeof v == "object" && v !== null && typeof v.as == "string") {
      var b = v.as, S = y(b, v.crossOrigin);
      l.d.L(g, b, {
        crossOrigin: S,
        integrity: typeof v.integrity == "string" ? v.integrity : void 0,
        nonce: typeof v.nonce == "string" ? v.nonce : void 0,
        type: typeof v.type == "string" ? v.type : void 0,
        fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0,
        referrerPolicy: typeof v.referrerPolicy == "string" ? v.referrerPolicy : void 0,
        imageSrcSet: typeof v.imageSrcSet == "string" ? v.imageSrcSet : void 0,
        imageSizes: typeof v.imageSizes == "string" ? v.imageSizes : void 0,
        media: typeof v.media == "string" ? v.media : void 0
      });
    }
  }, nn.preloadModule = function(g, v) {
    if (typeof g == "string")
      if (v) {
        var b = y(v.as, v.crossOrigin);
        l.d.m(g, {
          as: typeof v.as == "string" && v.as !== "script" ? v.as : void 0,
          crossOrigin: b,
          integrity: typeof v.integrity == "string" ? v.integrity : void 0,
          nonce: typeof v.nonce == "string" ? v.nonce : void 0,
          fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0
        });
      } else l.d.m(g);
  }, nn.requestFormReset = function(g) {
    l.d.r(g);
  }, nn.unstable_batchedUpdates = function(g, v) {
    return g(v);
  }, nn.useFormState = function(g, v, b) {
    return h.H.useFormState(g, v, b);
  }, nn.useFormStatus = function() {
    return h.H.useHostTransitionStatus();
  }, nn.version = "19.3.1", nn;
}
var Rb;
function K2() {
  if (Rb) return Ph.exports;
  Rb = 1;
  function n() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (a) {
        console.error(a);
      }
  }
  return n(), Ph.exports = tx(), Ph.exports;
}
/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Mb;
function nx() {
  if (Mb) return cu;
  Mb = 1;
  var n = JE(), a = Z0(), i = K2();
  function l(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var r = 2; r < arguments.length; r++)
        t += "&args[]=" + encodeURIComponent(arguments[r]);
    }
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function u(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function s(e) {
    for (var t = e, r = t; r && !r.alternate; )
      t = r, (t.flags & 4098) !== 0 && (e = t.return), r = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? e : null;
  }
  function m(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function p(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function h(e) {
    if (s(e) !== e)
      throw Error(l(188));
  }
  function y(e) {
    var t = e.alternate;
    if (!t) {
      if (t = s(e), t === null) throw Error(l(188));
      return t !== e ? null : e;
    }
    for (var r = e, o = t; ; ) {
      var c = r.return;
      if (c === null) break;
      var f = c.alternate;
      if (f === null) {
        if (o = c.return, o !== null) {
          r = o;
          continue;
        }
        break;
      }
      if (c.child === f.child) {
        for (f = c.child; f; ) {
          if (f === r) return h(c), e;
          if (f === o) return h(c), t;
          f = f.sibling;
        }
        throw Error(l(188));
      }
      if (r.return !== o.return) r = c, o = f;
      else {
        for (var w = !1, R = c.child; R; ) {
          if (R === r) {
            w = !0, r = c, o = f;
            break;
          }
          if (R === o) {
            w = !0, o = c, r = f;
            break;
          }
          R = R.sibling;
        }
        if (!w) {
          for (R = f.child; R; ) {
            if (R === r) {
              w = !0, r = f, o = c;
              break;
            }
            if (R === o) {
              w = !0, o = f, r = c;
              break;
            }
            R = R.sibling;
          }
          if (!w) throw Error(l(189));
        }
      }
      if (r.alternate !== o) throw Error(l(190));
    }
    if (r.tag !== 3) throw Error(l(188));
    return r.stateNode.current === r ? e : t;
  }
  function g(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = g(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  function v(e, t, r, o, c, f) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && r(e, o, c, f) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && v(
        e.child,
        t,
        r,
        o,
        c,
        f
      ))
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function b(e) {
    for (e = e.return; e !== null; ) {
      if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
      e = e.return;
    }
    return null;
  }
  function S(e) {
    var t = !1;
    for (e = e.return; e !== null && (e.tag === 4 && (t = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27)); )
      e = e.return;
    return t;
  }
  function C(e) {
    var t = [null, null], r = b(e);
    return r === null || E(
      t,
      e,
      r.child,
      { foundSelf: !1 }
    ), t;
  }
  function E(e, t, r, o) {
    for (; r !== null; ) {
      if (r === t) o.foundSelf = !0;
      else if (r.tag === 5 || r.tag === 27 || r.tag === 6) {
        if (o.foundSelf) return e[1] = r, !0;
        e[0] = r;
      } else if ((r.tag !== 22 || r.memoizedState === null) && E(
        e,
        t,
        r.child,
        o
      ))
        return !0;
      r = r.sibling;
    }
    return !1;
  }
  function A(e) {
    switch (e.tag) {
      case 5:
      case 27:
      case 6:
        return e.stateNode;
      case 3:
        return e.stateNode.containerInfo;
      default:
        throw Error(l(559));
    }
  }
  var N = null, M = null;
  function T(e, t, r) {
    return e === r ? !0 : e === t ? (N = e, !0) : !1;
  }
  function I(e, t, r) {
    return e === r ? (M = e, !1) : e === t ? (M !== null && (N = e), !0) : !1;
  }
  function L(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function O(e, t, r) {
    for (var o = 0, c = e; c; c = r(c)) o++;
    c = 0;
    for (var f = t; f; f = r(f)) c++;
    for (; 0 < o - c; ) e = r(e), o--;
    for (; 0 < c - o; ) t = r(t), c--;
    for (; o--; ) {
      if (e === t || t !== null && e === t.alternate)
        return e;
      e = r(e), t = r(t);
    }
    return null;
  }
  var k = Object.assign, V = Symbol.for("react.element"), q = Symbol.for("react.transitional.element"), X = Symbol.for("react.portal"), G = Symbol.for("react.fragment"), J = Symbol.for("react.strict_mode"), Y = Symbol.for("react.profiler"), W = Symbol.for("react.consumer"), re = Symbol.for("react.context"), $ = Symbol.for("react.forward_ref"), D = Symbol.for("react.suspense"), z = Symbol.for("react.suspense_list"), U = Symbol.for("react.memo"), ee = Symbol.for("react.lazy"), oe = Symbol.for("react.activity"), fe = Symbol.for("react.legacy_hidden"), ue = Symbol.for("react.memo_cache_sentinel"), _ = Symbol.for("react.view_transition"), j = Symbol.for("react.recoverable"), H = Symbol.iterator;
  function P(e) {
    return e === null || typeof e != "object" ? null : (e = H && e[H] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var ne = Symbol.for("react.client.reference");
  function de(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === ne ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case G:
        return "Fragment";
      case Y:
        return "Profiler";
      case J:
        return "StrictMode";
      case D:
        return "Suspense";
      case z:
        return "SuspenseList";
      case oe:
        return "Activity";
      case _:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case X:
          return "Portal";
        case re:
          return e.displayName || "Context";
        case W:
          return (e._context.displayName || "Context") + ".Consumer";
        case $:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case U:
          return t = e.displayName || null, t !== null ? t : de(e.type) || "Memo";
        case ee:
          t = e._payload, e = e._init;
          try {
            return de(e(t));
          } catch {
          }
      }
    return null;
  }
  var se = Array.isArray, ae = a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ce = i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ve = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, we = [], xe = -1;
  function je(e) {
    return { current: e };
  }
  function Ce(e) {
    0 > xe || (e.current = we[xe], we[xe] = null, xe--);
  }
  function Re(e, t) {
    xe++, we[xe] = e.current, e.current = t;
  }
  var Pe = je(null), Ne = je(null), Qe = je(null), mt = je(null);
  function ge(e, t) {
    switch (Re(Qe, t), Re(Ne, e), Re(Pe, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? A1(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = A1(t), e = N1(t, e);
        else
          switch (e) {
            case "svg":
              e = 1;
              break;
            case "math":
              e = 2;
              break;
            default:
              e = 0;
          }
    }
    Ce(Pe), Re(Pe, e);
  }
  function Oe() {
    Ce(Pe), Ce(Ne), Ce(Qe);
  }
  function Le(e) {
    var t = e.memoizedState;
    t !== null && (Po._currentValue = t.memoizedState, Re(mt, e)), t = Pe.current;
    var r = N1(t, e.type);
    t !== r && (Re(Ne, e), Re(Pe, r));
  }
  function Ae(e) {
    Ne.current === e && (Ce(Pe), Ce(Ne)), mt.current === e && (Ce(mt), Po._currentValue = ve);
  }
  var Me, Ht;
  function ht(e) {
    if (Me === void 0)
      try {
        throw Error();
      } catch (r) {
        var t = r.stack.trim().match(/\n( *(at )?)/);
        Me = t && t[1] || "", Ht = -1 < r.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < r.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Me + e + Ht;
  }
  var Ct = !1;
  function Mt(e, t) {
    if (!e || Ct) return "";
    Ct = !0;
    var r = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var o = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var he = function() {
                throw Error();
              };
              if (Object.defineProperty(he.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(he, []);
                } catch (be) {
                  var K = be;
                }
                Reflect.construct(e, [], he);
              } else {
                try {
                  he.call();
                } catch (be) {
                  K = be;
                }
                he = !1;
                try {
                  var ie = Object.getOwnPropertyDescriptor(
                    e.prototype,
                    "props"
                  );
                  Object.defineProperty(e.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), he = !0, new e();
                } finally {
                  he && (ie !== void 0 ? Object.defineProperty(e.prototype, "props", ie) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (be) {
                K = be;
              }
              (he = e()) && typeof he.catch == "function" && he.catch(function() {
              });
            }
          } catch (be) {
            if (be && K && typeof be.stack == "string")
              return [be.stack, K.stack];
          }
          return [null, null];
        }
      };
      o.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var c = Object.getOwnPropertyDescriptor(
        o.DetermineComponentFrameRoot,
        "name"
      );
      c && c.configurable && Object.defineProperty(
        o.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var f = o.DetermineComponentFrameRoot(), w = f[0], R = f[1];
      if (w && R) {
        var F = w.split(`
`), Z = R.split(`
`);
        for (c = o = 0; o < F.length && !F[o].includes("DetermineComponentFrameRoot"); )
          o++;
        for (; c < Z.length && !Z[c].includes(
          "DetermineComponentFrameRoot"
        ); )
          c++;
        if (o === F.length || c === Z.length)
          for (o = F.length - 1, c = Z.length - 1; 1 <= o && 0 <= c && F[o] !== Z[c]; )
            c--;
        for (; 1 <= o && 0 <= c; o--, c--)
          if (F[o] !== Z[c]) {
            if (o !== 1 || c !== 1)
              do
                if (o--, c--, 0 > c || F[o] !== Z[c]) {
                  var le = `
` + F[o].replace(" at new ", " at ");
                  return e.displayName && le.includes("<anonymous>") && (le = le.replace("<anonymous>", e.displayName)), le;
                }
              while (1 <= o && 0 <= c);
            break;
          }
      }
    } finally {
      Ct = !1, Error.prepareStackTrace = r;
    }
    return (r = e ? e.displayName || e.name : "") ? ht(r) : "";
  }
  function Bt(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return ht(e.type);
      case 16:
        return ht("Lazy");
      case 13:
        return e.child !== t && t !== null ? ht("Suspense Fallback") : ht("Suspense");
      case 19:
        return ht("SuspenseList");
      case 0:
      case 15:
        return Mt(e.type, !1);
      case 11:
        return Mt(e.type.render, !1);
      case 1:
        return Mt(e.type, !0);
      case 31:
        return ht("Activity");
      case 30:
        return ht("ViewTransition");
      default:
        return "";
    }
  }
  function it(e) {
    try {
      var t = "", r = null;
      do
        t += Bt(e, r), r = e, e = e.return;
      while (e);
      return t;
    } catch (o) {
      return `
Error generating stack: ` + o.message + `
` + o.stack;
    }
  }
  var ot = Object.prototype.hasOwnProperty, pt = n.unstable_scheduleCallback, Ze = n.unstable_cancelCallback, ln = n.unstable_shouldYield, At = n.unstable_requestPaint, wt = n.unstable_now, bn = n.unstable_getCurrentPriorityLevel, ar = n.unstable_ImmediatePriority, vt = n.unstable_UserBlockingPriority, gt = n.unstable_NormalPriority, st = n.unstable_LowPriority, Dt = n.unstable_IdlePriority, St = n.log, fn = n.unstable_setDisableYieldValue, It = null, Nt = null;
  function un(e) {
    if (typeof St == "function" && fn(e), Nt && typeof Nt.setStrictMode == "function")
      try {
        Nt.setStrictMode(It, e);
      } catch {
      }
  }
  var zt = Math.clz32 ? Math.clz32 : Wi, Zi = Math.log, ha = Math.LN2;
  function Wi(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Zi(e) / ha | 0) | 0;
  }
  var ir = 256, On = 262144, wn = 4194304;
  function Xt(e) {
    var t = e & 42;
    if (t !== 0) return t;
    switch (e & -e) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return e & -e;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return e & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return e;
    }
  }
  function Hr(e, t, r) {
    var o = e.pendingLanes;
    if (o === 0) return 0;
    var c = 0, f = e.suspendedLanes, w = e.pingedLanes;
    e = e.warmLanes;
    var R = o & 134217727;
    return R !== 0 ? (o = R & ~f, o !== 0 ? c = Xt(o) : (w &= R, w !== 0 ? c = Xt(w) : r || (r = R & ~e, r !== 0 && (c = Xt(r))))) : (R = o & ~f, R !== 0 ? c = Xt(R) : w !== 0 ? c = Xt(w) : r || (r = o & ~e, r !== 0 && (c = Xt(r)))), c === 0 ? 0 : t !== 0 && t !== c && (t & f) === 0 && (f = c & -c, r = t & -t, f >= r || f === 32 && (r & 4194048) !== 0) ? t : c;
  }
  function br(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function Vn(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var r = e.entangledLanes;
    if (r !== 0)
      for (e = e.entanglements, r &= t; 0 < r; ) {
        var o = 31 - zt(r), c = 1 << o;
        t |= e[o], r &= ~c;
      }
    return t;
  }
  function pa(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Ji() {
    var e = wn;
    return wn <<= 1, (wn & 62914560) === 0 && (wn = 4194304), e;
  }
  function va(e) {
    for (var t = [], r = 0; 31 > r; r++) t.push(e);
    return t;
  }
  function wr(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function eo(e, t, r, o, c, f) {
    var w = e.pendingLanes;
    e.pendingLanes = r, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= r, e.entangledLanes &= r, e.errorRecoveryDisabledLanes &= r, e.shellSuspendCounter = 0;
    var R = e.entanglements, F = e.expirationTimes, Z = e.hiddenUpdates;
    for (r = w & ~r; 0 < r; ) {
      var le = 31 - zt(r), he = 1 << le;
      R[le] = 0, F[le] = -1;
      var K = Z[le];
      if (K !== null)
        for (Z[le] = null, le = 0; le < K.length; le++) {
          var ie = K[le];
          ie !== null && (ie.lane &= -536870913);
        }
      r &= ~he;
    }
    o !== 0 && ga(e, o, 0), f !== 0 && c === 0 && e.tag !== 0 && (e.suspendedLanes |= f & ~(w & ~t));
  }
  function ga(e, t, r) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var o = 31 - zt(t);
    e.entangledLanes |= t, e.entanglements[o] = e.entanglements[o] | 1073741824 | r & 261930;
  }
  function dn(e, t) {
    var r = e.entangledLanes |= t;
    for (e = e.entanglements; r; ) {
      var o = 31 - zt(r), c = 1 << o;
      c & t | e[o] & t && (e[o] |= t), r &= ~c;
    }
  }
  function Ve(e, t) {
    var r = t & -t;
    return r = (r & 42) !== 0 ? 1 : Fe(r), (r & (e.suspendedLanes | t)) !== 0 ? 0 : r;
  }
  function Fe(e) {
    switch (e) {
      case 2:
        e = 1;
        break;
      case 8:
        e = 4;
        break;
      case 32:
        e = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        e = 128;
        break;
      case 268435456:
        e = 134217728;
        break;
      default:
        e = 0;
    }
    return e;
  }
  function Ot(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function or() {
    var e = ce.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : db(e.type));
  }
  function Sr(e, t) {
    var r = ce.p;
    try {
      return ce.p = e, t();
    } finally {
      ce.p = r;
    }
  }
  var qt = Math.random().toString(36).slice(2), yt = "__reactFiber$" + qt, Qt = "__reactProps$" + qt, ya = "__reactContainer$" + qt, ui = "__reactEvents$" + qt, gl = "__reactListeners$" + qt, ld = "__reactHandles$" + qt, Ur = "__reactResources$" + qt, to = "__reactMarker$" + qt, ba = "__reactLoad$" + qt;
  function si(e) {
    delete e[yt], delete e[Qt], delete e[gl], delete e[ld];
  }
  function lr(e) {
    var t;
    if (t = e[yt]) return t;
    for (var r = e.parentNode; r; ) {
      if (t = r[ya] || r[yt]) {
        if (r = t.alternate, t.child !== null || r !== null && r.child !== null)
          for (e = G1(e); e !== null; ) {
            if (r = e[yt]) return r;
            e = G1(e);
          }
        return t;
      }
      e = r, r = e.parentNode;
    }
    return null;
  }
  function Er(e) {
    if (e = e[yt] || e[ya]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function Br(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(l(33));
  }
  function wa(e) {
    var t = e[Ur];
    return t || (t = e[Ur] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function Lt(e) {
    e[to] = !0;
  }
  function yl(e) {
    e[ba] = void 0;
  }
  var bl = /* @__PURE__ */ new Set(), wl = {};
  function xr(e, t) {
    qr(e, t), qr(e + "Capture", t);
  }
  function qr(e, t) {
    for (wl[e] = t, e = 0; e < t.length; e++)
      bl.add(t[e]);
  }
  var ud = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), sd = {}, Sa = {};
  function d4(e) {
    return ot.call(Sa, e) ? !0 : ot.call(sd, e) ? !1 : ud.test(e) ? Sa[e] = !0 : (sd[e] = !0, !1);
  }
  var Ye = !1;
  function hv() {
    var e = Ye;
    return Ye = !1, e;
  }
  function us(e, t, r) {
    if (d4(t))
      if (r === null) e.removeAttribute(t);
      else {
        switch (typeof r) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var o = t.toLowerCase().slice(0, 5);
            if (o !== "data-" && o !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, r);
      }
  }
  function ss(e, t, r) {
    if (r === null) e.removeAttribute(t);
    else {
      switch (typeof r) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(t);
          return;
      }
      e.setAttribute(t, r);
    }
  }
  function $r(e, t, r, o) {
    if (o === null) e.removeAttribute(r);
    else {
      switch (typeof o) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(r);
          return;
      }
      e.setAttributeNS(t, r, o);
    }
  }
  function _n(e) {
    switch (typeof e) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function pv(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function m4(e, t, r) {
    var o = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof o < "u" && typeof o.get == "function" && typeof o.set == "function") {
      var c = o.get, f = o.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return c.call(this);
        },
        set: function(w) {
          r = "" + w, f.call(this, w);
        }
      }), Object.defineProperty(e, t, {
        enumerable: o.enumerable
      }), {
        getValue: function() {
          return r;
        },
        setValue: function(w) {
          r = "" + w;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function cd(e) {
    if (!e._valueTracker) {
      var t = pv(e) ? "checked" : "value";
      e._valueTracker = m4(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function vv(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var r = t.getValue(), o = "";
    return e && (o = pv(e) ? e.checked ? "true" : "false" : e.value), e = o, e !== r ? (t.setValue(e), !0) : !1;
  }
  var h4 = /[\n"\\]/g;
  function Hn(e) {
    return e.replace(
      h4,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function fd(e, t, r, o, c, f, w, R) {
    e.name = "", w != null && typeof w != "function" && typeof w != "symbol" && typeof w != "boolean" ? e.type = w : e.removeAttribute("type"), t != null ? w === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + _n(t)) : e.value !== "" + _n(t) && (e.value = "" + _n(t)) : w !== "submit" && w !== "reset" || e.removeAttribute("value"), t != null ? w === "number" && e.value == t ? dd(e, _n(e.value)) : dd(e, _n(t)) : r != null ? dd(e, _n(r)) : o != null && e.removeAttribute("value"), c == null && f != null && (e.defaultChecked = !!f), c != null && (e.checked = c && typeof c != "function" && typeof c != "symbol"), R != null && typeof R != "function" && typeof R != "symbol" && typeof R != "boolean" ? e.name = "" + _n(R) : e.removeAttribute("name");
  }
  function gv(e, t, r, o, c, f, w, R) {
    if (f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" && (e.type = f), t != null || r != null) {
      if (!(f !== "submit" && f !== "reset" || t != null)) {
        cd(e);
        return;
      }
      r = r != null ? "" + _n(r) : "", t = t != null ? "" + _n(t) : r, R || t === e.value || (e.value = t), e.defaultValue = t;
    }
    o = o ?? c, o = typeof o != "function" && typeof o != "symbol" && !!o, e.checked = R ? e.checked : !!o, e.defaultChecked = !!o, w != null && typeof w != "function" && typeof w != "symbol" && typeof w != "boolean" && (e.name = w), cd(e);
  }
  function dd(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function no(e, t, r, o) {
    if (e = e.options, t) {
      t = {};
      for (var c = 0; c < r.length; c++)
        t["$" + r[c]] = !0;
      for (r = 0; r < e.length; r++)
        c = t.hasOwnProperty("$" + e[r].value), e[r].selected !== c && (e[r].selected = c), c && o && (e[r].defaultSelected = !0);
    } else {
      for (r = "" + _n(r), t = null, c = 0; c < e.length; c++) {
        if (e[c].value === r) {
          e[c].selected = !0, o && (e[c].defaultSelected = !0);
          return;
        }
        t !== null || e[c].disabled || (t = e[c]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function yv(e, t, r) {
    if (t != null && (t = "" + _n(t), t !== e.value && (e.value = t), r == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = r != null ? "" + _n(r) : "";
  }
  function bv(e, t, r, o) {
    if (t == null) {
      if (o != null) {
        if (r != null) throw Error(l(92));
        if (se(o)) {
          if (1 < o.length) throw Error(l(93));
          o = o[0];
        }
        r = o;
      }
      r == null && (r = ""), t = r;
    }
    r = _n(t), e.defaultValue = r, o = e.textContent, o === r && o !== "" && o !== null && (e.value = o), cd(e);
  }
  function ro(e, t) {
    if (t) {
      var r = e.firstChild;
      if (r && r === e.lastChild && r.nodeType === 3) {
        r.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var p4 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function wv(e, t, r) {
    var o = t.indexOf("--") === 0;
    r == null || typeof r == "boolean" || r === "" ? o ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : o ? e.setProperty(t, r) : typeof r != "number" || r === 0 || p4.has(t) ? t === "float" ? e.cssFloat = r : e[t] = ("" + r).trim() : e[t] = r + "px";
  }
  function Sv(e, t, r) {
    if (t != null && typeof t != "object")
      throw Error(l(62));
    if (e = e.style, r != null) {
      for (var o in r)
        !r.hasOwnProperty(o) || t != null && t.hasOwnProperty(o) || (o.indexOf("--") === 0 ? e.setProperty(o, "") : o === "float" ? e.cssFloat = "" : e[o] = "", Ye = !0);
      for (var c in t)
        o = t[c], t.hasOwnProperty(c) && r[c] !== o && (wv(e, c, o), Ye = !0);
    } else
      for (var f in t)
        t.hasOwnProperty(f) && wv(e, f, t[f]);
  }
  function md(e) {
    if (e.indexOf("-") === -1) return !1;
    switch (e) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var v4 = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["maskType", "mask-type"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), g4 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function cs(e) {
    return g4.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function Cr() {
  }
  var hd = null;
  function pd(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var ao = null, io = null;
  function Ev(e) {
    var t = Er(e);
    if (t && (e = t.stateNode)) {
      var r = e[Qt] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (fd(
            e,
            r.value,
            r.defaultValue,
            r.defaultValue,
            r.checked,
            r.defaultChecked,
            r.type,
            r.name
          ), t = r.name, r.type === "radio" && t != null) {
            for (r = e; r.parentNode; ) r = r.parentNode;
            for (r = r.querySelectorAll(
              'input[name="' + Hn(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < r.length; t++) {
              var o = r[t];
              if (o !== e && o.form === e.form) {
                var c = o[Qt] || null;
                if (!c) throw Error(l(90));
                fd(
                  o,
                  c.value,
                  c.defaultValue,
                  c.defaultValue,
                  c.checked,
                  c.defaultChecked,
                  c.type,
                  c.name
                );
              }
            }
            for (t = 0; t < r.length; t++)
              o = r[t], o.form === e.form && vv(o);
          }
          break e;
        case "textarea":
          yv(e, r.value, r.defaultValue);
          break e;
        case "select":
          t = r.value, t != null && no(e, !!r.multiple, t, !1);
      }
    }
  }
  var vd = !1;
  function xv(e, t, r) {
    if (vd) return e(t, r);
    vd = !0;
    try {
      var o = e(t);
      return o;
    } finally {
      if (vd = !1, (ao !== null || io !== null) && (cc(), ao && (t = ao, e = io, io = ao = null, Ev(t), e)))
        for (t = 0; t < e.length; t++) Ev(e[t]);
    }
  }
  function Sl(e, t) {
    var r = e.stateNode;
    if (r === null) return null;
    var o = r[Qt] || null;
    if (o === null) return null;
    r = o[t];
    e: switch (t) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (o = !o.disabled) || (e = e.type, o = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !o;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (r && typeof r != "function")
      throw Error(
        l(231, t, typeof r)
      );
    return r;
  }
  var Gr = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), gd = !1;
  if (Gr)
    try {
      var El = {};
      Object.defineProperty(El, "passive", {
        get: function() {
          gd = !0;
        }
      }), window.addEventListener("test", El, El), window.removeEventListener("test", El, El);
    } catch {
      gd = !1;
    }
  var Ea = null, yd = null, fs = null;
  function Cv() {
    if (fs) return fs;
    var e, t = yd, r = t.length, o, c = "value" in Ea ? Ea.value : Ea.textContent, f = c.length;
    for (e = 0; e < r && t[e] === c[e]; e++) ;
    var w = r - e;
    for (o = 1; o <= w && t[r - o] === c[f - o]; o++) ;
    return fs = c.slice(e, 1 < o ? 1 - o : void 0);
  }
  function ds(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function ms() {
    return !0;
  }
  function Tv() {
    return !1;
  }
  function mn(e) {
    function t(r, o, c, f, w) {
      this._reactName = r, this._targetInst = c, this.type = o, this.nativeEvent = f, this.target = w, this.currentTarget = null;
      for (var R in e)
        e.hasOwnProperty(R) && (r = e[R], this[R] = r ? r(f) : f[R]);
      return this.isDefaultPrevented = (f.defaultPrevented != null ? f.defaultPrevented : f.returnValue === !1) ? ms : Tv, this.isPropagationStopped = Tv, this;
    }
    return k(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var r = this.nativeEvent;
        r && (r.preventDefault ? r.preventDefault() : typeof r.returnValue != "unknown" && (r.returnValue = !1), this.isDefaultPrevented = ms);
      },
      stopPropagation: function() {
        var r = this.nativeEvent;
        r && (r.stopPropagation ? r.stopPropagation() : typeof r.cancelBubble != "unknown" && (r.cancelBubble = !0), this.isPropagationStopped = ms);
      },
      persist: function() {
      },
      isPersistent: ms
    }), t;
  }
  var xa = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, hs = mn(xa), xl = k({}, xa, { view: 0, detail: 0 }), y4 = mn(xl), bd, wd, Cl, ps = k({}, xl, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: Ed,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== Cl && (Cl && e.type === "mousemove" ? (bd = e.screenX - Cl.screenX, wd = e.screenY - Cl.screenY) : wd = bd = 0, Cl = e), bd);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : wd;
    }
  }), Rv = mn(ps), b4 = k({}, ps, { dataTransfer: 0 }), w4 = mn(b4), S4 = k({}, xl, { relatedTarget: 0 }), Sd = mn(S4), E4 = k({}, xa, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), x4 = mn(E4), C4 = k({}, xa, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), T4 = mn(C4), R4 = k({}, xa, { data: 0 }), Mv = mn(R4), M4 = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, A4 = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, N4 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function O4(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = N4[e]) ? !!t[e] : !1;
  }
  function Ed() {
    return O4;
  }
  var _4 = k({}, xl, {
    key: function(e) {
      if (e.key) {
        var t = M4[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = ds(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? A4[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Ed,
    charCode: function(e) {
      return e.type === "keypress" ? ds(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? ds(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), D4 = mn(_4), I4 = k({}, ps, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), Av = mn(I4), z4 = k({}, xa, { submitter: 0 }), L4 = mn(z4), j4 = k({}, xl, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Ed
  }), F4 = mn(j4), k4 = k({}, xa, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), P4 = mn(k4), V4 = k({}, ps, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), H4 = mn(V4), U4 = k({}, xa, {
    newState: 0,
    oldState: 0,
    source: 0
  }), B4 = mn(U4), q4 = [9, 13, 27, 32], xd = Gr && "CompositionEvent" in window, Tl = null;
  Gr && "documentMode" in document && (Tl = document.documentMode);
  var $4 = Gr && "TextEvent" in window && !Tl, Nv = Gr && (!xd || Tl && 8 < Tl && 11 >= Tl), Ov = " ", _v = !1;
  function Dv(e, t) {
    switch (e) {
      case "keyup":
        return q4.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Iv(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var oo = !1;
  function G4(e, t) {
    switch (e) {
      case "compositionend":
        return Iv(t);
      case "keypress":
        return t.which !== 32 ? null : (_v = !0, Ov);
      case "textInput":
        return e = t.data, e === Ov && _v ? null : e;
      default:
        return null;
    }
  }
  function Y4(e, t) {
    if (oo)
      return e === "compositionend" || !xd && Dv(e, t) ? (e = Cv(), fs = yd = Ea = null, oo = !1, e) : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length)
            return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return Nv && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var K4 = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
  };
  function zv(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!K4[e.type] : t === "textarea";
  }
  function Lv(e, t, r, o) {
    ao ? io ? io.push(o) : io = [o] : ao = o, t = vc(t, "onChange"), 0 < t.length && (r = new hs(
      "onChange",
      "change",
      null,
      r,
      o
    ), e.push({ event: r, listeners: t }));
  }
  var Rl = null, Ml = null;
  function X4(e) {
    E1(e, 0);
  }
  function vs(e) {
    var t = Br(e);
    if (vv(t)) return e;
  }
  function jv(e, t) {
    if (e === "change") return t;
  }
  var Fv = !1;
  if (Gr) {
    var Cd;
    if (Gr) {
      var Td = "oninput" in document;
      if (!Td) {
        var kv = document.createElement("div");
        kv.setAttribute("oninput", "return;"), Td = typeof kv.oninput == "function";
      }
      Cd = Td;
    } else Cd = !1;
    Fv = Cd && (!document.documentMode || 9 < document.documentMode);
  }
  function Pv() {
    Rl && (Rl.detachEvent("onpropertychange", Vv), Ml = Rl = null);
  }
  function Vv(e) {
    if (e.propertyName === "value" && vs(Ml)) {
      var t = [];
      Lv(
        t,
        Ml,
        e,
        pd(e)
      ), xv(X4, t);
    }
  }
  function Q4(e, t, r) {
    e === "focusin" ? (Pv(), Rl = t, Ml = r, Rl.attachEvent("onpropertychange", Vv)) : e === "focusout" && Pv();
  }
  function Z4(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return vs(Ml);
  }
  function W4(e, t) {
    if (e === "click") return vs(t);
  }
  function J4(e, t) {
    if (e === "input" || e === "change")
      return vs(t);
  }
  function e5(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Dn = typeof Object.is == "function" ? Object.is : e5;
  function Al(e, t) {
    if (Dn(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var r = Object.keys(e), o = Object.keys(t);
    if (r.length !== o.length) return !1;
    for (o = 0; o < r.length; o++) {
      var c = r[o];
      if (!ot.call(t, c) || !Dn(e[c], t[c]))
        return !1;
    }
    return !0;
  }
  function Rd(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function Hv(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Uv(e, t) {
    var r = Hv(e);
    e = 0;
    for (var o; r; ) {
      if (r.nodeType === 3) {
        if (o = e + r.textContent.length, e <= t && o >= t)
          return { node: r, offset: t - e };
        e = o;
      }
      e: {
        for (; r; ) {
          if (r.nextSibling) {
            r = r.nextSibling;
            break e;
          }
          r = r.parentNode;
        }
        r = void 0;
      }
      r = Hv(r);
    }
  }
  function Bv(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Bv(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function qv(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = Rd(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var r = typeof t.contentWindow.location.href == "string";
      } catch {
        r = !1;
      }
      if (r) e = t.contentWindow;
      else break;
      t = Rd(e.document);
    }
    return t;
  }
  function Md(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var t5 = Gr && "documentMode" in document && 11 >= document.documentMode, lo = null, Ad = null, Nl = null, Nd = !1;
  function $v(e, t, r) {
    var o = r.window === r ? r.document : r.nodeType === 9 ? r : r.ownerDocument;
    Nd || lo == null || lo !== Rd(o) || (o = lo, "selectionStart" in o && Md(o) ? o = { start: o.selectionStart, end: o.selectionEnd } : (o = (o.ownerDocument && o.ownerDocument.defaultView || window).getSelection(), o = {
      anchorNode: o.anchorNode,
      anchorOffset: o.anchorOffset,
      focusNode: o.focusNode,
      focusOffset: o.focusOffset
    }), Nl && Al(Nl, o) || (Nl = o, o = vc(Ad, "onSelect"), 0 < o.length && (t = new hs(
      "onSelect",
      "select",
      null,
      t,
      r
    ), e.push({ event: t, listeners: o }), t.target = lo)));
  }
  function ci(e, t) {
    var r = {};
    return r[e.toLowerCase()] = t.toLowerCase(), r["Webkit" + e] = "webkit" + t, r["Moz" + e] = "moz" + t, r;
  }
  var uo = {
    animationend: ci("Animation", "AnimationEnd"),
    animationiteration: ci("Animation", "AnimationIteration"),
    animationstart: ci("Animation", "AnimationStart"),
    transitionrun: ci("Transition", "TransitionRun"),
    transitionstart: ci("Transition", "TransitionStart"),
    transitioncancel: ci("Transition", "TransitionCancel"),
    transitionend: ci("Transition", "TransitionEnd")
  }, Od = {}, Gv = {};
  Gr && (Gv = document.createElement("div").style, "AnimationEvent" in window || (delete uo.animationend.animation, delete uo.animationiteration.animation, delete uo.animationstart.animation), "TransitionEvent" in window || delete uo.transitionend.transition);
  function fi(e) {
    if (Od[e]) return Od[e];
    if (!uo[e]) return e;
    var t = uo[e], r;
    for (r in t)
      if (t.hasOwnProperty(r) && r in Gv)
        return Od[e] = t[r];
    return e;
  }
  var Yv = fi("animationend"), Kv = fi("animationiteration"), Xv = fi("animationstart"), n5 = fi("transitionrun"), r5 = fi("transitionstart"), a5 = fi("transitioncancel"), Qv = fi("transitionend"), Zv = /* @__PURE__ */ new Map(), _d = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  _d.push("scrollEnd");
  function ur(e, t) {
    Zv.set(e, t), xr(t, [e]);
  }
  var i5 = 0;
  function Yr(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = dr.identifierPrefix;
    var r = i5++;
    return e = "_" + e + "t_" + r.toString(32) + "_", t.autoName = e;
  }
  function Wv(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, r = No;
    if (r !== null)
      for (var o = 0; o < r.length; o++) {
        var c = e[r[o]];
        if (c != null) {
          if (c === "none") return "none";
          t = t == null ? c : t + (" " + c);
        }
      }
    return t ?? e.default;
  }
  function Kr(e, t) {
    return e = Wv(e), t = Wv(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
  }
  var gs = typeof reportError == "function" ? reportError : function(e) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var t = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof e == "object" && e !== null && typeof e.message == "string" ? String(e.message) : String(e),
        error: e
      });
      if (!window.dispatchEvent(t)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", e);
      return;
    }
    console.error(e);
  }, Un = [], so = 0, Dd = 0;
  function ys() {
    for (var e = so, t = Dd = so = 0; t < e; ) {
      var r = Un[t];
      Un[t++] = null;
      var o = Un[t];
      Un[t++] = null;
      var c = Un[t];
      Un[t++] = null;
      var f = Un[t];
      if (Un[t++] = null, o !== null && c !== null) {
        var w = o.pending;
        w === null ? c.next = c : (c.next = w.next, w.next = c), o.pending = c;
      }
      f !== 0 && Jv(r, c, f);
    }
  }
  function bs(e, t, r, o) {
    Un[so++] = e, Un[so++] = t, Un[so++] = r, Un[so++] = o, Dd |= o, e.lanes |= o, e = e.alternate, e !== null && (e.lanes |= o);
  }
  function Id(e, t, r, o) {
    return bs(e, t, r, o), ws(e);
  }
  function di(e, t) {
    return bs(e, null, null, t), ws(e);
  }
  function Jv(e, t, r) {
    e.lanes |= r;
    var o = e.alternate;
    o !== null && (o.lanes |= r);
    for (var c = !1, f = e.return; f !== null; )
      f.childLanes |= r, o = f.alternate, o !== null && (o.childLanes |= r), f.tag === 22 && (e = f.stateNode, e === null || e._visibility & 1 || (c = !0)), e = f, f = f.return;
    return e.tag === 3 ? (f = e.stateNode, c && t !== null && (c = 31 - zt(r), e = f.hiddenUpdates, o = e[c], o === null ? e[c] = [t] : o.push(t), t.lane = r | 536870912), f) : null;
  }
  function ws(e) {
    if (50 < Zl)
      throw Zl = 0, sc = null, Error(l(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var co = {};
  function o5(e, t, r, o) {
    this.tag = e, this.key = r, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = o, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Sn(e, t, r, o) {
    return new o5(e, t, r, o);
  }
  function zd(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Xr(e, t) {
    var r = e.alternate;
    return r === null ? (r = Sn(
      e.tag,
      t,
      e.key,
      e.mode
    ), r.elementType = e.elementType, r.type = e.type, r.stateNode = e.stateNode, r.alternate = e, e.alternate = r) : (r.pendingProps = t, r.type = e.type, r.flags = 0, r.subtreeFlags = 0, r.deletions = null), r.flags = e.flags & 1206910976, r.childLanes = e.childLanes, r.lanes = e.lanes, r.child = e.child, r.memoizedProps = e.memoizedProps, r.memoizedState = e.memoizedState, r.updateQueue = e.updateQueue, t = e.dependencies, r.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, r.sibling = e.sibling, r.index = e.index, r.ref = e.ref, r.refCleanup = e.refCleanup, r;
  }
  function eg(e, t) {
    e.flags &= 1206910978;
    var r = e.alternate;
    return r === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = r.childLanes, e.lanes = r.lanes, e.child = r.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = r.memoizedProps, e.memoizedState = r.memoizedState, e.updateQueue = r.updateQueue, e.type = r.type, t = r.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function Ss(e, t, r, o, c, f) {
    var w = 0;
    if (o = e, typeof o == "function") zd(o) && (w = 1);
    else if (typeof o == "string")
      w = zE(
        e,
        r,
        Pe.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (o) {
        case oe:
          return e = Sn(31, r, t, c), e.elementType = oe, e.lanes = f, e;
        case G:
          return mi(r.children, c, f, t);
        case J:
          w = 8, c |= 24;
          break;
        case Y:
          return e = Sn(12, r, t, c | 2), e.elementType = Y, e.lanes = f, e;
        case D:
          return e = Sn(13, r, t, c), e.elementType = D, e.lanes = f, e;
        case z:
          return e = Sn(19, r, t, c), e.elementType = z, e.lanes = f, e;
        case fe:
        case _:
          return e = c | 32, e = Sn(30, r, t, e), e.elementType = _, e.lanes = f, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof o == "object" && o !== null)
            switch (o.$$typeof) {
              case re:
                w = 10;
                break e;
              case W:
                w = 9;
                break e;
              case $:
                w = 11;
                break e;
              case U:
                w = 14;
                break e;
              case ee:
                w = 16, o = null;
                break e;
            }
          w = 29, r = Error(
            l(130, e === null ? "null" : typeof e, "")
          ), o = null;
      }
    return t = Sn(w, r, t, c), t.elementType = e, t.type = o, t.lanes = f, t;
  }
  function mi(e, t, r, o) {
    return e = Sn(7, e, o, t), e.lanes = r, e;
  }
  function Ld(e, t, r) {
    return e = Sn(6, e, null, t), e.lanes = r, e;
  }
  function tg(e) {
    var t = Sn(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function jd(e, t, r) {
    return t = Sn(
      4,
      e.children !== null ? e.children : [],
      e.key,
      t
    ), t.lanes = r, t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation
    }, t;
  }
  var ng = /* @__PURE__ */ new WeakMap();
  function Bn(e, t) {
    if (typeof e == "object" && e !== null) {
      var r = ng.get(e);
      return r !== void 0 ? r : (t = {
        value: e,
        source: t,
        stack: it(t)
      }, ng.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: it(t)
    };
  }
  var fo = [], mo = 0, Es = null, Ol = 0, qn = [], $n = 0, Ca = null, Tr = 1, Rr = "";
  function Qr(e, t) {
    fo[mo++] = Ol, fo[mo++] = Es, Es = e, Ol = t;
  }
  function rg(e, t, r) {
    qn[$n++] = Tr, qn[$n++] = Rr, qn[$n++] = Ca, Ca = e;
    var o = Tr;
    e = Rr;
    var c = 32 - zt(o) - 1;
    o &= ~(1 << c), r += 1;
    var f = 32 - zt(t) + c;
    if (30 < f) {
      var w = c - c % 5;
      f = (o & (1 << w) - 1).toString(32), o >>= w, c -= w, Tr = 1 << 32 - zt(t) + c | r << c | o, Rr = f + e;
    } else
      Tr = 1 << f | r << c | o, Rr = e;
  }
  function xs(e) {
    e.return !== null && (Qr(e, 1), rg(e, 1, 0));
  }
  function Fd(e) {
    for (; e === Es; )
      Es = fo[--mo], fo[mo] = null, Ol = fo[--mo], fo[mo] = null;
    for (; e === Ca; )
      Ca = qn[--$n], qn[$n] = null, Rr = qn[--$n], qn[$n] = null, Tr = qn[--$n], qn[$n] = null;
  }
  function ag(e, t) {
    qn[$n++] = Tr, qn[$n++] = Rr, qn[$n++] = Ca, Tr = t.id, Rr = t.overflow, Ca = e;
  }
  var $t = null, ct = null, ke = !1, Ta = null, Gn = !1, kd = Error(l(519));
  function Ra(e) {
    var t = Error(
      l(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw _l(Bn(t, e)), kd;
  }
  function ig(e) {
    var t = e.stateNode, r = e.type, o = e.memoizedProps;
    switch (t[yt] = e, t[Qt] = o, r) {
      case "dialog":
        Ue("cancel", t), Ue("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        Ue("load", t);
        break;
      case "video":
      case "audio":
        for (r = 0; r < Jl.length; r++)
          Ue(Jl[r], t);
        break;
      case "source":
        Ue("error", t);
        break;
      case "img":
      case "image":
      case "link":
        Ue("error", t), Ue("load", t);
        break;
      case "details":
        Ue("toggle", t);
        break;
      case "input":
        Ue("invalid", t), gv(
          t,
          o.value,
          o.defaultValue,
          o.checked,
          o.defaultChecked,
          o.type,
          o.name,
          !0
        );
        break;
      case "select":
        Ue("invalid", t);
        break;
      case "textarea":
        Ue("invalid", t), bv(t, o.value, o.defaultValue, o.children);
    }
    r = o.children, typeof r != "string" && typeof r != "number" && typeof r != "bigint" || t.textContent === "" + r || o.suppressHydrationWarning === !0 || R1(t.textContent, r) ? (o.popover != null && (Ue("beforetoggle", t), Ue("toggle", t)), o.onScroll != null && Ue("scroll", t), o.onScrollEnd != null && Ue("scrollend", t), o.onClick != null && (t.onclick = Cr), t = !0) : t = !1, t || Ra(e, !0);
  }
  function Cs(e) {
    for ($t = e.return; $t; )
      switch ($t.tag) {
        case 5:
        case 31:
        case 13:
          Gn = !1;
          return;
        case 27:
        case 3:
          Gn = !0;
          return;
        default:
          $t = $t.return;
      }
  }
  function ho(e) {
    if (e !== $t) return !1;
    if (!ke) return Cs(e), ke = !0, !1;
    var t = e.tag, r;
    if ((r = t !== 3 && t !== 27) && ((r = t === 5) && (r = e.type, r = !(r !== "form" && r !== "button") || hh(e.type, e.memoizedProps)), r = !r), r && ct && Ra(e), Cs(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(l(317));
      ct = $1(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(l(317));
      ct = $1(e);
    } else
      t === 27 ? (t = ct, Ua(e.type) ? (e = xh, xh = null, ct = e) : ct = t) : ct = $t ? Kn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function hi() {
    ct = $t = null, ke = !1;
  }
  function Pd() {
    var e = Ta;
    return e !== null && (Cn === null ? Cn = e : Cn.push.apply(
      Cn,
      e
    ), Ta = null), e;
  }
  function _l(e) {
    Ta === null ? Ta = [e] : Ta.push(e);
  }
  var Vd = je(null), pi = null, Zr = null;
  function Ma(e, t, r) {
    Re(Vd, t._currentValue), t._currentValue = r;
  }
  function Wr(e) {
    e._currentValue = Vd.current, Ce(Vd);
  }
  function Ts(e, t, r) {
    for (; e !== null; ) {
      var o = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, o !== null && (o.childLanes |= t)) : o !== null && (o.childLanes & t) !== t && (o.childLanes |= t), e === r) break;
      e = e.return;
    }
  }
  function Hd(e, t, r, o) {
    var c = e.child;
    for (c !== null && (c.return = e); c !== null; ) {
      var f = c.dependencies;
      if (f !== null) {
        var w = c.child;
        f = f.firstContext;
        e: for (; f !== null; ) {
          var R = f;
          f = c;
          for (var F = 0; F < t.length; F++)
            if (R.context === t[F]) {
              f.lanes |= r, R = f.alternate, R !== null && (R.lanes |= r), Ts(
                f.return,
                r,
                e
              ), o || (w = null);
              break e;
            }
          f = R.next;
        }
      } else if (c.tag === 18) {
        if (w = c.return, w === null) throw Error(l(341));
        w.lanes |= r, f = w.alternate, f !== null && (f.lanes |= r), Ts(w, r, e), w = null;
      } else
        c.tag === 13 && c.memoizedState !== null && c.memoizedState.dehydrated === null ? (c.lanes |= r, w = c.alternate, w !== null && (w.lanes |= r), Ts(
          c.return,
          r,
          e
        ), w = c.child, w = w !== null ? w.sibling : null) : w = c.child;
      if (w !== null) w.return = c;
      else
        for (w = c; w !== null; ) {
          if (w === e) {
            w = null;
            break;
          }
          if (c = w.sibling, c !== null) {
            c.return = w.return, w = c;
            break;
          }
          w = w.return;
        }
      c = w;
    }
  }
  function vi(e, t, r, o) {
    e = null;
    for (var c = t, f = !1; c !== null; ) {
      if (!f) {
        if ((c.flags & 524288) !== 0) f = !0;
        else if ((c.flags & 262144) !== 0) break;
      }
      if (c.tag === 10) {
        var w = c.alternate;
        if (w === null) throw Error(l(387));
        if (w = w.memoizedProps, w !== null) {
          var R = c.type;
          Dn(c.pendingProps.value, w.value) || (e !== null ? e.push(R) : e = [R]);
        }
      } else if (c === mt.current) {
        if (w = c.alternate, w === null) throw Error(l(387));
        w.memoizedState.memoizedState !== c.memoizedState.memoizedState && (e !== null ? e.push(Po) : e = [Po]);
      }
      c = c.return;
    }
    return e !== null && Hd(
      t,
      e,
      r,
      o
    ), t.flags |= 262144, e !== null;
  }
  function Rs(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!Dn(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function gi(e) {
    pi = e, Zr = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function Zt(e) {
    return og(pi, e);
  }
  function Ms(e, t) {
    return pi === null && gi(e), og(e, t);
  }
  function og(e, t) {
    var r = t._currentValue;
    if (t = { context: t, memoizedValue: r, next: null }, Zr === null) {
      if (e === null) throw Error(l(308));
      Zr = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else Zr = Zr.next = t;
    return r;
  }
  var l5 = typeof AbortController < "u" ? AbortController : function() {
    var e = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(r, o) {
        e.push(o);
      }
    };
    this.abort = function() {
      t.aborted = !0, e.forEach(function(r) {
        return r();
      });
    };
  }, u5 = n.unstable_scheduleCallback, s5 = n.unstable_NormalPriority, jt = {
    $$typeof: re,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Ud() {
    return {
      controller: new l5(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Dl(e) {
    e.refCount--, e.refCount === 0 && u5(s5, function() {
      e.controller.abort();
    });
  }
  function lg(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var r = e.transitionTypes;
      for (r === null && (r = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var o = t[e];
        r.indexOf(o) === -1 && r.push(o);
      }
    }
  }
  var Il = null;
  function c5(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var zl = null, Bd = 0, yi = 0, po = null;
  function f5(e, t) {
    if (zl === null) {
      var r = zl = [];
      Bd = 0, yi = ih(), po = {
        status: "pending",
        value: void 0,
        then: function(o) {
          r.push(o);
        }
      };
    }
    return Bd++, t.then(ug, ug), t;
  }
  function ug() {
    if (--Bd === 0 && (Il = null, zl !== null)) {
      po !== null && (po.status = "fulfilled");
      var e = zl;
      zl = null, yi = 0, po = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function d5(e, t) {
    var r = [], o = {
      status: "pending",
      value: null,
      reason: null,
      then: function(c) {
        r.push(c);
      }
    };
    return e.then(
      function() {
        o.status = "fulfilled", o.value = t;
        for (var c = 0; c < r.length; c++) (0, r[c])(t);
      },
      function(c) {
        for (o.status = "rejected", o.reason = c, c = 0; c < r.length; c++)
          (0, r[c])(void 0);
      }
    ), o;
  }
  var sg = ae.S;
  ae.S = function(e, t) {
    if (t1 = wt(), typeof t == "object" && t !== null && typeof t.then == "function" && f5(e, t), Il !== null)
      for (var r = Io; r !== null; )
        lg(r, Il), r = r.next;
    if (r = e.types, r !== null) {
      for (var o = Io; o !== null; )
        lg(o, r), o = o.next;
      if (yi !== 0) {
        o = Il, o === null && (o = Il = []);
        for (var c = 0; c < r.length; c++) {
          var f = r[c];
          o.indexOf(f) === -1 && o.push(f);
        }
      }
    }
    sg !== null && sg(e, t);
  };
  var bi = je(null);
  function qd() {
    var e = bi.current;
    return e !== null ? e : lt.pooledCache;
  }
  function As(e, t) {
    t === null ? Re(bi, bi.current) : Re(bi, t.pool);
  }
  function cg() {
    var e = qd();
    return e === null ? null : { parent: jt._currentValue, pool: e };
  }
  var vo = Error(l(460)), $d = Error(l(474)), Ns = Error(l(542)), Os = { then: function() {
  } };
  function fg(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function dg(e, t, r) {
    switch (r = e[r], r === void 0 ? e.push(t) : r !== t && (t.then(Cr, Cr), t = r), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, hg(e), e === void 0 && !("reason" in t) ? Error(l(600)) : e;
      default:
        if (typeof t.status == "string") t.then(Cr, Cr);
        else {
          if (e = lt, e !== null && 100 < e.shellSuspendCounter)
            throw Error(l(482));
          e = t, e.status = "pending", e.then(
            function(o) {
              if (t.status === "pending") {
                var c = t;
                c.status = "fulfilled", c.value = o;
              }
            },
            function(o) {
              if (t.status === "pending") {
                var c = t;
                c.status = "rejected", c.reason = o;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, hg(e), e;
        }
        throw Si = t, vo;
    }
  }
  function wi(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (r) {
      throw r !== null && typeof r == "object" && typeof r.then == "function" ? (Si = r, vo) : r;
    }
  }
  var Si = null;
  function mg() {
    if (Si === null) throw Error(l(459));
    var e = Si;
    return Si = null, e;
  }
  function hg(e) {
    if (e === vo || e === Ns)
      throw Error(l(483));
  }
  var go = null, Ll = 0;
  function _s(e) {
    var t = Ll;
    return Ll += 1, go === null && (go = []), dg(go, e, t);
  }
  function Aa(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function Ds(e, t) {
    throw t.$$typeof === V ? Error(l(525)) : (e = Object.prototype.toString.call(t), Error(
      l(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function pg(e) {
    function t(Q, B) {
      if (e) {
        var te = Q.deletions;
        te === null ? (Q.deletions = [B], Q.flags |= 16) : te.push(B);
      }
    }
    function r(Q, B) {
      if (!e) return null;
      for (; B !== null; )
        t(Q, B), B = B.sibling;
      return null;
    }
    function o(Q) {
      for (var B = /* @__PURE__ */ new Map(); Q !== null; )
        Q.key === null ? B.set(Q.index, Q) : B.set(Q.key, Q), Q = Q.sibling;
      return B;
    }
    function c(Q, B) {
      return Q = Xr(Q, B), Q.index = 0, Q.sibling = null, Q;
    }
    function f(Q, B, te) {
      return Q.index = te, e ? (te = Q.alternate, te !== null ? (te = te.index, te < B ? (Q.flags |= 2, B) : te) : (Q.flags |= 134217730, B)) : (Q.flags |= 1048576, B);
    }
    function w(Q) {
      return e && Q.alternate === null && (Q.flags |= 134217730), Q;
    }
    function R(Q, B, te, me) {
      return B === null || B.tag !== 6 ? (B = Ld(te, Q.mode, me), B.return = Q, B) : (B = c(B, te), B.return = Q, B);
    }
    function F(Q, B, te, me) {
      var Se = te.type;
      return Se === G ? (Q = le(
        Q,
        B,
        te.props.children,
        me,
        te.key
      ), Aa(Q, te), Q) : B !== null && (B.elementType === Se || typeof Se == "object" && Se !== null && Se.$$typeof === ee && wi(Se) === B.type) ? (B = c(B, te.props), Aa(B, te), B.return = Q, B) : (B = Ss(
        te.type,
        te.key,
        te.props,
        null,
        Q.mode,
        me
      ), Aa(B, te), B.return = Q, B);
    }
    function Z(Q, B, te, me) {
      return B === null || B.tag !== 4 || B.stateNode.containerInfo !== te.containerInfo || B.stateNode.implementation !== te.implementation ? (B = jd(te, Q.mode, me), B.return = Q, B) : (B = c(B, te.children || []), B.return = Q, B);
    }
    function le(Q, B, te, me, Se) {
      return B === null || B.tag !== 7 ? (B = mi(
        te,
        Q.mode,
        me,
        Se
      ), B.return = Q, B) : (B = c(B, te), B.return = Q, B);
    }
    function he(Q, B, te) {
      if (typeof B == "string" && B !== "" || typeof B == "number" || typeof B == "bigint")
        return B = Ld(
          "" + B,
          Q.mode,
          te
        ), B.return = Q, B;
      if (typeof B == "object" && B !== null) {
        switch (B.$$typeof) {
          case q:
            return te = Ss(
              B.type,
              B.key,
              B.props,
              null,
              Q.mode,
              te
            ), Aa(te, B), te.return = Q, te;
          case X:
            return B = jd(
              B,
              Q.mode,
              te
            ), B.return = Q, B;
          case ee:
            return B = wi(B), he(Q, B, te);
        }
        if (se(B) || P(B))
          return B = mi(
            B,
            Q.mode,
            te,
            null
          ), B.return = Q, B;
        if (typeof B.then == "function")
          return he(Q, _s(B), te);
        if (B.$$typeof === re)
          return he(
            Q,
            Ms(Q, B),
            te
          );
        Ds(Q, B);
      }
      return null;
    }
    function K(Q, B, te, me) {
      var Se = B !== null ? B.key : null;
      if (typeof te == "string" && te !== "" || typeof te == "number" || typeof te == "bigint")
        return Se !== null ? null : R(Q, B, "" + te, me);
      if (typeof te == "object" && te !== null) {
        switch (te.$$typeof) {
          case q:
            return te.key === Se ? F(Q, B, te, me) : null;
          case X:
            return te.key === Se ? Z(Q, B, te, me) : null;
          case ee:
            return te = wi(te), K(Q, B, te, me);
        }
        if (se(te) || P(te))
          return Se !== null ? null : le(Q, B, te, me, null);
        if (typeof te.then == "function")
          return K(
            Q,
            B,
            _s(te),
            me
          );
        if (te.$$typeof === re)
          return K(
            Q,
            B,
            Ms(Q, te),
            me
          );
        Ds(Q, te);
      }
      return null;
    }
    function ie(Q, B, te, me, Se) {
      if (typeof me == "string" && me !== "" || typeof me == "number" || typeof me == "bigint")
        return Q = Q.get(te) || null, R(B, Q, "" + me, Se);
      if (typeof me == "object" && me !== null) {
        switch (me.$$typeof) {
          case q:
            return Q = Q.get(
              me.key === null ? te : me.key
            ) || null, F(B, Q, me, Se);
          case X:
            return Q = Q.get(
              me.key === null ? te : me.key
            ) || null, Z(B, Q, me, Se);
          case ee:
            return me = wi(me), ie(
              Q,
              B,
              te,
              me,
              Se
            );
        }
        if (se(me) || P(me))
          return Q = Q.get(te) || null, le(B, Q, me, Se, null);
        if (typeof me.then == "function")
          return ie(
            Q,
            B,
            te,
            _s(me),
            Se
          );
        if (me.$$typeof === re)
          return ie(
            Q,
            B,
            te,
            Ms(B, me),
            Se
          );
        Ds(B, me);
      }
      return null;
    }
    function be(Q, B, te, me) {
      for (var Se = null, qe = null, Te = B, _e = B = 0, Pt = null; Te !== null && _e < te.length; _e++) {
        Te.index > _e ? (Pt = Te, Te = null) : Pt = Te.sibling;
        var $e = K(
          Q,
          Te,
          te[_e],
          me
        );
        if ($e === null) {
          Te === null && (Te = Pt);
          break;
        }
        e && Te && $e.alternate === null && t(Q, Te), B = f($e, B, _e), qe === null ? Se = $e : qe.sibling = $e, qe = $e, Te = Pt;
      }
      if (_e === te.length)
        return r(Q, Te), ke && Qr(Q, _e), Se;
      if (Te === null) {
        for (; _e < te.length; _e++)
          Te = he(Q, te[_e], me), Te !== null && (B = f(
            Te,
            B,
            _e
          ), qe === null ? Se = Te : qe.sibling = Te, qe = Te);
        return ke && Qr(Q, _e), Se;
      }
      for (Te = o(Te); _e < te.length; _e++)
        Pt = ie(
          Te,
          Q,
          _e,
          te[_e],
          me
        ), Pt !== null && (e && ($e = Pt.alternate, $e !== null && Te.delete($e.key === null ? _e : $e.key)), B = f(
          Pt,
          B,
          _e
        ), qe === null ? Se = Pt : qe.sibling = Pt, qe = Pt);
      return e && Te.forEach(function(Ya) {
        return t(Q, Ya);
      }), ke && Qr(Q, _e), Se;
    }
    function Ee(Q, B, te, me) {
      if (te == null) throw Error(l(151));
      for (var Se = null, qe = null, Te = B, _e = B = 0, Pt = null, $e = te.next(); Te !== null && !$e.done; _e++, $e = te.next()) {
        Te.index > _e ? (Pt = Te, Te = null) : Pt = Te.sibling;
        var Ya = K(Q, Te, $e.value, me);
        if (Ya === null) {
          Te === null && (Te = Pt);
          break;
        }
        e && Te && Ya.alternate === null && t(Q, Te), B = f(Ya, B, _e), qe === null ? Se = Ya : qe.sibling = Ya, qe = Ya, Te = Pt;
      }
      if ($e.done)
        return r(Q, Te), ke && Qr(Q, _e), Se;
      if (Te === null) {
        for (; !$e.done; _e++, $e = te.next())
          $e = he(Q, $e.value, me), $e !== null && (B = f($e, B, _e), qe === null ? Se = $e : qe.sibling = $e, qe = $e);
        return ke && Qr(Q, _e), Se;
      }
      for (Te = o(Te); !$e.done; _e++, $e = te.next())
        $e = ie(Te, Q, _e, $e.value, me), $e !== null && (e && (Pt = $e.alternate, Pt !== null && Te.delete(
          Pt.key === null ? _e : Pt.key
        )), B = f($e, B, _e), qe === null ? Se = $e : qe.sibling = $e, qe = $e);
      return e && Te.forEach(function(GE) {
        return t(Q, GE);
      }), ke && Qr(Q, _e), Se;
    }
    function ze(Q, B, te, me) {
      if (typeof te == "object" && te !== null && te.type === G && te.key === null && te.props.ref === void 0 && (te = te.props.children), typeof te == "object" && te !== null) {
        switch (te.$$typeof) {
          case q:
            e: {
              for (var Se = te.key; B !== null; ) {
                if (B.key === Se) {
                  if (Se = te.type, Se === G) {
                    if (B.tag === 7) {
                      r(
                        Q,
                        B.sibling
                      ), me = c(
                        B,
                        te.props.children
                      ), Aa(me, te), me.return = Q, Q = me;
                      break e;
                    }
                  } else if (B.elementType === Se || typeof Se == "object" && Se !== null && Se.$$typeof === ee && wi(Se) === B.type) {
                    r(
                      Q,
                      B.sibling
                    ), me = c(B, te.props), Aa(me, te), me.return = Q, Q = me;
                    break e;
                  }
                  r(Q, B);
                  break;
                } else t(Q, B);
                B = B.sibling;
              }
              te.type === G ? (me = mi(
                te.props.children,
                Q.mode,
                me,
                te.key
              ), Aa(me, te), me.return = Q, Q = me) : (me = Ss(
                te.type,
                te.key,
                te.props,
                null,
                Q.mode,
                me
              ), Aa(me, te), me.return = Q, Q = me);
            }
            return w(Q);
          case X:
            e: {
              for (Se = te.key; B !== null; ) {
                if (B.key === Se)
                  if (B.tag === 4 && B.stateNode.containerInfo === te.containerInfo && B.stateNode.implementation === te.implementation) {
                    r(
                      Q,
                      B.sibling
                    ), me = c(B, te.children || []), me.return = Q, Q = me;
                    break e;
                  } else {
                    r(Q, B);
                    break;
                  }
                else t(Q, B);
                B = B.sibling;
              }
              me = jd(te, Q.mode, me), me.return = Q, Q = me;
            }
            return w(Q);
          case ee:
            return te = wi(te), ze(
              Q,
              B,
              te,
              me
            );
        }
        if (se(te))
          return be(
            Q,
            B,
            te,
            me
          );
        if (P(te)) {
          if (Se = P(te), typeof Se != "function") throw Error(l(150));
          return te = Se.call(te), Ee(
            Q,
            B,
            te,
            me
          );
        }
        if (typeof te.then == "function")
          return ze(
            Q,
            B,
            _s(te),
            me
          );
        if (te.$$typeof === re)
          return ze(
            Q,
            B,
            Ms(Q, te),
            me
          );
        Ds(Q, te);
      }
      return typeof te == "string" && te !== "" || typeof te == "number" || typeof te == "bigint" ? (te = "" + te, B !== null && B.tag === 6 ? (r(Q, B.sibling), me = c(B, te), me.return = Q, Q = me) : (r(Q, B), me = Ld(te, Q.mode, me), me.return = Q, Q = me), w(Q)) : r(Q, B);
    }
    return function(Q, B, te, me) {
      try {
        Ll = 0;
        var Se = ze(
          Q,
          B,
          te,
          me
        );
        return go = null, Se;
      } catch (Te) {
        if (Te === vo || Te === Ns) throw Te;
        var qe = Sn(29, Te, null, Q.mode);
        return qe.lanes = me, qe.return = Q, qe;
      } finally {
      }
    };
  }
  var Ei = pg(!0), vg = pg(!1), Na = !1;
  function Gd(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Yd(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function Oa(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function _a(e, t, r) {
    var o = e.updateQueue;
    if (o === null) return null;
    if (o = o.shared, (Xe & 2) !== 0) {
      var c = o.pending;
      return c === null ? t.next = t : (t.next = c.next, c.next = t), o.pending = t, t = ws(e), Jv(e, null, r), t;
    }
    return bs(e, o, t, r), ws(e);
  }
  function jl(e, t, r) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (r & 4194048) !== 0)) {
      var o = t.lanes;
      o &= e.pendingLanes, r |= o, t.lanes = r, dn(e, r);
    }
  }
  function Kd(e, t) {
    var r = e.updateQueue, o = e.alternate;
    if (o !== null && (o = o.updateQueue, r === o)) {
      var c = null, f = null;
      if (r = r.firstBaseUpdate, r !== null) {
        do {
          var w = {
            lane: r.lane,
            tag: r.tag,
            payload: r.payload,
            callback: null,
            next: null
          };
          f === null ? c = f = w : f = f.next = w, r = r.next;
        } while (r !== null);
        f === null ? c = f = t : f = f.next = t;
      } else c = f = t;
      r = {
        baseState: o.baseState,
        firstBaseUpdate: c,
        lastBaseUpdate: f,
        shared: o.shared,
        callbacks: o.callbacks
      }, e.updateQueue = r;
      return;
    }
    e = r.lastBaseUpdate, e === null ? r.firstBaseUpdate = t : e.next = t, r.lastBaseUpdate = t;
  }
  var Xd = !1;
  function Fl() {
    if (Xd) {
      var e = po;
      if (e !== null) throw e;
    }
  }
  function kl(e, t, r, o) {
    Xd = !1;
    var c = e.updateQueue;
    Na = !1;
    var f = c.firstBaseUpdate, w = c.lastBaseUpdate, R = c.shared.pending;
    if (R !== null) {
      c.shared.pending = null;
      var F = R, Z = F.next;
      F.next = null, w === null ? f = Z : w.next = Z, w = F;
      var le = e.alternate;
      le !== null && (le = le.updateQueue, R = le.lastBaseUpdate, R !== w && (R === null ? le.firstBaseUpdate = Z : R.next = Z, le.lastBaseUpdate = F));
    }
    if (f !== null) {
      var he = c.baseState;
      w = 0, le = Z = F = null, R = f;
      do {
        var K = R.lane & -536870913, ie = K !== R.lane;
        if (ie ? (Be & K) === K : (o & K) === K) {
          K !== 0 && K === yi && (Xd = !0), le !== null && (le = le.next = {
            lane: 0,
            tag: R.tag,
            payload: R.payload,
            callback: null,
            next: null
          });
          e: {
            var be = e, Ee = R;
            K = t;
            var ze = r;
            switch (Ee.tag) {
              case 1:
                if (be = Ee.payload, typeof be == "function") {
                  he = be.call(ze, he, K);
                  break e;
                }
                he = be;
                break e;
              case 3:
                be.flags = be.flags & -65537 | 128;
              case 0:
                if (be = Ee.payload, K = typeof be == "function" ? be.call(ze, he, K) : be, K == null) break e;
                he = k({}, he, K);
                break e;
              case 2:
                Na = !0;
            }
          }
          K = R.callback, K !== null && (e.flags |= 64, ie && (e.flags |= 8192), ie = c.callbacks, ie === null ? c.callbacks = [K] : ie.push(K));
        } else
          ie = {
            lane: K,
            tag: R.tag,
            payload: R.payload,
            callback: R.callback,
            next: null
          }, le === null ? (Z = le = ie, F = he) : le = le.next = ie, w |= K;
        if (R = R.next, R === null) {
          if (R = c.shared.pending, R === null)
            break;
          ie = R, R = ie.next, ie.next = null, c.lastBaseUpdate = ie, c.shared.pending = null;
        }
      } while (!0);
      le === null && (F = he), c.baseState = F, c.firstBaseUpdate = Z, c.lastBaseUpdate = le, f === null && (c.shared.lanes = 0), ka |= w, e.lanes = w, e.memoizedState = he;
    }
  }
  function gg(e, t) {
    if (typeof e != "function")
      throw Error(l(191, e));
    e.call(t);
  }
  function yg(e, t) {
    var r = e.callbacks;
    if (r !== null)
      for (e.callbacks = null, e = 0; e < r.length; e++)
        gg(r[e], t);
  }
  var Da = je(null), Is = je(0);
  function bg(e, t) {
    e = ra, Re(Is, e), Re(Da, t), ra = e | t.baseLanes;
  }
  function Qd() {
    Re(Is, ra), Re(Da, Da.current);
  }
  function Zd() {
    ra = Is.current, Ce(Da), Ce(Is);
  }
  var Wt = je(null), sn = null;
  function Ia(e) {
    var t = e.alternate;
    Re(Jt, Jt.current & 1), Re(Wt, e), sn === null && (t === null || Da.current !== null || t.memoizedState !== null) && (sn = e);
  }
  function Wd(e) {
    Re(Jt, Jt.current), Re(Wt, e), sn === null && (sn = e);
  }
  function wg(e) {
    e.tag === 22 ? (Re(Jt, Jt.current), Re(Wt, e), sn === null && (sn = e)) : za();
  }
  function za() {
    Re(Jt, Jt.current), Re(Wt, Wt.current);
  }
  function In(e) {
    Ce(Wt), sn === e && (sn = null), Ce(Jt);
  }
  var Jt = je(0);
  function Pl(e, t) {
    Re(Wt, Wt.current), Re(Jt, t);
  }
  function Jd(e) {
    Ce(Jt), Ce(Wt), sn === e && (sn = null);
  }
  function zs(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var r = t.memoizedState;
        if (r !== null && (r = r.dehydrated, r === null || Sh(r) || Eh(r)))
          return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var Jr = 0, Ie = null, nt = null, Ft = null, Ls = !1, yo = !1, xi = !1, js = 0, Vl = 0, bo = null, m5 = 0;
  function Tt() {
    throw Error(l(321));
  }
  function em(e, t) {
    if (t === null) return !1;
    for (var r = 0; r < t.length && r < e.length; r++)
      if (!Dn(e[r], t[r])) return !1;
    return !0;
  }
  function tm(e, t, r, o, c, f) {
    return Jr = f, Ie = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, ae.H = e === null || e.memoizedState === null ? ry : ay, xi = !1, f = r(o, c), xi = !1, yo && (f = Eg(
      t,
      r,
      o,
      c
    )), Sg(e), f;
  }
  function Sg(e) {
    ae.H = Bs;
    var t = nt !== null && nt.next !== null;
    if (Jr = 0, Ft = nt = Ie = null, Ls = !1, Vl = 0, bo = null, t) throw Error(l(300));
    e === null || kt || (e = e.dependencies, e !== null && Rs(e) && (kt = !0));
  }
  function Eg(e, t, r, o) {
    Ie = e;
    var c = 0;
    do {
      if (yo && (bo = null), Vl = 0, yo = !1, 25 <= c) throw Error(l(301));
      if (c += 1, Ft = nt = null, e.updateQueue != null) {
        var f = e.updateQueue;
        f.lastEffect = null, f.events = null, f.stores = null, f.memoCache != null && (f.memoCache.index = 0);
      }
      ae.H = S5, f = t(r, o);
    } while (yo);
    return f;
  }
  function h5() {
    var e = ae.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? Hl(t) : t, e = e.useState()[0], (nt !== null ? nt.memoizedState : null) !== e && (Ie.flags |= 1024), t;
  }
  function nm() {
    var e = js !== 0;
    return js = 0, e;
  }
  function rm(e, t, r) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~r;
  }
  function am(e) {
    if (Ls) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      Ls = !1;
    }
    Jr = 0, Ft = nt = Ie = null, yo = !1, Vl = js = 0, bo = null;
  }
  function hn() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Ft === null ? Ie.memoizedState = Ft = e : Ft = Ft.next = e, Ft;
  }
  function _t() {
    if (nt === null) {
      var e = Ie.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = nt.next;
    var t = Ft === null ? Ie.memoizedState : Ft.next;
    if (t !== null)
      Ft = t, nt = e;
    else {
      if (e === null)
        throw Ie.alternate === null ? Error(l(467)) : Error(l(310));
      nt = e, e = {
        memoizedState: nt.memoizedState,
        baseState: nt.baseState,
        baseQueue: nt.baseQueue,
        queue: nt.queue,
        next: null
      }, Ft === null ? Ie.memoizedState = Ft = e : Ft = Ft.next = e;
    }
    return Ft;
  }
  function Fs() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Hl(e) {
    var t = Vl;
    return Vl += 1, bo === null && (bo = []), e = dg(bo, e, t), t = Ie, (Ft === null ? t.memoizedState : Ft.next) === null && (t = t.alternate, ae.H = t === null || t.memoizedState === null ? ry : ay), e;
  }
  function ks(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Hl(e);
      if (e.$$typeof === j) return;
      if (e.$$typeof === re) return Zt(e);
    }
    throw Error(l(438, String(e)));
  }
  function im(e) {
    var t = null, r = Ie.updateQueue;
    if (r !== null && (t = r.memoCache), t == null) {
      var o = Ie.alternate;
      o !== null && (o = o.updateQueue, o !== null && (o = o.memoCache, o != null && (t = {
        data: o.data.map(function(c) {
          return c.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), r === null && (r = Fs(), Ie.updateQueue = r), r.memoCache = t, r = t.data[t.index], r === void 0)
      for (r = t.data[t.index] = Array(e), o = 0; o < e; o++)
        r[o] = ue;
    return t.index++, r;
  }
  function ea(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Ps(e) {
    var t = _t();
    return om(t, nt, e);
  }
  function om(e, t, r) {
    var o = e.queue;
    if (o === null) throw Error(l(311));
    o.lastRenderedReducer = r;
    var c = e.baseQueue, f = o.pending;
    if (f !== null) {
      if (c !== null) {
        var w = c.next;
        c.next = f.next, f.next = w;
      }
      t.baseQueue = c = f, o.pending = null;
    }
    if (f = e.baseState, c === null) e.memoizedState = f;
    else {
      t = c.next;
      var R = w = null, F = null, Z = t, le = !1;
      do {
        var he = Z.lane & -536870913;
        if (he !== Z.lane ? (Be & he) === he : (Jr & he) === he) {
          var K = Z.revertLane;
          if (K === 0)
            F !== null && (F = F.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: Z.action,
              hasEagerState: Z.hasEagerState,
              eagerState: Z.eagerState,
              next: null
            }), he === yi && (le = !0);
          else if ((Jr & K) === K) {
            Z = Z.next, K === yi && (le = !0);
            continue;
          } else
            he = {
              lane: 0,
              revertLane: Z.revertLane,
              gesture: null,
              action: Z.action,
              hasEagerState: Z.hasEagerState,
              eagerState: Z.eagerState,
              next: null
            }, F === null ? (R = F = he, w = f) : F = F.next = he, Ie.lanes |= K, ka |= K;
          he = Z.action, xi && r(f, he), f = Z.hasEagerState ? Z.eagerState : r(f, he);
        } else
          K = {
            lane: he,
            revertLane: Z.revertLane,
            gesture: Z.gesture,
            action: Z.action,
            hasEagerState: Z.hasEagerState,
            eagerState: Z.eagerState,
            next: null
          }, F === null ? (R = F = K, w = f) : F = F.next = K, Ie.lanes |= he, ka |= he;
        Z = Z.next;
      } while (Z !== null && Z !== t);
      if (F === null ? w = f : F.next = R, !Dn(f, e.memoizedState) && (kt = !0, le && (r = po, r !== null)))
        throw r;
      e.memoizedState = f, e.baseState = w, e.baseQueue = F, o.lastRenderedState = f;
    }
    return c === null && (o.lanes = 0), [e.memoizedState, o.dispatch];
  }
  function lm(e) {
    var t = _t(), r = t.queue;
    if (r === null) throw Error(l(311));
    r.lastRenderedReducer = e;
    var o = r.dispatch, c = r.pending, f = t.memoizedState;
    if (c !== null) {
      r.pending = null;
      var w = c = c.next;
      do
        f = e(f, w.action), w = w.next;
      while (w !== c);
      Dn(f, t.memoizedState) || (kt = !0), t.memoizedState = f, t.baseQueue === null && (t.baseState = f), r.lastRenderedState = f;
    }
    return [f, o];
  }
  function xg(e, t, r) {
    var o = Ie, c = _t(), f = ke;
    if (f) {
      if (r === void 0) throw Error(l(407));
      r = r();
    } else r = t();
    var w = !Dn(
      (nt || c).memoizedState,
      r
    );
    if (w && (c.memoizedState = r, kt = !0), c = c.queue, cm(Rg.bind(null, o, c, e), [
      e
    ]), e = c.getSnapshot !== t || w || Ft !== null && (Ft.memoizedState.tag & 1) !== 0, wo(
      e ? 9 : 8,
      { destroy: void 0 },
      Tg.bind(null, o, c, r, t),
      null
    ), e) {
      if (o.flags |= 2048, lt === null) throw Error(l(349));
      f || (Jr & 127) !== 0 || Cg(o, t, r);
    }
    return r;
  }
  function Cg(e, t, r) {
    e.flags |= 16384, e = { getSnapshot: t, value: r }, t = Ie.updateQueue, t === null ? (t = Fs(), Ie.updateQueue = t, t.stores = [e]) : (r = t.stores, r === null ? t.stores = [e] : r.push(e));
  }
  function Tg(e, t, r, o) {
    t.value = r, t.getSnapshot = o, Mg(t) && Ag(e);
  }
  function Rg(e, t, r) {
    return r(function() {
      Mg(t) && Ag(e);
    });
  }
  function Mg(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var r = t();
      return !Dn(e, r);
    } catch {
      return !0;
    }
  }
  function Ag(e) {
    var t = di(e, 2);
    t !== null && Tn(t, e, 2);
  }
  function um(e) {
    var t = hn();
    if (typeof e == "function") {
      var r = e;
      if (e = r(), xi) {
        un(!0);
        try {
          r();
        } finally {
          un(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: ea,
      lastRenderedState: e
    }, t;
  }
  function Ng(e, t, r, o) {
    return e.baseState = r, om(
      e,
      nt,
      typeof o == "function" ? o : ea
    );
  }
  function p5(e, t, r, o, c) {
    if (Us(e)) throw Error(l(485));
    if (e = t.action, e !== null) {
      var f = {
        payload: c,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(w) {
          f.listeners.push(w);
        }
      };
      ae.T !== null ? r(!0) : f.isTransition = !1, o(f), r = t.pending, r === null ? (f.next = t.pending = f, Og(t, f)) : (f.next = r.next, t.pending = r.next = f);
    }
  }
  function Og(e, t) {
    var r = t.action, o = t.payload, c = e.state;
    if (t.isTransition) {
      var f = ae.T, w = {};
      w.types = f !== null ? f.types : null, ae.T = w;
      try {
        var R = r(c, o), F = ae.S;
        F !== null && F(w, R), _g(e, t, R);
      } catch (Z) {
        sm(e, t, Z);
      } finally {
        f !== null && w.types !== null && (f.types = w.types), ae.T = f;
      }
    } else
      try {
        f = r(c, o), _g(e, t, f);
      } catch (Z) {
        sm(e, t, Z);
      }
  }
  function _g(e, t, r) {
    r !== null && typeof r == "object" && typeof r.then == "function" ? r.then(
      function(o) {
        Dg(e, t, o);
      },
      function(o) {
        return sm(e, t, o);
      }
    ) : Dg(e, t, r);
  }
  function Dg(e, t, r) {
    t.status = "fulfilled", t.value = r, Ig(t), e.state = r, t = e.pending, t !== null && (r = t.next, r === t ? e.pending = null : (r = r.next, t.next = r, Og(e, r)));
  }
  function sm(e, t, r) {
    var o = e.pending;
    if (e.pending = null, o !== null) {
      o = o.next;
      do
        t.status = "rejected", t.reason = r, Ig(t), t = t.next;
      while (t !== o);
    }
    e.action = null;
  }
  function Ig(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function zg(e, t) {
    return t;
  }
  function Lg(e, t) {
    if (ke) {
      var r = lt.formState;
      if (r !== null) {
        e: {
          var o = Ie;
          if (ke) {
            if (ct) {
              t: {
                for (var c = ct, f = Gn; c.nodeType !== 8; ) {
                  if (!f) {
                    c = null;
                    break t;
                  }
                  if (c = Kn(
                    c.nextSibling
                  ), c === null) {
                    c = null;
                    break t;
                  }
                }
                f = c.data, c = f === "F!" || f === "F" ? c : null;
              }
              if (c) {
                ct = Kn(
                  c.nextSibling
                ), o = c.data === "F!";
                break e;
              }
            }
            Ra(o);
          }
          o = !1;
        }
        o && (t = r[0]);
      }
    }
    return r = hn(), r.memoizedState = r.baseState = t, o = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: zg,
      lastRenderedState: t
    }, r.queue = o, r = ey.bind(
      null,
      Ie,
      o
    ), o.dispatch = r, o = um(!1), f = pm.bind(
      null,
      Ie,
      !1,
      o.queue
    ), o = hn(), c = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, o.queue = c, r = p5.bind(
      null,
      Ie,
      c,
      f,
      r
    ), c.dispatch = r, o.memoizedState = e, [t, r, !1];
  }
  function jg(e) {
    var t = _t();
    return Fg(t, nt, e);
  }
  function Fg(e, t, r) {
    if (t = om(
      e,
      t,
      zg
    )[0], e = Ps(ea)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var o = Hl(t);
      } catch (w) {
        throw w === vo ? Ns : w;
      }
    else o = t;
    t = _t();
    var c = t.queue, f = c.dispatch;
    return r !== t.memoizedState && (Ie.flags |= 2048, wo(
      9,
      { destroy: void 0 },
      v5.bind(null, c, r),
      null
    )), [o, f, e];
  }
  function v5(e, t) {
    e.action = t;
  }
  function kg(e) {
    var t = _t(), r = nt;
    if (r !== null)
      return Fg(t, r, e);
    _t(), t = t.memoizedState, r = _t();
    var o = r.queue.dispatch;
    return r.memoizedState = e, [t, o, !1];
  }
  function wo(e, t, r, o) {
    return e = { tag: e, create: r, deps: o, inst: t, next: null }, t = Ie.updateQueue, t === null && (t = Fs(), Ie.updateQueue = t), r = t.lastEffect, r === null ? t.lastEffect = e.next = e : (o = r.next, r.next = e, e.next = o, t.lastEffect = e), e;
  }
  function Pg() {
    return _t().memoizedState;
  }
  function Vs(e, t, r, o) {
    var c = hn();
    Ie.flags |= e, c.memoizedState = wo(
      1 | t,
      { destroy: void 0 },
      r,
      o === void 0 ? null : o
    );
  }
  function Hs(e, t, r, o) {
    var c = _t();
    o = o === void 0 ? null : o;
    var f = c.memoizedState.inst;
    nt !== null && o !== null && em(o, nt.memoizedState.deps) ? c.memoizedState = wo(t, f, r, o) : (Ie.flags |= e, c.memoizedState = wo(
      1 | t,
      f,
      r,
      o
    ));
  }
  function Vg(e, t) {
    Vs(8390656, 8, e, t);
  }
  function cm(e, t) {
    Hs(2048, 8, e, t);
  }
  function g5(e) {
    Ie.flags |= 4;
    var t = Ie.updateQueue;
    if (t === null)
      t = Fs(), Ie.updateQueue = t, t.events = [e];
    else {
      var r = t.events;
      r === null ? t.events = [e] : r.push(e);
    }
  }
  function Hg(e) {
    var t = _t().memoizedState;
    return g5({ ref: t, nextImpl: e }), function() {
      if ((Xe & 2) !== 0) throw Error(l(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function Ug(e, t) {
    return Hs(4, 2, e, t);
  }
  function Bg(e, t) {
    return Hs(4, 4, e, t);
  }
  function qg(e, t) {
    if (typeof t == "function") {
      e = e();
      var r = t(e);
      return function() {
        typeof r == "function" ? r() : t(null);
      };
    }
    if (t != null)
      return e = e(), t.current = e, function() {
        t.current = null;
      };
  }
  function $g(e, t, r) {
    r = r != null ? r.concat([e]) : null, Hs(4, 4, qg.bind(null, t, e), r);
  }
  function fm() {
  }
  function Gg(e, t) {
    var r = _t();
    t = t === void 0 ? null : t;
    var o = r.memoizedState;
    return t !== null && em(t, o[1]) ? o[0] : (r.memoizedState = [e, t], e);
  }
  function Yg(e, t) {
    var r = _t();
    t = t === void 0 ? null : t;
    var o = r.memoizedState;
    if (t !== null && em(t, o[1]))
      return o[0];
    if (o = e(), xi) {
      un(!0);
      try {
        e();
      } finally {
        un(!1);
      }
    }
    return r.memoizedState = [o, t], o;
  }
  function dm(e, t, r) {
    return r === void 0 || (Jr & 1073741824) !== 0 && (Be & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = r, e = r1(), Ie.lanes |= e, ka |= e, r);
  }
  function Kg(e, t, r, o) {
    return Dn(r, t) ? r : Da.current !== null ? (e = dm(e, r, o), Dn(e, t) || (kt = !0), e) : (Jr & 106) === 0 || (Jr & 1073741824) !== 0 && (Be & 261930) === 0 ? (kt = !0, e.memoizedState = r) : (e = r1(), Ie.lanes |= e, ka |= e, t);
  }
  function Xg(e, t, r, o, c) {
    var f = ce.p;
    ce.p = f !== 0 && 8 > f ? f : 8;
    var w = ae.T, R = {};
    R.types = w !== null ? w.types : null, ae.T = R, pm(e, !1, t, r);
    try {
      var F = c(), Z = ae.S;
      if (Z !== null && Z(R, F), F !== null && typeof F == "object" && typeof F.then == "function") {
        var le = d5(
          F,
          o
        );
        Ul(
          e,
          t,
          le,
          Fn(e)
        );
      } else
        Ul(
          e,
          t,
          o,
          Fn(e)
        );
    } catch (he) {
      Ul(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: he },
        Fn()
      );
    } finally {
      ce.p = f, w !== null && R.types !== null && (w.types = R.types), ae.T = w;
    }
  }
  function y5() {
  }
  function mm(e, t, r, o) {
    if (e.tag !== 5) throw Error(l(476));
    var c = Qg(e).queue;
    Xg(
      e,
      c,
      t,
      ve,
      r === null ? y5 : function() {
        return Zg(e), r(o);
      }
    );
  }
  function Qg(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: ve,
      baseState: ve,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: ea,
        lastRenderedState: ve
      },
      next: null
    };
    var r = {};
    return t.next = {
      memoizedState: r,
      baseState: r,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: ea,
        lastRenderedState: r
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function Zg(e) {
    var t = Qg(e);
    t.next === null && (t = e.alternate.memoizedState), Ul(
      e,
      t.next.queue,
      {},
      Fn()
    );
  }
  function hm() {
    return Zt(Po);
  }
  function Wg() {
    return _t().memoizedState;
  }
  function Jg() {
    return _t().memoizedState;
  }
  function b5(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var r = Fn();
          e = Oa(r);
          var o = _a(t, e, r);
          o !== null && (Tn(o, t, r), jl(o, t, r)), t = { cache: Ud() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function w5(e, t, r) {
    var o = Fn();
    r = {
      lane: o,
      revertLane: 0,
      gesture: null,
      action: r,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Us(e) ? ty(t, r) : (r = Id(e, t, r, o), r !== null && (Tn(r, e, o), ny(r, t, o)));
  }
  function ey(e, t, r) {
    var o = Fn();
    Ul(e, t, r, o);
  }
  function Ul(e, t, r, o) {
    var c = {
      lane: o,
      revertLane: 0,
      gesture: null,
      action: r,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Us(e)) ty(t, c);
    else {
      var f = e.alternate;
      if (e.lanes === 0 && (f === null || f.lanes === 0) && (f = t.lastRenderedReducer, f !== null))
        try {
          var w = t.lastRenderedState, R = f(w, r);
          if (c.hasEagerState = !0, c.eagerState = R, Dn(R, w))
            return bs(e, t, c, 0), lt === null && ys(), !1;
        } catch {
        } finally {
        }
      if (r = Id(e, t, c, o), r !== null)
        return Tn(r, e, o), ny(r, t, o), !0;
    }
    return !1;
  }
  function pm(e, t, r, o) {
    if (o = {
      lane: 2,
      revertLane: ih(),
      gesture: null,
      action: o,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Us(e)) {
      if (t) throw Error(l(479));
    } else
      t = Id(
        e,
        r,
        o,
        2
      ), t !== null && Tn(t, e, 2);
  }
  function Us(e) {
    var t = e.alternate;
    return e === Ie || t !== null && t === Ie;
  }
  function ty(e, t) {
    yo = Ls = !0;
    var r = e.pending;
    r === null ? t.next = t : (t.next = r.next, r.next = t), e.pending = t;
  }
  function ny(e, t, r) {
    if ((r & 4194048) !== 0) {
      var o = t.lanes;
      o &= e.pendingLanes, r |= o, t.lanes = r, dn(e, r);
    }
  }
  var Bs = {
    readContext: Zt,
    use: ks,
    useCallback: Tt,
    useContext: Tt,
    useEffect: Tt,
    useImperativeHandle: Tt,
    useLayoutEffect: Tt,
    useInsertionEffect: Tt,
    useMemo: Tt,
    useReducer: Tt,
    useRef: Tt,
    useState: Tt,
    useDebugValue: Tt,
    useDeferredValue: Tt,
    useTransition: Tt,
    useSyncExternalStore: Tt,
    useId: Tt,
    useHostTransitionStatus: Tt,
    useFormState: Tt,
    useActionState: Tt,
    useOptimistic: Tt,
    useMemoCache: Tt,
    useCacheRefresh: Tt,
    useEffectEvent: Tt
  }, ry = {
    readContext: Zt,
    use: ks,
    useCallback: function(e, t) {
      return hn().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: Zt,
    useEffect: Vg,
    useImperativeHandle: function(e, t, r) {
      r = r != null ? r.concat([e]) : null, Vs(
        4194308,
        4,
        qg.bind(null, t, e),
        r
      );
    },
    useLayoutEffect: function(e, t) {
      return Vs(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      Vs(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var r = hn();
      t = t === void 0 ? null : t;
      var o = e();
      if (xi) {
        un(!0);
        try {
          e();
        } finally {
          un(!1);
        }
      }
      return r.memoizedState = [o, t], o;
    },
    useReducer: function(e, t, r) {
      var o = hn();
      if (r !== void 0) {
        var c = r(t);
        if (xi) {
          un(!0);
          try {
            r(t);
          } finally {
            un(!1);
          }
        }
      } else c = t;
      return o.memoizedState = o.baseState = c, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: c
      }, o.queue = e, e = e.dispatch = w5.bind(
        null,
        Ie,
        e
      ), [o.memoizedState, e];
    },
    useRef: function(e) {
      var t = hn();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = um(e);
      var t = e.queue, r = ey.bind(null, Ie, t);
      return t.dispatch = r, [e.memoizedState, r];
    },
    useDebugValue: fm,
    useDeferredValue: function(e, t) {
      var r = hn();
      return dm(r, e, t);
    },
    useTransition: function() {
      var e = um(!1);
      return e = Xg.bind(
        null,
        Ie,
        e.queue,
        !0,
        !1
      ), hn().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, r) {
      var o = Ie, c = hn();
      if (ke) {
        if (r === void 0)
          throw Error(l(407));
        r = r();
      } else {
        if (r = t(), lt === null)
          throw Error(l(349));
        (Be & 127) !== 0 || Cg(o, t, r);
      }
      c.memoizedState = r;
      var f = { value: r, getSnapshot: t };
      return c.queue = f, Vg(Rg.bind(null, o, f, e), [
        e
      ]), o.flags |= 2048, wo(
        9,
        { destroy: void 0 },
        Tg.bind(
          null,
          o,
          f,
          r,
          t
        ),
        null
      ), r;
    },
    useId: function() {
      var e = hn(), t = lt.identifierPrefix;
      if (ke) {
        var r = Rr, o = Tr;
        r = (o & ~(1 << 32 - zt(o) - 1)).toString(32) + r, t = "_" + t + "R_" + r, r = js++, 0 < r && (t += "H" + r.toString(32)), t += "_";
      } else
        r = m5++, t = "_" + t + "r_" + r.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: hm,
    useFormState: Lg,
    useActionState: Lg,
    useOptimistic: function(e) {
      var t = hn();
      t.memoizedState = t.baseState = e;
      var r = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = r, t = pm.bind(
        null,
        Ie,
        !0,
        r
      ), r.dispatch = t, [e, t];
    },
    useMemoCache: im,
    useCacheRefresh: function() {
      return hn().memoizedState = b5.bind(
        null,
        Ie
      );
    },
    useEffectEvent: function(e) {
      var t = hn(), r = { impl: e };
      return t.memoizedState = r, function() {
        if ((Xe & 2) !== 0)
          throw Error(l(440));
        return r.impl.apply(void 0, arguments);
      };
    }
  }, ay = {
    readContext: Zt,
    use: ks,
    useCallback: Gg,
    useContext: Zt,
    useEffect: cm,
    useImperativeHandle: $g,
    useInsertionEffect: Ug,
    useLayoutEffect: Bg,
    useMemo: Yg,
    useReducer: Ps,
    useRef: Pg,
    useState: function() {
      return Ps(ea);
    },
    useDebugValue: fm,
    useDeferredValue: function(e, t) {
      var r = _t();
      return Kg(
        r,
        nt.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Ps(ea)[0], t = _t().memoizedState;
      return [
        typeof e == "boolean" ? e : Hl(e),
        t
      ];
    },
    useSyncExternalStore: xg,
    useId: Wg,
    useHostTransitionStatus: hm,
    useFormState: jg,
    useActionState: jg,
    useOptimistic: function(e, t) {
      var r = _t();
      return Ng(r, nt, e, t);
    },
    useMemoCache: im,
    useCacheRefresh: Jg,
    useEffectEvent: Hg
  }, S5 = {
    readContext: Zt,
    use: ks,
    useCallback: Gg,
    useContext: Zt,
    useEffect: cm,
    useImperativeHandle: $g,
    useInsertionEffect: Ug,
    useLayoutEffect: Bg,
    useMemo: Yg,
    useReducer: lm,
    useRef: Pg,
    useState: function() {
      return lm(ea);
    },
    useDebugValue: fm,
    useDeferredValue: function(e, t) {
      var r = _t();
      return nt === null ? dm(r, e, t) : Kg(
        r,
        nt.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = lm(ea)[0], t = _t().memoizedState;
      return [
        typeof e == "boolean" ? e : Hl(e),
        t
      ];
    },
    useSyncExternalStore: xg,
    useId: Wg,
    useHostTransitionStatus: hm,
    useFormState: kg,
    useActionState: kg,
    useOptimistic: function(e, t) {
      var r = _t();
      return nt !== null ? Ng(r, nt, e, t) : (r.baseState = e, [e, r.queue.dispatch]);
    },
    useMemoCache: im,
    useCacheRefresh: Jg,
    useEffectEvent: Hg
  };
  function vm(e, t, r, o) {
    t = e.memoizedState, r = r(o, t), r = r == null ? t : k({}, t, r), e.memoizedState = r, e.lanes === 0 && (e.updateQueue.baseState = r);
  }
  var gm = {
    enqueueSetState: function(e, t, r) {
      e = e._reactInternals;
      var o = Fn(), c = Oa(o);
      c.payload = t, r != null && (c.callback = r), t = _a(e, c, o), t !== null && (Tn(t, e, o), jl(t, e, o));
    },
    enqueueReplaceState: function(e, t, r) {
      e = e._reactInternals;
      var o = Fn(), c = Oa(o);
      c.tag = 1, c.payload = t, r != null && (c.callback = r), t = _a(e, c, o), t !== null && (Tn(t, e, o), jl(t, e, o));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var r = Fn(), o = Oa(r);
      o.tag = 2, t != null && (o.callback = t), t = _a(e, o, r), t !== null && (Tn(t, e, r), jl(t, e, r));
    }
  };
  function iy(e, t, r, o, c, f, w) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(o, f, w) : t.prototype && t.prototype.isPureReactComponent ? !Al(r, o) || !Al(c, f) : !0;
  }
  function oy(e, t, r, o) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(r, o), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(r, o), t.state !== e && gm.enqueueReplaceState(t, t.state, null);
  }
  function Ci(e, t) {
    var r = t;
    if ("ref" in t) {
      r = {};
      for (var o in t)
        o !== "ref" && (r[o] = t[o]);
    }
    if (e = e.defaultProps) {
      r === t && (r = k({}, r));
      for (var c in e)
        r[c] === void 0 && (r[c] = e[c]);
    }
    return r;
  }
  function ly(e) {
    gs(e);
  }
  function uy(e) {
    console.error(e);
  }
  function sy(e) {
    gs(e);
  }
  function qs(e, t) {
    try {
      var r = e.onUncaughtError;
      r(t.value, { componentStack: t.stack });
    } catch (o) {
      setTimeout(function() {
        throw o;
      });
    }
  }
  function cy(e, t, r) {
    try {
      var o = e.onCaughtError;
      o(r.value, {
        componentStack: r.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (c) {
      setTimeout(function() {
        throw c;
      });
    }
  }
  function ym(e, t, r) {
    return r = Oa(r), r.tag = 3, r.payload = { element: null }, r.callback = function() {
      qs(e, t);
    }, r;
  }
  function fy(e) {
    return e = Oa(e), e.tag = 3, e;
  }
  function dy(e, t, r, o) {
    var c = r.type.getDerivedStateFromError;
    if (typeof c == "function") {
      var f = o.value;
      e.payload = function() {
        return c(f);
      }, e.callback = function() {
        cy(t, r, o);
      };
    }
    var w = r.stateNode;
    w !== null && typeof w.componentDidCatch == "function" && (e.callback = function() {
      cy(t, r, o), typeof c != "function" && (Pa === null ? Pa = /* @__PURE__ */ new Set([this]) : Pa.add(this));
      var R = o.stack;
      this.componentDidCatch(o.value, {
        componentStack: R !== null ? R : ""
      });
    });
  }
  function E5(e, t, r, o, c) {
    if (r.flags |= 32768, o !== null && typeof o == "object" && typeof o.then == "function") {
      if (t = r.alternate, t !== null && vi(
        t,
        r,
        c,
        !0
      ), r = Wt.current, r !== null) {
        switch (r.tag) {
          case 31:
          case 13:
          case 19:
            return sn === null ? fc() : r.alternate === null && Rt === 0 && (Rt = 3), r.flags &= -257, r.flags |= 65536, r.lanes = c, o === Os ? r.flags |= 16384 : (t = r.updateQueue, t === null ? r.updateQueue = /* @__PURE__ */ new Set([o]) : t.add(o), nh(e, o, c)), !1;
          case 22:
            return r.flags |= 65536, o === Os ? r.flags |= 16384 : (t = r.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([o])
            }, r.updateQueue = t) : (r = t.retryQueue, r === null ? t.retryQueue = /* @__PURE__ */ new Set([o]) : r.add(o)), nh(e, o, c)), !1;
        }
        throw Error(l(435, r.tag));
      }
      return nh(e, o, c), fc(), !1;
    }
    if (ke)
      return t = Wt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = c, o !== kd && (e = Error(l(422), { cause: o }), _l(Bn(e, r)))) : (o !== kd && (t = Error(l(423), {
        cause: o
      }), _l(
        Bn(t, r)
      )), e = e.current.alternate, e.flags |= 65536, c &= -c, e.lanes |= c, o = Bn(o, r), c = ym(
        e.stateNode,
        o,
        c
      ), Kd(e, c), Rt !== 4 && (Rt = 2)), !1;
    var f = Error(l(520), { cause: o });
    if (f = Bn(f, r), Ql === null ? Ql = [f] : Ql.push(f), Rt !== 4 && (Rt = 2), t === null) return !0;
    o = Bn(o, r), r = t;
    do {
      switch (r.tag) {
        case 3:
          return r.flags |= 65536, e = c & -c, r.lanes |= e, e = ym(r.stateNode, o, e), Kd(r, e), !1;
        case 1:
          if (t = r.type, f = r.stateNode, (r.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || f !== null && typeof f.componentDidCatch == "function" && (Pa === null || !Pa.has(f))))
            return r.flags |= 65536, c &= -c, r.lanes |= c, c = fy(c), dy(
              c,
              e,
              r,
              o
            ), Kd(r, c), !1;
          break;
        case 22:
          if (r.memoizedState !== null)
            return r.flags |= 65536, !1;
      }
      r = r.return;
    } while (r !== null);
    return !1;
  }
  var bm = Error(l(461)), kt = !1;
  function Ut(e, t, r, o) {
    t.child = e === null ? vg(t, null, r, o) : Ei(
      t,
      e.child,
      r,
      o
    );
  }
  function my(e, t, r, o, c) {
    r = r.render;
    var f = t.ref;
    if ("ref" in o) {
      var w = {};
      for (var R in o)
        R !== "ref" && (w[R] = o[R]);
    } else w = o;
    return gi(t), o = tm(
      e,
      t,
      r,
      w,
      f,
      c
    ), R = nm(), e !== null && !kt ? (rm(e, t, c), ta(e, t, c)) : (ke && R && xs(t), t.flags |= 1, Ut(e, t, o, c), t.child);
  }
  function hy(e, t, r, o, c) {
    if (e === null) {
      var f = r.type;
      return typeof f == "function" && !zd(f) && f.defaultProps === void 0 && r.compare === null ? (t.tag = 15, t.type = f, py(
        e,
        t,
        f,
        o,
        c
      )) : (e = Ss(
        r.type,
        null,
        o,
        t,
        t.mode,
        c
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (f = e.child, !Mm(e, c)) {
      var w = f.memoizedProps;
      if (r = r.compare, r = r !== null ? r : Al, r(w, o) && e.ref === t.ref)
        return ta(e, t, c);
    }
    return t.flags |= 1, e = Xr(f, o), e.ref = t.ref, e.return = t, t.child = e;
  }
  function py(e, t, r, o, c) {
    if (e !== null) {
      var f = e.memoizedProps;
      if (Al(f, o) && e.ref === t.ref)
        if (kt = !1, t.pendingProps = o = f, Mm(e, c))
          (e.flags & 131072) !== 0 && (kt = !0);
        else
          return t.lanes = e.lanes, ta(e, t, c);
    }
    return wm(
      e,
      t,
      r,
      o,
      c
    );
  }
  function vy(e, t, r, o) {
    var c = o.children, f = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), o.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (f = f !== null ? f.baseLanes | r : r, e !== null) {
          for (o = t.child = e.child, c = 0; o !== null; )
            c = c | o.lanes | o.childLanes, o = o.sibling;
          o = c & ~f;
        } else o = 0, t.child = null;
        return gy(
          e,
          t,
          f,
          r,
          o
        );
      }
      if ((r & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && As(
          t,
          f !== null ? f.cachePool : null
        ), f !== null ? bg(t, f) : Qd(), wg(t);
      else
        return o = t.lanes = 536870912, gy(
          e,
          t,
          f !== null ? f.baseLanes | r : r,
          r,
          o
        );
    } else
      f !== null ? (As(t, f.cachePool), bg(t, f), za(), t.memoizedState = null) : (e !== null && As(t, null), Qd(), za());
    return Ut(e, t, c, r), t.child;
  }
  function Bl(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function gy(e, t, r, o, c) {
    var f = qd();
    return f = f === null ? null : { parent: jt._currentValue, pool: f }, t.memoizedState = {
      baseLanes: r,
      cachePool: f
    }, e !== null && As(t, null), Qd(), wg(t), e !== null && vi(e, t, o, !0), t.childLanes = c, null;
  }
  function $s(e, t) {
    return t = Gs(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function yy(e, t, r) {
    return Ei(t, e.child, null, r), e = $s(t, t.pendingProps), e.flags |= 2, In(t), t.memoizedState = null, e;
  }
  function x5(e, t, r) {
    var o = t.pendingProps, c = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (ke) {
        if (o.mode === "hidden")
          return e = $s(t, o), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, Bl(null, e);
        if (Wd(t), (e = ct) ? (e = q1(
          e,
          Gn
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Ca !== null ? { id: Tr, overflow: Rr } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, r = tg(e), r.return = t, t.child = r, $t = t, ct = null)) : e = null, e === null) throw Ra(t);
        return t.lanes = 536870912, null;
      }
      return $s(t, o);
    }
    var f = e.memoizedState;
    if (f !== null) {
      var w = f.dehydrated;
      if (Wd(t), c)
        if (t.flags & 256)
          t.flags &= -257, t = yy(
            e,
            t,
            r
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(l(558));
      else if (kt || vi(e, t, r, !1), c = (r & e.childLanes) !== 0, kt || c) {
        if (Da.current === null) {
          if (o = lt, o !== null && (w = Ve(o, r), w !== 0 && w !== f.retryLane))
            throw f.retryLane = w, di(e, w), Tn(o, e, w), bm;
          fc();
        }
        t = yy(
          e,
          t,
          r
        );
      } else
        e = f.treeContext, ct = Kn(w.nextSibling), $t = t, ke = !0, Ta = null, Gn = !1, e !== null && ag(t, e), t = $s(t, o), t.flags |= 134221824;
      return t;
    }
    return e = Xr(e.child, {
      mode: o.mode,
      children: o.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function So(e, t) {
    var r = t.ref;
    if (r === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof r != "function" && typeof r != "object")
        throw Error(l(284));
      (e === null || e.ref !== r) && (t.flags |= 4194816);
    }
  }
  function wm(e, t, r, o, c) {
    return gi(t), r = tm(
      e,
      t,
      r,
      o,
      void 0,
      c
    ), o = nm(), e !== null && !kt ? (rm(e, t, c), ta(e, t, c)) : (ke && o && xs(t), t.flags |= 1, Ut(e, t, r, c), t.child);
  }
  function by(e, t, r, o, c, f) {
    return gi(t), t.updateQueue = null, r = Eg(
      t,
      o,
      r,
      c
    ), Sg(e), o = nm(), e !== null && !kt ? (rm(e, t, f), ta(e, t, f)) : (ke && o && xs(t), t.flags |= 1, Ut(e, t, r, f), t.child);
  }
  function wy(e, t, r, o, c) {
    if (gi(t), t.stateNode === null) {
      var f = co, w = r.contextType;
      typeof w == "object" && w !== null && (f = Zt(w)), f = new r(o, f), t.memoizedState = f.state !== null && f.state !== void 0 ? f.state : null, f.updater = gm, t.stateNode = f, f._reactInternals = t, f = t.stateNode, f.props = o, f.state = t.memoizedState, f.refs = {}, Gd(t), w = r.contextType, f.context = typeof w == "object" && w !== null ? Zt(w) : co, f.state = t.memoizedState, w = r.getDerivedStateFromProps, typeof w == "function" && (vm(
        t,
        r,
        w,
        o
      ), f.state = t.memoizedState), typeof r.getDerivedStateFromProps == "function" || typeof f.getSnapshotBeforeUpdate == "function" || typeof f.UNSAFE_componentWillMount != "function" && typeof f.componentWillMount != "function" || (w = f.state, typeof f.componentWillMount == "function" && f.componentWillMount(), typeof f.UNSAFE_componentWillMount == "function" && f.UNSAFE_componentWillMount(), w !== f.state && gm.enqueueReplaceState(f, f.state, null), kl(t, o, f, c), Fl(), f.state = t.memoizedState), typeof f.componentDidMount == "function" && (t.flags |= 4194308), o = !0;
    } else if (e === null) {
      f = t.stateNode;
      var R = t.memoizedProps, F = Ci(r, R);
      f.props = F;
      var Z = f.context, le = r.contextType;
      w = co, typeof le == "object" && le !== null && (w = Zt(le));
      var he = r.getDerivedStateFromProps;
      le = typeof he == "function" || typeof f.getSnapshotBeforeUpdate == "function", R = t.pendingProps !== R, le || typeof f.UNSAFE_componentWillReceiveProps != "function" && typeof f.componentWillReceiveProps != "function" || (R || Z !== w) && oy(
        t,
        f,
        o,
        w
      ), Na = !1;
      var K = t.memoizedState;
      f.state = K, kl(t, o, f, c), Fl(), Z = t.memoizedState, R || K !== Z || Na ? (typeof he == "function" && (vm(
        t,
        r,
        he,
        o
      ), Z = t.memoizedState), (F = Na || iy(
        t,
        r,
        F,
        o,
        K,
        Z,
        w
      )) ? (le || typeof f.UNSAFE_componentWillMount != "function" && typeof f.componentWillMount != "function" || (typeof f.componentWillMount == "function" && f.componentWillMount(), typeof f.UNSAFE_componentWillMount == "function" && f.UNSAFE_componentWillMount()), typeof f.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof f.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = o, t.memoizedState = Z), f.props = o, f.state = Z, f.context = w, o = F) : (typeof f.componentDidMount == "function" && (t.flags |= 4194308), o = !1);
    } else {
      f = t.stateNode, Yd(e, t), w = t.memoizedProps, le = Ci(r, w), f.props = le, he = t.pendingProps, K = f.context, Z = r.contextType, F = co, typeof Z == "object" && Z !== null && (F = Zt(Z)), R = r.getDerivedStateFromProps, (Z = typeof R == "function" || typeof f.getSnapshotBeforeUpdate == "function") || typeof f.UNSAFE_componentWillReceiveProps != "function" && typeof f.componentWillReceiveProps != "function" || (w !== he || K !== F) && oy(
        t,
        f,
        o,
        F
      ), Na = !1, K = t.memoizedState, f.state = K, kl(t, o, f, c), Fl();
      var ie = t.memoizedState;
      w !== he || K !== ie || Na || e !== null && e.dependencies !== null && Rs(e.dependencies) ? (typeof R == "function" && (vm(
        t,
        r,
        R,
        o
      ), ie = t.memoizedState), (le = Na || iy(
        t,
        r,
        le,
        o,
        K,
        ie,
        F
      ) || e !== null && e.dependencies !== null && Rs(e.dependencies)) ? (Z || typeof f.UNSAFE_componentWillUpdate != "function" && typeof f.componentWillUpdate != "function" || (typeof f.componentWillUpdate == "function" && f.componentWillUpdate(o, ie, F), typeof f.UNSAFE_componentWillUpdate == "function" && f.UNSAFE_componentWillUpdate(
        o,
        ie,
        F
      )), typeof f.componentDidUpdate == "function" && (t.flags |= 4), typeof f.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof f.componentDidUpdate != "function" || w === e.memoizedProps && K === e.memoizedState || (t.flags |= 4), typeof f.getSnapshotBeforeUpdate != "function" || w === e.memoizedProps && K === e.memoizedState || (t.flags |= 1024), t.memoizedProps = o, t.memoizedState = ie), f.props = o, f.state = ie, f.context = F, o = le) : (typeof f.componentDidUpdate != "function" || w === e.memoizedProps && K === e.memoizedState || (t.flags |= 4), typeof f.getSnapshotBeforeUpdate != "function" || w === e.memoizedProps && K === e.memoizedState || (t.flags |= 1024), o = !1);
    }
    return f = o, So(e, t), o = (t.flags & 128) !== 0, f || o ? (f = t.stateNode, r = o && typeof r.getDerivedStateFromError != "function" ? null : f.render(), t.flags |= 1, e !== null && o ? (t.child = Ei(
      t,
      e.child,
      null,
      c
    ), t.child = Ei(
      t,
      null,
      r,
      c
    )) : Ut(e, t, r, c), t.memoizedState = f.state, e = t.child) : e = ta(
      e,
      t,
      c
    ), e;
  }
  function Sy(e, t, r, o) {
    return hi(), t.flags |= 256, Ut(e, t, r, o), t.child;
  }
  var Sm = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Em(e) {
    return { baseLanes: e, cachePool: cg() };
  }
  function xm(e, t, r) {
    return e = e !== null ? e.childLanes & ~r : 0, t && (e |= jn), e;
  }
  function Ey(e, t, r) {
    var o = t.pendingProps, c = !1, f = (t.flags & 128) !== 0, w;
    if ((w = f) || (w = e !== null && e.memoizedState === null ? !1 : (Jt.current & 2) !== 0), w && (c = !0, t.flags &= -129), w = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (ke) {
        if (c ? Ia(t) : za(), (e = ct) ? (e = q1(
          e,
          Gn
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Ca !== null ? { id: Tr, overflow: Rr } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, r = tg(e), r.return = t, t.child = r, $t = t, ct = null)) : e = null, e === null) throw Ra(t);
        return Eh(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return f = o.children, o = o.fallback, c ? (za(), c = t.mode, f = Gs(
        { mode: "hidden", children: f },
        c
      ), o = mi(
        o,
        c,
        r,
        null
      ), f.return = t, o.return = t, f.sibling = o, t.child = f, o = t.child, o.memoizedState = Em(r), o.childLanes = xm(
        e,
        w,
        r
      ), t.memoizedState = Sm, Bl(null, o)) : (Ia(t), Cm(t, f));
    }
    var R = e.memoizedState;
    if (R !== null) {
      var F = R.dehydrated;
      if (F !== null)
        return C5(
          e,
          t,
          f,
          w,
          o,
          F,
          R,
          r
        );
    }
    return c ? (za(), c = o.fallback, f = t.mode, R = e.child, F = R.sibling, o = Xr(R, {
      mode: "hidden",
      children: o.children
    }), o.subtreeFlags = R.subtreeFlags & 1206910976, F !== null ? c = Xr(F, c) : (c = mi(
      c,
      f,
      r,
      null
    ), c.flags |= 2), c.return = t, o.return = t, o.sibling = c, t.child = o, Bl(null, o), o = t.child, c = e.child.memoizedState, c === null ? c = Em(r) : (f = c.cachePool, f !== null ? (R = jt._currentValue, f = f.parent !== R ? { parent: R, pool: R } : f) : f = cg(), c = {
      baseLanes: c.baseLanes | r,
      cachePool: f
    }), o.memoizedState = c, o.childLanes = xm(
      e,
      w,
      r
    ), t.memoizedState = Sm, Bl(e.child, o)) : (Ia(t), r = e.child, e = r.sibling, r = Xr(r, {
      mode: "visible",
      children: o.children
    }), r.return = t, r.sibling = null, e !== null && (w = t.deletions, w === null ? (t.deletions = [e], t.flags |= 16) : w.push(e)), t.child = r, t.memoizedState = null, r);
  }
  function Cm(e, t) {
    return t = Gs(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function Gs(e, t) {
    return e = Sn(22, e, null, t), e.lanes = 0, e;
  }
  function Ys(e, t, r) {
    return Ei(t, e.child, null, r), e = Cm(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function C5(e, t, r, o, c, f, w, R) {
    if (r)
      return t.flags & 256 ? (Ia(t), t.flags &= -257, Ys(
        e,
        t,
        R
      )) : t.memoizedState !== null ? (za(), t.child = e.child, t.flags |= 128, null) : (za(), f = c.fallback, w = t.mode, c = Gs(
        { mode: "visible", children: c.children },
        w
      ), f = mi(
        f,
        w,
        R,
        null
      ), f.flags |= 2, c.return = t, f.return = t, c.sibling = f, t.child = c, Ei(t, e.child, null, R), c = t.child, c.memoizedState = Em(R), c.childLanes = xm(
        e,
        o,
        R
      ), t.memoizedState = Sm, Bl(null, c));
    if (Ia(t), Eh(f)) {
      if (o = f.nextSibling && f.nextSibling.dataset, o) var F = o.dgst;
      return o = F, o !== "" && (c = Error(l(419)), c.stack = "", c.digest = o, _l({ value: c, source: null, stack: null })), Ys(
        e,
        t,
        R
      );
    }
    if (kt || vi(e, t, R, !1), o = (R & e.childLanes) !== 0, kt || o) {
      if (Da.current !== null)
        return Ys(
          e,
          t,
          R
        );
      if (o = lt, o !== null && (c = Ve(
        o,
        R
      ), c !== 0 && c !== w.retryLane))
        throw w.retryLane = c, di(e, c), Tn(o, e, c), bm;
      return Sh(f) || fc(), Ys(
        e,
        t,
        R
      );
    }
    return Sh(f) ? (t.flags |= 192, t.child = e.child, null) : (e = w.treeContext, ct = Kn(f.nextSibling), $t = t, ke = !0, Ta = null, Gn = !1, e !== null && ag(t, e), t = Cm(
      t,
      c.children
    ), t.flags |= 134221824, t);
  }
  function xy(e, t, r) {
    e.lanes |= t;
    var o = e.alternate;
    o !== null && (o.lanes |= t), Ts(e.return, t, r);
  }
  function Cy(e) {
    for (var t = null; e !== null; ) {
      var r = e.alternate;
      r !== null && zs(r) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function Ks(e, t, r, o, c, f) {
    var w = e.memoizedState;
    w === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: o,
      tail: r,
      tailMode: c,
      treeForkCount: f
    } : (w.isBackwards = t, w.rendering = null, w.renderingStartTime = 0, w.last = o, w.tail = r, w.tailMode = c, w.treeForkCount = f);
  }
  function Tm(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var r = t.sibling;
      t.sibling = e.child, e.child = t, t = r;
    }
  }
  function Rm(e, t, r) {
    var o = t.pendingProps, c = o.revealOrder, f = o.tail;
    o = o.children;
    var w = Jt.current;
    if (t.flags & 128)
      return Pl(t, w), null;
    var R = (w & 2) !== 0;
    if (R ? (w = w & 1 | 2, t.flags |= 128) : w &= 1, Pl(t, w), c === "backwards" && e !== null ? (Tm(e), Ut(e, t, o, r), Tm(e)) : Ut(e, t, o, r), o = ke ? Ol : 0, !R && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && xy(e, r, t);
        else if (e.tag === 19)
          xy(e, r, t);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t)
            break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    switch (c) {
      case "backwards":
        r = Cy(t.child), r === null ? (c = t.child, t.child = null) : (c = r.sibling, r.sibling = null, Tm(t)), Ks(
          t,
          !0,
          c,
          null,
          f,
          o
        );
        break;
      case "unstable_legacy-backwards":
        for (r = null, c = t.child, t.child = null; c !== null; ) {
          if (e = c.alternate, e !== null && zs(e) === null) {
            t.child = c;
            break;
          }
          e = c.sibling, c.sibling = r, r = c, c = e;
        }
        Ks(
          t,
          !0,
          r,
          null,
          f,
          o
        );
        break;
      case "together":
        Ks(
          t,
          !1,
          null,
          null,
          void 0,
          o
        );
        break;
      case "independent":
        t.memoizedState = null;
        break;
      default:
        r = Cy(t.child), r === null ? (c = t.child, t.child = null) : (c = r.sibling, r.sibling = null), Ks(
          t,
          !1,
          c,
          r,
          f,
          o
        );
    }
    return t.child;
  }
  function Ty(e, t, r) {
    var o = t.pendingProps;
    return Ma(t, t.type, o.value), Ut(e, t, o.children, r), t.child;
  }
  function ta(e, t, r) {
    if (e !== null && (t.dependencies = e.dependencies), ka |= t.lanes, (r & t.childLanes) === 0)
      if (e !== null) {
        if (vi(
          e,
          t,
          r,
          !1
        ), (r & t.childLanes) === 0)
          return null;
      } else return null;
    if (e !== null && t.child !== e.child)
      throw Error(l(153));
    if (t.child !== null) {
      for (e = t.child, r = Xr(e, e.pendingProps), t.child = r, r.return = t; e.sibling !== null; )
        e = e.sibling, r = r.sibling = Xr(e, e.pendingProps), r.return = t;
      r.sibling = null;
    }
    return t.child;
  }
  function Mm(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && Rs(e)));
  }
  function T5(e, t, r) {
    switch (t.tag) {
      case 3:
        ge(t, t.stateNode.containerInfo), Ma(t, jt, e.memoizedState.cache), hi();
        break;
      case 27:
      case 5:
        Le(t);
        break;
      case 4:
        ge(t, t.stateNode.containerInfo);
        break;
      case 10:
        Ma(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, Wd(t), null;
        break;
      case 13:
        var o = t.memoizedState;
        if (o !== null) {
          if (o.dehydrated !== null)
            return Ia(t), t.flags |= 128, null;
          o = vi(
            e,
            t,
            r,
            !1
          );
          var c = t.child.childLanes;
          return o || (r & c) !== 0 ? Ey(e, t, r) : (Ia(t), e = ta(
            e,
            t,
            r
          ), e !== null ? e.sibling : null);
        }
        Ia(t);
        break;
      case 19:
        if (t.flags & 128)
          return Rm(
            e,
            t,
            r
          );
        if (c = (e.flags & 128) !== 0, o = (r & t.childLanes) !== 0, o || (vi(
          e,
          t,
          r,
          !1
        ), o = (r & t.childLanes) !== 0), c) {
          if (o)
            return Rm(
              e,
              t,
              r
            );
          t.flags |= 128;
        }
        if (c = t.memoizedState, c !== null && (c.rendering = null, c.tail = null, c.lastEffect = null), Pl(t, Jt.current), o) break;
        return null;
      case 22:
        return t.lanes = 0, vy(
          e,
          t,
          r,
          t.pendingProps
        );
      case 24:
        Ma(t, jt, e.memoizedState.cache);
    }
    return ta(e, t, r);
  }
  function Ry(e, t, r) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        kt = !0;
      else {
        if (!Mm(e, r) && (t.flags & 128) === 0)
          return kt = !1, T5(
            e,
            t,
            r
          );
        kt = (e.flags & 131072) !== 0;
      }
    else
      kt = !1, ke && (t.flags & 1048576) !== 0 && rg(t, Ol, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var o = t.pendingProps;
          if (e = wi(t.elementType), t.type = e, typeof e == "function")
            zd(e) ? (o = Ci(e, o), t.tag = 1, t = wy(
              null,
              t,
              e,
              o,
              r
            )) : (t.tag = 0, t = wm(
              null,
              t,
              e,
              o,
              r
            ));
          else {
            if (e != null) {
              var c = e.$$typeof;
              if (c === $) {
                t.tag = 11, t = my(
                  null,
                  t,
                  e,
                  o,
                  r
                );
                break e;
              } else if (c === U) {
                t.tag = 14, t = hy(
                  null,
                  t,
                  e,
                  o,
                  r
                );
                break e;
              } else if (c === re) {
                t.tag = 10, t.type = e, t = Ty(
                  null,
                  t,
                  r
                );
                break e;
              }
            }
            throw t = de(e) || e, Error(l(306, t, ""));
          }
        }
        return t;
      case 0:
        return wm(
          e,
          t,
          t.type,
          t.pendingProps,
          r
        );
      case 1:
        return o = t.type, c = Ci(
          o,
          t.pendingProps
        ), wy(
          e,
          t,
          o,
          c,
          r
        );
      case 3:
        e: {
          if (ge(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(l(387));
          o = t.pendingProps;
          var f = t.memoizedState;
          c = f.element, Yd(e, t), kl(t, o, null, r);
          var w = t.memoizedState;
          if (o = w.cache, Ma(t, jt, o), o !== f.cache && Hd(
            t,
            [jt],
            r,
            !0
          ), Fl(), o = w.element, f.isDehydrated)
            if (f = {
              element: o,
              isDehydrated: !1,
              cache: w.cache
            }, t.updateQueue.baseState = f, t.memoizedState = f, t.flags & 256) {
              t = Sy(
                e,
                t,
                o,
                r
              );
              break e;
            } else if (o !== c) {
              c = Bn(
                Error(l(424)),
                t
              ), _l(c), t = Sy(
                e,
                t,
                o,
                r
              );
              break e;
            } else {
              switch (e = t.stateNode.containerInfo, e.nodeType) {
                case 9:
                  e = e.body;
                  break;
                default:
                  e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
              }
              for (ct = Kn(e.firstChild), $t = t, ke = !0, Ta = null, Gn = !0, r = vg(
                t,
                null,
                o,
                r
              ), t.child = r; r; )
                r.flags = r.flags & -3 | 134221824, r = r.sibling;
            }
          else {
            if (hi(), o === c) {
              t = ta(
                e,
                t,
                r
              );
              break e;
            }
            Ut(e, t, o, r);
          }
          t = t.child;
        }
        return t;
      case 26:
        return So(e, t), e === null ? (r = Z1(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = r : ke || (t.stateNode = O1(
          t.type,
          t.pendingProps,
          Qe.current,
          t
        )) : t.memoizedState = Z1(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return Le(t), e === null && ke && (o = t.stateNode = Y1(
          t.type,
          t.pendingProps,
          Qe.current
        ), $t = t, Gn = !0, c = ct, Ua(t.type) ? (xh = c, ct = Kn(o.firstChild)) : ct = c), Ut(
          e,
          t,
          t.pendingProps.children,
          r
        ), So(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && ke && ((c = o = ct) && (o = bE(
          o,
          t.type,
          t.pendingProps,
          Gn
        ), o !== null ? (t.stateNode = o, $t = t, ct = Kn(o.firstChild), Gn = !1, c = !0) : c = !1), c || Ra(t)), Le(t), c = t.type, f = t.pendingProps, w = e !== null ? e.memoizedProps : null, o = f.children, hh(c, f) ? o = null : w !== null && hh(c, w) && (t.flags |= 32), t.memoizedState !== null && (c = tm(
          e,
          t,
          h5,
          null,
          null,
          r
        ), Po._currentValue = c), So(e, t), Ut(e, t, o, r), t.child;
      case 6:
        return e === null && ke && ((e = r = ct) && (r = wE(
          r,
          t.pendingProps,
          Gn
        ), r !== null ? (t.stateNode = r, $t = t, ct = null, e = !0) : e = !1), e || Ra(t)), null;
      case 13:
        return Ey(e, t, r);
      case 4:
        return ge(
          t,
          t.stateNode.containerInfo
        ), o = t.pendingProps, e === null ? t.child = Ei(
          t,
          null,
          o,
          r
        ) : Ut(e, t, o, r), t.child;
      case 11:
        return my(
          e,
          t,
          t.type,
          t.pendingProps,
          r
        );
      case 7:
        return o = t.pendingProps, So(e, t), Ut(e, t, o, r), t.child;
      case 8:
        return Ut(
          e,
          t,
          t.pendingProps.children,
          r
        ), t.child;
      case 12:
        return Ut(
          e,
          t,
          t.pendingProps.children,
          r
        ), t.child;
      case 10:
        return Ty(e, t, r);
      case 9:
        return c = t.type._context, o = t.pendingProps.children, gi(t), c = Zt(c), o = o(c), t.flags |= 1, Ut(e, t, o, r), t.child;
      case 14:
        return hy(
          e,
          t,
          t.type,
          t.pendingProps,
          r
        );
      case 15:
        return py(
          e,
          t,
          t.type,
          t.pendingProps,
          r
        );
      case 19:
        return Rm(e, t, r);
      case 31:
        return x5(e, t, r);
      case 22:
        return vy(
          e,
          t,
          r,
          t.pendingProps
        );
      case 24:
        return gi(t), o = Zt(jt), e === null ? (c = qd(), c === null && (c = lt, f = Ud(), c.pooledCache = f, f.refCount++, f !== null && (c.pooledCacheLanes |= r), c = f), t.memoizedState = { parent: o, cache: c }, Gd(t), Ma(t, jt, c)) : ((e.lanes & r) !== 0 && (Yd(e, t), kl(t, null, null, r), Fl()), c = e.memoizedState, f = t.memoizedState, c.parent !== o ? (c = { parent: o, cache: o }, t.memoizedState = c, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = c), Ma(t, jt, o)) : (o = f.cache, Ma(t, jt, o), o !== c.cache && Hd(
          t,
          [jt],
          r,
          !0
        ))), Ut(
          e,
          t,
          t.pendingProps.children,
          r
        ), t.child;
      case 30:
        return t.stateNode === null && (t.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), o = t.pendingProps, o.name != null && o.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : ke && xs(t), e !== null && e.memoizedProps.name !== o.name ? t.flags |= 4194816 : So(e, t), Ut(e, t, o.children, r), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(l(156, t.tag));
  }
  function na(e) {
    e.flags |= 4;
  }
  function Am(e, t, r, o, c) {
    var f;
    if ((f = (e.mode & 32) !== 0) && (f = r === null ? tb(t, o) : tb(t, o) && (o.src !== r.src || o.srcSet !== r.srcSet)), f) {
      if (e.flags |= 16777216, (c & 335544128) === c)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (l1()) e.flags |= 8192;
        else
          throw Si = Os, $d;
    } else e.flags &= -16777217;
  }
  function My(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !nb(t))
      if (l1()) e.flags |= 8192;
      else
        throw Si = Os, $d;
  }
  function Xs(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? Ji() : 536870912, e.lanes |= t, Ro |= t);
  }
  function ql(e, t) {
    if (!ke)
      switch (e.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var r = e.tail, o = null; r !== null; )
            r.alternate !== null && (o = r), r = r.sibling;
          o === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : o.sibling = null;
          break;
        default:
          for (t = e.tail, r = null; t !== null; )
            t.alternate !== null && (r = t), t = t.sibling;
          r === null ? e.tail = null : r.sibling = null;
      }
  }
  function ft(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, r = 0, o = 0;
    if (t)
      for (var c = e.child; c !== null; )
        r |= c.lanes | c.childLanes, o |= c.subtreeFlags & 1206910976, o |= c.flags & 1206910976, c.return = e, c = c.sibling;
    else
      for (c = e.child; c !== null; )
        r |= c.lanes | c.childLanes, o |= c.subtreeFlags, o |= c.flags, c.return = e, c = c.sibling;
    return e.subtreeFlags |= o, e.childLanes = r, t;
  }
  function R5(e, t, r) {
    var o = t.pendingProps;
    switch (Fd(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return ft(t), null;
      case 1:
        return ft(t), null;
      case 3:
        return r = t.stateNode, o = null, e !== null && (o = e.memoizedState.cache), t.memoizedState.cache !== o && (t.flags |= 2048), Wr(jt), Oe(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (ho(t) ? na(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Pd())), ft(t), null;
      case 26:
        var c = t.type, f = t.memoizedState;
        return e === null ? (na(t), f !== null ? (ft(t), My(t, f)) : (ft(t), Am(
          t,
          c,
          null,
          o,
          r
        ))) : f ? f !== e.memoizedState ? (na(t), ft(t), My(t, f)) : (ft(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== o && na(t), ft(t), Am(
          t,
          c,
          e,
          o,
          r
        )), null;
      case 27:
        if (Ae(t), r = Qe.current, c = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== o && na(t);
        else {
          if (!o) {
            if (t.stateNode === null)
              throw Error(l(166));
            return ft(t), t.subtreeFlags &= -33554433, null;
          }
          e = Pe.current, ho(t) ? ig(t) : (e = Y1(c, o, r), t.stateNode = e, na(t));
        }
        return ft(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (Ae(t), c = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== o && na(t);
        else {
          if (!o) {
            if (t.stateNode === null)
              throw Error(l(166));
            return ft(t), t.subtreeFlags &= -33554433, null;
          }
          if (f = Pe.current, ho(t))
            ig(t);
          else {
            var w = tu(
              Qe.current
            );
            switch (f) {
              case 1:
                f = w.createElementNS(
                  "http://www.w3.org/2000/svg",
                  c
                );
                break;
              case 2:
                f = w.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  c
                );
                break;
              default:
                switch (c) {
                  case "svg":
                    f = w.createElementNS(
                      "http://www.w3.org/2000/svg",
                      c
                    );
                    break;
                  case "math":
                    f = w.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      c
                    );
                    break;
                  case "script":
                    f = w.createElement("div"), f.innerHTML = "<script><\/script>", f = f.removeChild(
                      f.firstChild
                    );
                    break;
                  case "select":
                    f = typeof o.is == "string" ? w.createElement("select", {
                      is: o.is
                    }) : w.createElement("select"), o.multiple ? f.multiple = !0 : o.size && (f.size = o.size);
                    break;
                  default:
                    f = typeof o.is == "string" ? w.createElement(c, { is: o.is }) : w.createElement(c);
                }
            }
            f[yt] = t, f[Qt] = o;
            e: for (w = t.child; w !== null; ) {
              if (w.tag === 5 || w.tag === 6)
                f.appendChild(w.stateNode);
              else if (w.tag !== 4 && w.tag !== 27 && w.child !== null) {
                w.child.return = w, w = w.child;
                continue;
              }
              if (w === t) break e;
              for (; w.sibling === null; ) {
                if (w.return === null || w.return === t)
                  break e;
                w = w.return;
              }
              w.sibling.return = w.return, w = w.sibling;
            }
            t.stateNode = f;
            e: switch (tn(f, c, o), c) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                o = !!o.autoFocus;
                break e;
              case "img":
                o = !0;
                break e;
              default:
                o = !1;
            }
            o && na(t);
          }
        }
        return ft(t), t.subtreeFlags &= -33554433, Am(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          r
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== o && na(t);
        else {
          if (typeof o != "string" && t.stateNode === null)
            throw Error(l(166));
          if (e = Qe.current, ho(t)) {
            if (e = t.stateNode, r = t.memoizedProps, o = null, c = $t, c !== null)
              switch (c.tag) {
                case 27:
                case 5:
                  o = c.memoizedProps;
              }
            e[yt] = t, e = !!(e.nodeValue === r || o !== null && o.suppressHydrationWarning === !0 || R1(e.nodeValue, r)), e || Ra(t, !0);
          } else
            e = tu(e).createTextNode(
              o
            ), e[yt] = t, t.stateNode = e;
        }
        return ft(t), null;
      case 31:
        if (r = t.memoizedState, e === null || e.memoizedState !== null) {
          if (o = ho(t), r !== null) {
            if (e === null) {
              if (!o) throw Error(l(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(l(557));
              e[yt] = t;
            } else
              hi(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            ft(t), e = !1;
          } else
            r = Pd(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = r), e = !0;
          if (!e)
            return t.flags & 256 ? (In(t), t) : (In(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(l(558));
        }
        return ft(t), null;
      case 13:
        if (o = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (c = ho(t), o !== null && o.dehydrated !== null) {
            if (e === null) {
              if (!c) throw Error(l(318));
              if (c = t.memoizedState, c = c !== null ? c.dehydrated : null, !c) throw Error(l(317));
              c[yt] = t;
            } else
              hi(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            ft(t), c = !1;
          } else
            c = Pd(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = c), c = !0;
          if (!c)
            return t.flags & 256 ? (In(t), t) : (In(t), null);
        }
        return In(t), (t.flags & 128) !== 0 ? (t.lanes = r, t) : (r = o !== null, e = e !== null && e.memoizedState !== null, r && (o = t.child, c = null, o.alternate !== null && o.alternate.memoizedState !== null && o.alternate.memoizedState.cachePool !== null && (c = o.alternate.memoizedState.cachePool.pool), f = null, o.memoizedState !== null && o.memoizedState.cachePool !== null && (f = o.memoizedState.cachePool.pool), f !== c && (o.flags |= 2048)), r !== e && r && (t.child.flags |= 8192), Xs(t, t.updateQueue), ft(t), null);
      case 4:
        return Oe(), e === null && sh(t.stateNode.containerInfo), t.flags |= 67108864, ft(t), null;
      case 10:
        return Wr(t.type), ft(t), null;
      case 19:
        if (Jd(t), o = t.memoizedState, o === null) return ft(t), null;
        if (c = (t.flags & 128) !== 0, f = o.rendering, f === null)
          if (c) ql(o, !1);
          else {
            if (Rt !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (f = zs(e), f !== null) {
                  for (t.flags |= 128, ql(o, !1), e = f.updateQueue, t.updateQueue = e, Xs(t, e), t.subtreeFlags = 0, e = r, r = t.child; r !== null; )
                    eg(r, e), r = r.sibling;
                  return Pl(
                    t,
                    Jt.current & 1 | 2
                  ), ke && Qr(t, o.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            o.tail !== null && wt() > lc && (t.flags |= 128, c = !0, ql(o, !1), t.lanes = 4194304);
          }
        else {
          if (!c)
            if (e = zs(f), e !== null) {
              if (t.flags |= 128, c = !0, e = e.updateQueue, t.updateQueue = e, Xs(t, e), ql(o, !0), o.tail === null && o.tailMode !== "collapsed" && o.tailMode !== "visible" && !f.alternate && !ke)
                return ft(t), null;
            } else
              2 * wt() - o.renderingStartTime > lc && r !== 536870912 && (t.flags |= 128, c = !0, ql(o, !1), t.lanes = 4194304);
          o.isBackwards ? (f.sibling = t.child, t.child = f) : (e = o.last, e !== null ? e.sibling = f : t.child = f, o.last = f);
        }
        if (o.tail !== null) {
          e = o.tail;
          e: {
            for (r = e; r !== null; ) {
              if (r.alternate !== null) {
                r = !1;
                break e;
              }
              r = r.sibling;
            }
            r = !0;
          }
          return o.rendering = e, o.tail = e.sibling, o.renderingStartTime = wt(), e.sibling = null, f = Jt.current, f = c ? f & 1 | 2 : f & 1, o.tailMode === "visible" || o.tailMode === "collapsed" || !r || ke ? Pl(t, f) : (r = f, Re(Wt, t), Re(Jt, r), sn === null && (sn = t)), ke && Qr(t, o.treeForkCount), e;
        }
        return ft(t), null;
      case 22:
      case 23:
        return In(t), Zd(), o = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== o && (t.flags |= 8192) : o && (t.flags |= 8192), o ? (r & 536870912) !== 0 && (t.flags & 128) === 0 && (ft(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : ft(t), r = t.updateQueue, r !== null && Xs(t, r.retryQueue), r = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (r = e.memoizedState.cachePool.pool), o = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (o = t.memoizedState.cachePool.pool), o !== r && (t.flags |= 2048), e !== null && Ce(bi), null;
      case 24:
        return r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), Wr(jt), ft(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, ft(t), null;
    }
    throw Error(l(156, t.tag));
  }
  function M5(e, t) {
    switch (Fd(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Wr(jt), Oe(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return Ae(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (In(t), t.alternate === null)
            throw Error(l(340));
          hi();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (In(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(l(340));
          hi();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Jd(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return Oe(), null;
      case 10:
        return Wr(t.type), null;
      case 22:
      case 23:
        return In(t), Zd(), e !== null && Ce(bi), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return Wr(jt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Ay(e, t) {
    switch (Fd(t), t.tag) {
      case 3:
        Wr(jt), Oe();
        break;
      case 26:
      case 27:
      case 5:
        Ae(t);
        break;
      case 4:
        Oe();
        break;
      case 31:
        t.memoizedState !== null && In(t);
        break;
      case 13:
        In(t);
        break;
      case 19:
        Jd(t);
        break;
      case 10:
        Wr(t.type);
        break;
      case 22:
      case 23:
        In(t), Zd(), e !== null && Ce(bi);
        break;
      case 24:
        Wr(jt);
    }
  }
  function $l(e, t) {
    try {
      var r = t.updateQueue, o = r !== null ? r.lastEffect : null;
      if (o !== null) {
        var c = o.next;
        r = c;
        do {
          if ((r.tag & e) === e) {
            o = void 0;
            var f = r.create, w = r.inst;
            o = f(), w.destroy = o;
          }
          r = r.next;
        } while (r !== c);
      }
    } catch (R) {
      et(t, t.return, R);
    }
  }
  function La(e, t, r) {
    try {
      var o = t.updateQueue, c = o !== null ? o.lastEffect : null;
      if (c !== null) {
        var f = c.next;
        o = f;
        do {
          if ((o.tag & e) === e) {
            var w = o.inst, R = w.destroy;
            if (R !== void 0) {
              w.destroy = void 0, c = t;
              var F = r, Z = R;
              try {
                Z();
              } catch (le) {
                et(
                  c,
                  F,
                  le
                );
              }
            }
          }
          o = o.next;
        } while (o !== f);
      }
    } catch (le) {
      et(t, t.return, le);
    }
  }
  function Ny(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var r = e.stateNode;
      try {
        yg(t, r);
      } catch (o) {
        et(e, e.return, o);
      }
    }
  }
  function Oy(e, t, r) {
    r.props = Ci(
      e.type,
      e.memoizedProps
    ), r.state = e.memoizedState;
    try {
      r.componentWillUnmount();
    } catch (o) {
      et(e, t, o);
    }
  }
  function Mr(e, t) {
    try {
      var r = e.ref;
      if (r !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var o = e.stateNode;
            break;
          case 30:
            var c = e.stateNode, f = Yr(e.memoizedProps, c);
            (c.ref === null || c.ref.name !== f) && (c.ref = F1(f)), o = c.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var w = new kn(e);
              v(
                e.child,
                !1,
                gE,
                w,
                void 0,
                void 0
              ), e.stateNode = w;
            }
            o = e.stateNode;
            break;
          default:
            o = e.stateNode;
        }
        typeof r == "function" ? e.refCleanup = r(o) : r.current = o;
      }
    } catch (R) {
      et(e, t, R);
    }
  }
  function en(e, t) {
    var r = e.ref, o = e.refCleanup;
    if (r !== null)
      if (typeof o == "function")
        try {
          o();
        } catch (c) {
          et(e, t, c);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof r == "function")
        try {
          r(null);
        } catch (c) {
          et(e, t, c);
        }
      else r.current = null;
  }
  function Qs(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var r = 0; r < t.length; r++)
        B1(
          e.stateNode,
          t[r]
        );
  }
  function _y(e) {
    for (var t = e.return; t !== null && (Om(t) && B1(e.stateNode, t.stateNode), !Nm(t)); )
      t = t.return;
  }
  function Gl(e) {
    for (var t = e.return; t !== null && (Om(t) && yE(e.stateNode, t.stateNode), !Nm(t)); )
      t = t.return;
  }
  function Nm(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function Om(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function _m(e) {
    var t = e.type, r = e.memoizedProps, o = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          r.autoFocus && o.focus();
          break e;
        case "img":
          r.src ? o.src = r.src : r.srcSet && (o.srcset = r.srcSet);
      }
    } catch (c) {
      et(e, e.return, c);
    }
  }
  function Dm(e, t, r) {
    try {
      var o = e.stateNode;
      J5(o, e.type, r, t), o[Qt] = t;
    } catch (c) {
      et(e, e.return, c);
    }
  }
  function Dy(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Ua(e.type) || e.tag === 4;
  }
  function Im(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Dy(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && Ua(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function zm(e, t, r, o) {
    var c = e.tag;
    if (c === 5 || c === 6)
      c = e.stateNode, t ? (r.nodeType === 9 ? r.body : r.nodeName === "HTML" ? r.ownerDocument.body : r).insertBefore(c, t) : (t = r.nodeType === 9 ? r.body : r.nodeName === "HTML" ? r.ownerDocument.body : r, t.appendChild(c), r = r._reactRootContainer, r != null || t.onclick !== null || (t.onclick = Cr)), Qs(e, o), Ye = !0;
    else if (c !== 4 && (c === 27 && (Qs(e, o), o = null, Ua(e.type) && (r = e.stateNode, t = null)), e = e.child, e !== null))
      for (zm(
        e,
        t,
        r,
        o
      ), e = e.sibling; e !== null; )
        zm(
          e,
          t,
          r,
          o
        ), e = e.sibling;
  }
  function Zs(e, t, r, o) {
    var c = e.tag;
    if (c === 5 || c === 6)
      c = e.stateNode, t ? r.insertBefore(c, t) : r.appendChild(c), Qs(e, o), Ye = !0;
    else if (c !== 4 && (c === 27 && (Qs(e, o), o = null, Ua(e.type) && (r = e.stateNode)), e = e.child, e !== null))
      for (Zs(
        e,
        t,
        r,
        o
      ), e = e.sibling; e !== null; )
        Zs(
          e,
          t,
          r,
          o
        ), e = e.sibling;
  }
  function Iy(e) {
    var t = e.stateNode, r = e.memoizedProps;
    try {
      for (var o = e.type, c = t.attributes; c.length; )
        t.removeAttributeNode(c[0]);
      tn(t, o, r), t[yt] = e, t[Qt] = r;
    } catch (f) {
      et(e, e.return, f);
    }
  }
  var Ws = !1, zn = null;
  function zy(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (Ws = !0);
  }
  var Ar = null;
  function Ly() {
    var e = Ar;
    return Ar = null, e;
  }
  var En = 0;
  function Eo(e, t, r, o, c) {
    return En = 0, jy(
      e.child,
      t,
      r,
      o,
      c
    );
  }
  function jy(e, t, r, o, c) {
    for (var f = !1; e !== null; ) {
      if (e.tag === 5) {
        var w = e.stateNode;
        if (o !== null) {
          var R = gh(w);
          o.push(R), R.view && (f = !0);
        } else
          f || gh(w).view && (f = !0);
        Ws = !0, L1(
          w,
          En === 0 ? t : t + "_" + En,
          r
        ), En++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && c || jy(
        e.child,
        t,
        r,
        o,
        c
      ) && (f = !0));
      e = e.sibling;
    }
    return f;
  }
  function Nr(e, t) {
    for (; e !== null; )
      e.tag === 5 ? j1(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || Nr(
        e.child,
        t
      )), e = e.sibling;
  }
  function Js(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (Js(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(l(544));
          var r = t.name;
          t = Kr(t.default, t.share), t !== "none" && (Eo(
            e,
            r,
            t,
            null,
            !1
          ) || Nr(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function Lm(e, t) {
    if (e.tag === 30) {
      var r = e.stateNode, o = e.memoizedProps, c = Yr(o, r), f = Kr(
        o.default,
        r.paired ? o.share : o.enter
      );
      f !== "none" ? Eo(e, c, f, null, !1) ? (Js(e), r.paired || t || Oo(e, o.onEnter)) : Nr(e.child, !1) : Js(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Lm(e, t), e = e.sibling;
    else Js(e);
  }
  function jm(e) {
    if (zn !== null && zn.size !== 0) {
      var t = zn;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var r = e.memoizedProps, o = r.name;
              if (o != null && o !== "auto") {
                var c = t.get(o);
                if (c !== void 0) {
                  var f = Kr(
                    r.default,
                    r.share
                  );
                  if (f !== "none" && (Eo(
                    e,
                    o,
                    f,
                    null,
                    !1
                  ) ? (f = e.stateNode, c.paired = f, f.paired = c, Oo(e, r.onShare)) : Nr(e.child, !1)), t.delete(o), t.size === 0) break;
                }
              }
            }
            jm(e);
          }
          e = e.sibling;
        }
    }
  }
  function Fm(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, r = Yr(t, e.stateNode), o = zn !== null ? zn.get(r) : void 0, c = Kr(
        t.default,
        o !== void 0 ? t.share : t.exit
      );
      c !== "none" && (Eo(e, r, c, null, !1) ? o !== void 0 ? (c = e.stateNode, o.paired = c, c.paired = o, zn.delete(r), Oo(e, t.onShare)) : Oo(e, t.onExit) : Nr(e.child, !1)), zn !== null && jm(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Fm(e), e = e.sibling;
    else
      zn !== null && jm(e);
  }
  function Fy(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, r = Yr(t, e.stateNode);
        t = Kr(t.default, t.update), e.flags &= -5, t !== "none" && Eo(
          e,
          r,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && Fy(e);
      e = e.sibling;
    }
  }
  function km(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, Nr(e.child, !1));
          }
          km(e);
        }
        e = e.sibling;
      }
  }
  function ec(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, Nr(e.child, !1), km(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        ec(e), e = e.sibling;
    else km(e);
  }
  function ky(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? Nr(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && ky(e), e = e.sibling;
  }
  function Pm(e, t, r, o, c, f, w) {
    for (var R = !1; t !== null; ) {
      if (t.tag === 5) {
        var F = t.stateNode;
        if (f !== null && En < f.length) {
          var Z = f[En], le = gh(F);
          (Z.view || le.view) && (R = !0);
          var he;
          if (he = (e.flags & 4) === 0)
            if (le.clip) he = !0;
            else {
              he = Z.rect;
              var K = le.rect;
              he = he.y !== K.y || he.x !== K.x || he.height !== K.height || he.width !== K.width;
            }
          he && (e.flags |= 4), le.abs ? le = !Z.abs : (Z = Z.rect, le = le.rect, le = Z.height !== le.height || Z.width !== le.width), le && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && L1(
          F,
          En === 0 ? r : r + "_" + En,
          c
        ), R && (e.flags & 4) !== 0 || (Ar === null && (Ar = []), Ar.push(
          F,
          En === 0 ? o : o + "_" + En,
          t.memoizedProps
        )), En++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && w ? e.flags |= t.flags & 32 : Pm(
        e,
        t.child,
        r,
        o,
        c,
        f,
        w
      ) && (R = !0));
      t = t.sibling;
    }
    return R;
  }
  function Py(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var r = e.memoizedProps, o = e.stateNode, c = Yr(r, o), f = Kr(r.default, r.update), w;
        w = e.memoizedState, e.memoizedState = null, o = e;
        var R = e.child;
        En = 0, c = Pm(
          o,
          R,
          c,
          c,
          f,
          w,
          !1
        ), (e.flags & 4) !== 0 && c && Oo(e, r.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && Py(e);
      e = e.sibling;
    }
  }
  var Gt = !1, We = !1, Or = !1, Vm = !1, Vy = typeof WeakSet == "function" ? WeakSet : Set, Yt = null, _r = !1, Yl = !1, tc = !1, Hm = !1;
  function A5(e, t, r) {
    if (e = e.containerInfo, dh = Vo, e = qv(e), Md(e)) {
      if ("selectionStart" in e)
        var o = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          o = (o = e.ownerDocument) && o.defaultView || window;
          var c = o.getSelection && o.getSelection();
          if (c && c.rangeCount !== 0) {
            o = c.anchorNode;
            var f = c.anchorOffset, w = c.focusNode;
            c = c.focusOffset;
            try {
              o.nodeType, w.nodeType;
            } catch {
              o = null;
              break e;
            }
            var R = 0, F = -1, Z = -1, le = 0, he = 0, K = e, ie = null;
            t: for (; ; ) {
              for (var be; K !== o || f !== 0 && K.nodeType !== 3 || (F = R + f), K !== w || c !== 0 && K.nodeType !== 3 || (Z = R + c), K.nodeType === 3 && (R += K.nodeValue.length), (be = K.firstChild) !== null; )
                ie = K, K = be;
              for (; ; ) {
                if (K === e) break t;
                if (ie === o && ++le === f && (F = R), ie === w && ++he === c && (Z = R), (be = K.nextSibling) !== null) break;
                K = ie, ie = K.parentNode;
              }
              K = be;
            }
            o = F === -1 || Z === -1 ? null : { start: F, end: Z };
          } else o = null;
        }
      o = o || { start: 0, end: 0 };
    } else o = null;
    for (mh = { focusedElem: e, selectionRange: o }, Vo = !1, r = (r & 335544064) === r, Yt = t, t = r ? 9270 : 1024; Yt !== null; ) {
      if (e = Yt, r && (o = e.deletions, o !== null))
        for (f = 0; f < o.length; f++)
          r && Fm(o[f]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        r && zy(e), nc(r);
      else {
        if (e.tag === 22) {
          if (o = e.alternate, e.memoizedState !== null) {
            o !== null && o.memoizedState === null && r && Fm(o), nc(r);
            continue;
          } else if (o !== null && o.memoizedState !== null) {
            r && zy(e), nc(r);
            continue;
          }
        }
        o = e.child, (e.subtreeFlags & t) !== 0 && o !== null ? (o.return = e, Yt = o) : (r && Fy(e), nc(r));
      }
    }
    zn = null;
  }
  function nc(e) {
    for (; Yt !== null; ) {
      var t = Yt, r = e, o = t.alternate, c = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((c & 1024) !== 0 && o !== null) {
            r = void 0, c = o.memoizedProps, o = o.memoizedState;
            var f = t.stateNode;
            try {
              var w = Ci(
                t.type,
                c
              );
              r = f.getSnapshotBeforeUpdate(
                w,
                o
              ), f.__reactInternalSnapshotBeforeUpdate = r;
            } catch (R) {
              et(t, t.return, R);
            }
          }
          break;
        case 3:
          if ((c & 1024) !== 0) {
            if (o = t.stateNode.containerInfo, r = o.nodeType, r === 9)
              wh(o);
            else if (r === 1)
              switch (o.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  wh(o);
                  break;
                default:
                  o.textContent = "";
              }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        case 30:
          r && o !== null && (r = Yr(
            o.memoizedProps,
            o.stateNode
          ), c = t.memoizedProps, c = Kr(c.default, c.update), c !== "none" && Eo(
            o,
            r,
            c,
            o.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((c & 1024) !== 0) throw Error(l(163));
      }
      if (o = t.sibling, o !== null) {
        o.return = t.return, Yt = o;
        break;
      }
      Yt = t.return;
    }
  }
  function Hy(e, t, r) {
    var o = r.flags;
    switch (r.tag) {
      case 0:
      case 11:
      case 15:
        Dr(e, r), o & 4 && $l(5, r);
        break;
      case 1:
        if (Dr(e, r), o & 4)
          if (e = r.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (w) {
              et(r, r.return, w);
            }
          else {
            var c = Ci(
              r.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              e.componentDidUpdate(
                c,
                t,
                e.__reactInternalSnapshotBeforeUpdate
              );
            } catch (w) {
              et(
                r,
                r.return,
                w
              );
            }
          }
        o & 64 && Ny(r), o & 512 && Mr(r, r.return);
        break;
      case 3:
        if (Dr(e, r), o & 64 && (e = r.updateQueue, e !== null)) {
          if (t = null, r.child !== null)
            switch (r.child.tag) {
              case 27:
              case 5:
                t = r.child.stateNode;
                break;
              case 1:
                t = r.child.stateNode;
            }
          try {
            yg(e, t);
          } catch (w) {
            et(r, r.return, w);
          }
        }
        break;
      case 27:
        t === null && o & 4 && Iy(r);
      case 26:
      case 5:
        Dr(e, r), t === null && o & 4 && _m(r), o & 512 && Mr(r, r.return);
        break;
      case 12:
        Dr(e, r);
        break;
      case 31:
        Dr(e, r), o & 4 && $y(e, r);
        break;
      case 13:
        Dr(e, r), o & 4 && Gy(e, r), o & 64 && (e = r.memoizedState, e !== null && (e = e.dehydrated, e !== null && (r = V5.bind(
          null,
          r
        ), SE(e, r))));
        break;
      case 22:
        if (o = r.memoizedState !== null || Gt, !o) {
          var f = t !== null && t.memoizedState !== null || We;
          t = Gt, c = We, Gt = o, (We = f) && !c ? (o = 2, (r.subtreeFlags & 8772) !== 0 && (o |= 1), fr(
            e,
            r,
            o
          )) : Dr(e, r), Gt = t, We = c;
        }
        break;
      case 30:
        Dr(e, r), o & 512 && Mr(r, r.return);
        break;
      case 7:
        o & 512 && Mr(r, r.return);
      default:
        Dr(e, r);
    }
  }
  function Um(e, t) {
    for (e = e.child; e !== null; )
      Uy(e, t), e = e.sibling;
  }
  function Uy(e, t) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var r = e.stateNode;
          if (t) {
            var o = r.style;
            typeof o.setProperty == "function" ? o.setProperty("display", "none", "important") : o.display = "none";
          } else {
            var c = e.stateNode, f = e.memoizedProps.style, w = f != null && f.hasOwnProperty("display") ? f.display : null;
            c.style.display = w == null || typeof w == "boolean" ? "" : ("" + w).trim();
          }
        } catch (F) {
          et(e, e.return, F);
        }
        Bm(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, Ye = !0;
        } catch (F) {
          et(e, e.return, F);
        }
        break;
      case 18:
        try {
          var R = e.stateNode;
          t ? z1(R, !0) : z1(e.stateNode, !1);
        } catch (F) {
          et(e, e.return, F);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && Um(e, t);
        break;
      default:
        Um(e, t);
    }
  }
  function Bm(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var r = e, o = t;
          switch (r.tag) {
            case 4:
              Uy(r, o);
              break e;
            case 22:
              r.memoizedState === null && Bm(r, o);
              break e;
            default:
              Bm(r, o);
          }
        }
        e = e.sibling;
      }
  }
  function By(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, By(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && si(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var bt = null, xn = !1;
  function sr(e, t, r) {
    for (r = r.child; r !== null; )
      qy(e, t, r), r = r.sibling;
  }
  function qy(e, t, r) {
    if (Nt && typeof Nt.onCommitFiberUnmount == "function")
      try {
        Nt.onCommitFiberUnmount(It, r);
      } catch {
      }
    switch (r.tag) {
      case 26:
        We || en(r, t), sr(
          e,
          t,
          r
        ), r.memoizedState ? r.memoizedState.count-- : r.stateNode && !We && (r = r.stateNode, r.parentNode.removeChild(r));
        break;
      case 27:
        We || en(r, t), Gl(r);
        var o = bt, c = xn;
        Ua(r.type) && (bt = r.stateNode, xn = !1), sr(
          e,
          t,
          r
        ), K1(
          r.stateNode,
          r.type,
          r.memoizedProps
        ), bt = o, xn = c;
        break;
      case 5:
        We || en(r, t), Gl(r);
      case 6:
        if (r.tag === 6 && Gl(r), o = bt, c = xn, bt = null, sr(
          e,
          t,
          r
        ), bt = o, xn = c, bt !== null)
          if (xn)
            try {
              (bt.nodeType === 9 ? bt.body : bt.nodeName === "HTML" ? bt.ownerDocument.body : bt).removeChild(r.stateNode), Ye = !0;
            } catch (f) {
              et(
                r,
                t,
                f
              );
            }
          else
            try {
              bt.removeChild(r.stateNode), Ye = !0;
            } catch (f) {
              et(
                r,
                t,
                f
              );
            }
        break;
      case 18:
        bt !== null && (xn ? (e = bt, I1(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          r.stateNode
        ), Ho(e)) : I1(bt, r.stateNode));
        break;
      case 4:
        o = bt, c = xn, bt = r.stateNode.containerInfo, xn = !0, sr(
          e,
          t,
          r
        ), bt = o, xn = c;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        La(2, r, t), We || La(4, r, t), sr(
          e,
          t,
          r
        );
        break;
      case 1:
        We || (en(r, t), o = r.stateNode, typeof o.componentWillUnmount == "function" && Oy(
          r,
          t,
          o
        )), sr(
          e,
          t,
          r
        );
        break;
      case 21:
        sr(
          e,
          t,
          r
        );
        break;
      case 22:
        We = (o = We) || r.memoizedState !== null, sr(
          e,
          t,
          r
        ), We = o;
        break;
      case 30:
        en(r, t), sr(
          e,
          t,
          r
        );
        break;
      case 7:
        We || en(r, t), sr(
          e,
          t,
          r
        );
        break;
      default:
        sr(
          e,
          t,
          r
        );
    }
  }
  function $y(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        Ho(e);
      } catch (r) {
        et(t, t.return, r);
      }
    }
  }
  function Gy(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        Ho(e);
      } catch (r) {
        et(t, t.return, r);
      }
  }
  function N5(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new Vy()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new Vy()), t;
      default:
        throw Error(l(435, e.tag));
    }
  }
  function rc(e, t) {
    var r = N5(e);
    t.forEach(function(o) {
      if (!r.has(o)) {
        r.add(o);
        var c = H5.bind(null, e, o);
        o.then(c, c);
      }
    });
  }
  function pn(e, t, r) {
    var o = t.deletions;
    if (o !== null)
      for (var c = 0; c < o.length; c++) {
        var f = o[c], w = e, R = t, F = R;
        e: for (; F !== null; ) {
          switch (F.tag) {
            case 27:
              if (Ua(F.type)) {
                bt = F.stateNode, xn = !1;
                break e;
              }
              break;
            case 5:
              bt = F.stateNode, xn = !1;
              break e;
            case 3:
            case 4:
              bt = F.stateNode.containerInfo, xn = !0;
              break e;
          }
          F = F.return;
        }
        if (bt === null) throw Error(l(160));
        qy(w, R, f), bt = null, xn = !1, w = f.alternate, w !== null && (w.return = null), f.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        Yy(t, e, r), t = t.sibling;
  }
  var cr = null;
  function Yy(e, t, r) {
    var o = e.alternate, c = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (c & 4 && (o = e.updateQueue, o = o !== null ? o.events : null, o !== null))
          for (var f = 0; f < o.length; f++) {
            var w = o[f];
            w.ref.impl = w.nextImpl;
          }
        pn(t, e, r), vn(e), c & 4 && (La(3, e, e.return), $l(3, e), La(5, e, e.return));
        break;
      case 1:
        pn(t, e, r), vn(e), c & 512 && (We || o === null || en(o, o.return)), c & 64 && Gt && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (r = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = r === null ? t : r.concat(t))));
        break;
      case 26:
        if (f = cr, pn(t, e, r), vn(e), c & 512 && (We || o === null || en(o, o.return)), c & 4)
          if (c = o !== null ? o.memoizedState : null, r = e.memoizedState, o === null)
            if (r === null)
              if (e.stateNode === null)
                if (Gt)
                  e.stateNode = O1(
                    e.type,
                    e.memoizedProps,
                    t.containerInfo,
                    e
                  );
                else {
                  e: {
                    t = e.type, r = e.memoizedProps, c = f.ownerDocument || f;
                    t: switch (t) {
                      case "title":
                        o = c.getElementsByTagName("title")[0], (!o || o[to] || o[yt] || o.namespaceURI === "http://www.w3.org/2000/svg" || o.hasAttribute("itemprop")) && (o = c.createElement(t), c.head.insertBefore(
                          o,
                          c.querySelector("head > title")
                        )), tn(o, t, r), o[yt] = e, Lt(o), t = o;
                        break e;
                      case "link":
                        if (f = eb(
                          "link",
                          "href",
                          c
                        ).get(t + (r.href || ""))) {
                          for (w = 0; w < f.length; w++)
                            if (o = f[w], o.getAttribute("href") === (r.href == null || r.href === "" ? null : r.href) && o.getAttribute("rel") === (r.rel == null ? null : r.rel) && o.getAttribute("title") === (r.title == null ? null : r.title) && o.getAttribute("crossorigin") === (r.crossOrigin == null ? null : r.crossOrigin)) {
                              f.splice(w, 1);
                              break t;
                            }
                        }
                        o = c.createElement(t), tn(o, t, r), c.head.appendChild(o);
                        break;
                      case "meta":
                        if (f = eb(
                          "meta",
                          "content",
                          c
                        ).get(t + (r.content || ""))) {
                          for (w = 0; w < f.length; w++)
                            if (o = f[w], o.getAttribute("content") === (r.content == null ? null : "" + r.content) && o.getAttribute("name") === (r.name == null ? null : r.name) && o.getAttribute("property") === (r.property == null ? null : r.property) && o.getAttribute("http-equiv") === (r.httpEquiv == null ? null : r.httpEquiv) && o.getAttribute("charset") === (r.charSet == null ? null : r.charSet)) {
                              f.splice(w, 1);
                              break t;
                            }
                        }
                        o = c.createElement(t), tn(o, t, r), c.head.appendChild(o);
                        break;
                      default:
                        throw Error(l(468, t));
                    }
                    o[yt] = e, Lt(o), t = o;
                  }
                  e.stateNode = t;
                }
              else
                Gt || Mh(f, e.type, e.stateNode);
            else
              e.stateNode = J1(
                f,
                r,
                e.memoizedProps
              );
          else
            c !== r ? (c === null ? (t = o.stateNode, t === null || We || t.parentNode.removeChild(t)) : c.count--, r === null ? Gt || Mh(f, e.type, e.stateNode) : J1(f, r, e.memoizedProps)) : r === null && e.stateNode !== null && Dm(
              e,
              e.memoizedProps,
              o.memoizedProps
            );
        break;
      case 27:
        pn(t, e, r), vn(e), c & 512 && (We || o === null || en(o, o.return)), o !== null && c & 4 && Dm(
          e,
          e.memoizedProps,
          o.memoizedProps
        );
        break;
      case 5:
        if (f = Or, Or = !1, pn(t, e, r), Or = f, vn(e), c & 512 && (We || o === null || en(o, o.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            ro(t, ""), Ye = !0;
          } catch (le) {
            et(e, e.return, le);
          }
        }
        c & 4 && e.stateNode != null && (t = e.memoizedProps, Dm(
          e,
          t,
          o !== null ? o.memoizedProps : t
        )), c & 1024 && (Vm = !0);
        break;
      case 6:
        if (pn(t, e, r), vn(e), c & 4) {
          if (e.stateNode === null)
            throw Error(l(162));
          t = e.memoizedProps, r = e.stateNode;
          try {
            r.nodeValue = t, Ye = !0;
          } catch (le) {
            et(e, e.return, le);
          }
        }
        break;
      case 3:
        if (Ye = !1, yc = null, f = cr, cr = nu(t.containerInfo), pn(t, e, r), cr = f, vn(e), c & 4 && o !== null && o.memoizedState.isDehydrated)
          try {
            Ho(t.containerInfo);
          } catch (le) {
            et(e, e.return, le);
          }
        Vm && (Vm = !1, Ky(e)), Ye = !1;
        break;
      case 4:
        c = Or, Or = Gt, o = hv(), f = cr, cr = nu(
          e.stateNode.containerInfo
        ), pn(t, e, r), vn(e), cr = f, Ye && Yl && (tc = !0), Ye = o, Or = c;
        break;
      case 12:
        pn(t, e, r), vn(e);
        break;
      case 31:
        pn(t, e, r), vn(e), c & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, rc(e, t)));
        break;
      case 13:
        pn(t, e, r), vn(e), e.child.flags & 8192 && e.memoizedState !== null != (o !== null && o.memoizedState !== null) && (oc = wt()), c & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, rc(e, t)));
        break;
      case 22:
        f = e.memoizedState !== null, w = o !== null && o.memoizedState !== null;
        var R = Gt, F = We, Z = Or;
        Gt = R || f, Or = Z || f, We = F || w, pn(t, e, r), We = F, Or = Z, Gt = R, vn(e), c & 8192 && (t = e.stateNode, t._visibility = f ? t._visibility & -2 : t._visibility | 1, !f || o === null || w || Gt || We || (t = w || We, r = Gt, o = We, Gt = f || Gt, We = t, ja(e, 2), Gt = r, We = o), !f && Or || Um(e, f)), c & 4 && (t = e.updateQueue, t !== null && (r = t.retryQueue, r !== null && (t.retryQueue = null, rc(e, r))));
        break;
      case 19:
        pn(t, e, r), vn(e), c & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, rc(e, t)));
        break;
      case 30:
        c & 512 && (We || o === null || en(o, o.return)), c = hv(), f = Yl, w = (r & 335544064) === r, R = e.memoizedProps, Yl = w && Kr(
          R.default,
          R.update
        ) !== "none", pn(t, e, r), vn(e), w && o !== null && Ye && (e.flags |= 4), Yl = f, Ye = c;
        break;
      case 21:
        break;
      case 7:
        c & 512 && (We || o === null || en(o, o.return)), o && o.stateNode !== null && (o.stateNode._fragmentFiber = e);
      default:
        pn(t, e, r), vn(e);
    }
  }
  function vn(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var r, o = e.return; o !== null; ) {
          if (Dy(o)) {
            r = o;
            break;
          }
          o = o.return;
        }
        o = null;
        for (var c = e.return; c !== null; ) {
          if (Om(c)) {
            var f = c.stateNode;
            o === null ? o = [f] : o.push(f);
          }
          if (Nm(c)) break;
          c = c.return;
        }
        var w = o;
        if (r == null) throw Error(l(160));
        switch (r.tag) {
          case 27:
            var R = r.stateNode, F = Im(e);
            Zs(
              e,
              F,
              R,
              w
            );
            break;
          case 5:
            var Z = r.stateNode;
            r.flags & 32 && (ro(Z, ""), r.flags &= -33);
            var le = Im(e);
            Zs(
              e,
              le,
              Z,
              w
            );
            break;
          case 3:
          case 4:
            var he = r.stateNode.containerInfo, K = Im(e);
            zm(
              e,
              K,
              he,
              w
            );
            break;
          default:
            throw Error(l(161));
        }
      } catch (ie) {
        et(e, e.return, ie);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Ky(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        Ky(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, Vo = !0, t.reset(), Vo = !1), e = e.sibling;
      }
  }
  function xo(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        Xy(t, e), t = t.sibling;
    else Py(t);
  }
  function Xy(e, t) {
    var r = e.alternate;
    if (r === null) Lm(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (Hm = _r = !1, Ly(), xo(t, e), !_r && !tc) {
            if (e = Ar, e !== null)
              for (var o = 0; o < e.length; o += 3) {
                r = e[o];
                var c = e[o + 1];
                j1(r, e[o + 2]), r = r.ownerDocument.documentElement, r !== null && r.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + c + ")"
                  }
                );
              }
            e = t.containerInfo, e = e.nodeType === 9 ? e.documentElement : e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "" && (e.style.viewTransitionName = "none", e.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), e.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), Hm = !0;
          }
          Ar = null;
          break;
        case 5:
          xo(t, e);
          break;
        case 4:
          o = _r, _r = !1, xo(t, e), _r && (tc = !0), _r = o;
          break;
        case 22:
          e.memoizedState === null && (r.memoizedState !== null ? Lm(e, !1) : xo(t, e));
          break;
        case 30:
          o = _r, c = Ly(), _r = !1, xo(t, e), _r && (e.flags |= 4);
          var f = e.memoizedProps, w = e.stateNode;
          t = Yr(f, w), w = Yr(r.memoizedProps, w);
          var R = Kr(f.default, f.update);
          R === "none" ? t = !1 : (f = r.memoizedState, r.memoizedState = null, r = e.child, En = 0, t = Pm(
            e,
            r,
            t,
            w,
            R,
            f,
            !0
          ), En !== (f === null ? 0 : f.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (Oo(
            e,
            e.memoizedProps.onUpdate
          ), Ar = c) : c !== null && (c.push.apply(c, Ar), Ar = c), _r = (e.flags & 32) !== 0 ? !0 : o;
          break;
        default:
          xo(t, e);
      }
  }
  function Dr(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        Hy(e, t.alternate, t), t = t.sibling;
  }
  function ja(e, t) {
    for (e = e.child; e !== null; ) {
      var r = e, o = t;
      switch (r.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          La(4, r, r.return), ja(
            r,
            o
          );
          break;
        case 1:
          en(r, r.return);
          var c = r.stateNode;
          typeof c.componentWillUnmount == "function" && Oy(
            r,
            r.return,
            c
          ), ja(
            r,
            o
          );
          break;
        case 27:
          (o & 2) !== 0 && K1(
            r.stateNode,
            r.type,
            r.memoizedProps
          );
        case 5:
          en(r, r.return), r.tag !== 5 && r.tag !== 27 || Gl(r), ja(
            r,
            o
          );
          break;
        case 6:
          Gl(r);
          break;
        case 26:
          en(r, r.return), c = r.stateNode, r.memoizedState !== null || c === null || We || c.parentNode.removeChild(c), ja(
            r,
            o
          );
          break;
        case 22:
          r.memoizedState === null && ja(
            r,
            o
          );
          break;
        case 30:
          en(r, r.return), ja(
            r,
            o
          );
          break;
        case 7:
          en(r, r.return);
        default:
          ja(
            r,
            o
          );
      }
      e = e.sibling;
    }
  }
  function fr(e, t, r) {
    for (r = (t.subtreeFlags & 8772) !== 0 ? r : r & -2, t = t.child; t !== null; ) {
      var o = t.alternate, c = e, f = t, w = f.flags, R = (r & 1) !== 0;
      switch (f.tag) {
        case 0:
        case 11:
        case 15:
          fr(
            c,
            f,
            r
          ), $l(4, f);
          break;
        case 1:
          if (fr(
            c,
            f,
            r
          ), o = f, c = o.stateNode, typeof c.componentDidMount == "function")
            try {
              c.componentDidMount();
            } catch (le) {
              et(o, o.return, le);
            }
          if (o = f, c = o.updateQueue, c !== null) {
            var F = o.stateNode;
            try {
              var Z = c.shared.hiddenCallbacks;
              if (Z !== null)
                for (c.shared.hiddenCallbacks = null, c = 0; c < Z.length; c++)
                  gg(Z[c], F);
            } catch (le) {
              et(o, o.return, le);
            }
          }
          R && w & 64 && Ny(f), Mr(f, f.return);
          break;
        case 27:
          (r & 2) !== 0 && Iy(f);
        case 5:
          f.tag !== 5 && f.tag !== 27 || _y(f), fr(
            c,
            f,
            r
          ), R && o === null && w & 4 && _m(f), Mr(f, f.return);
          break;
        case 6:
          _y(f);
          break;
        case 26:
          F = f.stateNode, f.memoizedState !== null || F === null || Gt || Mh(
            nu(F.ownerDocument),
            f.type,
            F
          ), fr(
            c,
            f,
            r
          ), R && o === null && w & 4 && _m(f), Mr(f, f.return);
          break;
        case 12:
          fr(
            c,
            f,
            r
          );
          break;
        case 31:
          fr(
            c,
            f,
            r
          ), R && w & 4 && $y(c, f);
          break;
        case 13:
          fr(
            c,
            f,
            r
          ), R && w & 4 && Gy(c, f);
          break;
        case 22:
          f.memoizedState === null && fr(
            c,
            f,
            r
          ), Mr(f, f.return);
          break;
        case 30:
          fr(
            c,
            f,
            r
          ), Mr(f, f.return);
          break;
        case 7:
          Mr(f, f.return);
        default:
          fr(
            c,
            f,
            r
          );
      }
      t = t.sibling;
    }
  }
  function qm(e, t) {
    var r = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (r = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== r && (e != null && e.refCount++, r != null && Dl(r));
  }
  function $m(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Dl(e));
  }
  function Yn(e, t, r, o) {
    var c = (r & 335544064) === r;
    if (t.subtreeFlags & (c ? 10262 : 10256))
      for (t = t.child; t !== null; )
        Qy(
          e,
          t,
          r,
          o
        ), t = t.sibling;
    else c && ky(t);
  }
  function Qy(e, t, r, o) {
    var c = (r & 335544064) === r;
    c && t.alternate === null && t.return !== null && t.return.alternate !== null && ec(t);
    var f = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Yn(
          e,
          t,
          r,
          o
        ), f & 2048 && $l(9, t);
        break;
      case 1:
        Yn(
          e,
          t,
          r,
          o
        );
        break;
      case 3:
        Yn(
          e,
          t,
          r,
          o
        ), c && Hm && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), f & 2048 && (f = null, t.alternate !== null && (f = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== f && (t.refCount++, f != null && Dl(f)));
        break;
      case 12:
        if (f & 2048) {
          Yn(
            e,
            t,
            r,
            o
          ), f = t.stateNode;
          try {
            var w = t.memoizedProps, R = w.id, F = w.onPostCommit;
            typeof F == "function" && F(
              R,
              t.alternate === null ? "mount" : "update",
              f.passiveEffectDuration,
              -0
            );
          } catch (Z) {
            et(t, t.return, Z);
          }
        } else
          Yn(
            e,
            t,
            r,
            o
          );
        break;
      case 31:
        Yn(
          e,
          t,
          r,
          o
        );
        break;
      case 13:
        Yn(
          e,
          t,
          r,
          o
        );
        break;
      case 23:
        break;
      case 22:
        w = t.stateNode, R = t.alternate, t.memoizedState !== null ? (c && R !== null && R.memoizedState === null && ec(R), w._visibility & 2 ? Yn(
          e,
          t,
          r,
          o
        ) : Kl(
          e,
          t
        )) : (c && R !== null && R.memoizedState !== null && ec(t), w._visibility & 2 ? Yn(
          e,
          t,
          r,
          o
        ) : (w._visibility |= 2, Co(
          e,
          t,
          r,
          o,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), f & 2048 && qm(R, t);
        break;
      case 24:
        Yn(
          e,
          t,
          r,
          o
        ), f & 2048 && $m(t.alternate, t);
        break;
      case 30:
        c && (f = t.alternate, f !== null && (Nr(f.child, !0), Nr(t.child, !0))), Yn(
          e,
          t,
          r,
          o
        );
        break;
      default:
        Yn(
          e,
          t,
          r,
          o
        );
    }
  }
  function Co(e, t, r, o, c) {
    for (c = c && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var f = e, w = t, R = r, F = o, Z = w.flags;
      switch (w.tag) {
        case 0:
        case 11:
        case 15:
          Co(
            f,
            w,
            R,
            F,
            c
          ), $l(8, w);
          break;
        case 23:
          break;
        case 22:
          var le = w.stateNode;
          w.memoizedState !== null ? le._visibility & 2 ? Co(
            f,
            w,
            R,
            F,
            c
          ) : Kl(
            f,
            w
          ) : (le._visibility |= 2, Co(
            f,
            w,
            R,
            F,
            c
          )), c && Z & 2048 && qm(
            w.alternate,
            w
          );
          break;
        case 24:
          Co(
            f,
            w,
            R,
            F,
            c
          ), c && Z & 2048 && $m(w.alternate, w);
          break;
        default:
          Co(
            f,
            w,
            R,
            F,
            c
          );
      }
      t = t.sibling;
    }
  }
  function Kl(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var r = e, o = t, c = o.flags;
        switch (o.tag) {
          case 22:
            Kl(r, o), c & 2048 && qm(
              o.alternate,
              o
            );
            break;
          case 24:
            Kl(r, o), c & 2048 && $m(o.alternate, o);
            break;
          default:
            Kl(r, o);
        }
        t = t.sibling;
      }
  }
  var Ti = 8192;
  function Ri(e, t, r) {
    if (e.subtreeFlags & Ti)
      for (e = e.child; e !== null; )
        Zy(
          e,
          t,
          r
        ), e = e.sibling;
  }
  function Zy(e, t, r) {
    switch (e.tag) {
      case 26:
        Ri(
          e,
          t,
          r
        ), e.flags & Ti && (e.memoizedState !== null ? LE(
          r,
          cr,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && ab(r, e)));
        break;
      case 5:
        Ri(
          e,
          t,
          r
        ), e.flags & Ti && (e = e.stateNode, (t & 335544128) === t && ab(r, e));
        break;
      case 3:
      case 4:
        var o = cr;
        cr = nu(e.stateNode.containerInfo), Ri(
          e,
          t,
          r
        ), cr = o;
        break;
      case 22:
        e.memoizedState === null && (o = e.alternate, o !== null && o.memoizedState !== null ? (o = Ti, Ti = 16777216, Ri(
          e,
          t,
          r
        ), Ti = o) : Ri(
          e,
          t,
          r
        ));
        break;
      case 30:
        if ((e.flags & Ti) !== 0 && (o = e.memoizedProps.name, o != null && o !== "auto")) {
          var c = e.stateNode;
          c.paired = null, zn === null && (zn = /* @__PURE__ */ new Map()), zn.set(o, c);
        }
        Ri(
          e,
          t,
          r
        );
        break;
      default:
        Ri(
          e,
          t,
          r
        );
    }
  }
  function Wy(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function Xl(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var r = 0; r < t.length; r++) {
          var o = t[r];
          Yt = o, e1(
            o,
            e
          );
        }
      Wy(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        Jy(e), e = e.sibling;
  }
  function Jy(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Xl(e), e.flags & 2048 && La(9, e, e.return);
        break;
      case 3:
        Xl(e);
        break;
      case 12:
        Xl(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, ac(e)) : Xl(e);
        break;
      default:
        Xl(e);
    }
  }
  function ac(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var r = 0; r < t.length; r++) {
          var o = t[r];
          Yt = o, e1(
            o,
            e
          );
        }
      Wy(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          La(8, t, t.return), ac(t);
          break;
        case 22:
          r = t.stateNode, r._visibility & 2 && (r._visibility &= -3, ac(t));
          break;
        default:
          ac(t);
      }
      e = e.sibling;
    }
  }
  function e1(e, t) {
    for (; Yt !== null; ) {
      var r = Yt;
      switch (r.tag) {
        case 0:
        case 11:
        case 15:
          La(8, r, t);
          break;
        case 23:
        case 22:
          if (r.memoizedState !== null && r.memoizedState.cachePool !== null) {
            var o = r.memoizedState.cachePool.pool;
            o != null && o.refCount++;
          }
          break;
        case 24:
          Dl(r.memoizedState.cache);
      }
      if (o = r.child, o !== null) o.return = r, Yt = o;
      else
        e: for (r = e; Yt !== null; ) {
          o = Yt;
          var c = o.sibling, f = o.return;
          if (By(o), o === r) {
            Yt = null;
            break e;
          }
          if (c !== null) {
            c.return = f, Yt = c;
            break e;
          }
          Yt = f;
        }
    }
  }
  var O5 = {
    getCacheForType: function(e) {
      var t = Zt(jt), r = t.data.get(e);
      return r === void 0 && (r = e(), t.data.set(e, r)), r;
    },
    cacheSignal: function() {
      return Zt(jt).controller.signal;
    }
  }, _5 = typeof WeakMap == "function" ? WeakMap : Map, Xe = 0, lt = null, He = null, Be = 0, Je = 0, Ln = null, Fa = !1, To = !1, Gm = !1, ra = 0, Rt = 0, ka = 0, Mi = 0, ic = 0, jn = 0, Ro = 0, Ql = null, Cn = null, Ym = !1, oc = 0, t1 = 0, lc = 1 / 0, uc = null, Pa = null, Et = 0, dr = null, Ai = null, Ir = 0, Km = 0, Xm = null, n1 = null, Mo = null, Ao = null, No = null, Zl = 0, sc = null;
  function Fn() {
    return (Xe & 2) !== 0 && Be !== 0 ? Be & -Be : ae.T !== null ? ih() : or();
  }
  function r1() {
    if (jn === 0)
      if ((Be & 536870912) === 0 || ke) {
        var e = On;
        On <<= 1, (On & 3932160) === 0 && (On = 262144), jn = e;
      } else jn = 536870912;
    return e = Wt.current, e !== null && (e.flags |= 32), jn;
  }
  function Oo(e, t) {
    if (t != null) {
      var r = e.stateNode, o = r.ref;
      o === null && (o = r.ref = F1(
        Yr(e.memoizedProps, r)
      )), Ao === null && (Ao = []), Ao.push(t.bind(null, o));
    }
  }
  function Tn(e, t, r) {
    (e === lt && (Je === 2 || Je === 9) || e.cancelPendingCommit !== null) && (_o(e, 0), Va(
      e,
      Be,
      jn,
      !1
    )), wr(e, r), ((Xe & 2) === 0 || e !== lt) && (e === lt && ((Xe & 2) === 0 && (Mi |= r), Rt === 4 && Va(
      e,
      Be,
      jn,
      !1
    )), zr(e));
  }
  function a1(e, t, r) {
    if ((Xe & 6) !== 0) throw Error(l(327));
    var o = !r && (t & 127) === 0 && (t & e.expiredLanes) === 0 || br(e, t), c = o ? z5(e, t) : Zm(e, t, !0), f = o;
    do {
      if (c === 0) {
        To && !o && Va(e, t, 0, !1);
        break;
      } else {
        if (r = e.current.alternate, f && !D5(r)) {
          c = Zm(e, t, !1), f = !1;
          continue;
        }
        if (c === 2) {
          if (f = t, e.errorRecoveryDisabledLanes & f)
            var w = 0;
          else
            w = e.pendingLanes & -536870913, w = w !== 0 ? w : w & 536870912 ? 536870912 : 0;
          if (w !== 0) {
            t = w;
            e: {
              var R = e;
              c = Ql;
              var F = R.current.memoizedState.isDehydrated;
              if (F && (_o(R, w).flags |= 256), w = Zm(
                R,
                w,
                !1
              ), w !== 2 && w !== 6) {
                if (Gm && !F) {
                  R.errorRecoveryDisabledLanes |= f, Mi |= f, c = 4;
                  break e;
                }
                f = Cn, Cn = c, f !== null && (Cn === null ? Cn = f : Cn.push.apply(
                  Cn,
                  f
                ));
              }
              c = w;
            }
            if (f = !1, c !== 2) continue;
          }
        }
        if (c === 1) {
          _o(e, 0), Va(e, t, 0, !0);
          break;
        }
        e: {
          switch (o = e, f = c, f) {
            case 0:
            case 1:
              throw Error(l(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              Va(
                o,
                t,
                jn,
                !Fa
              );
              break e;
            case 2:
              Cn = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(l(329));
          }
          if ((t & 62914560) === t && (c = oc + 300 - wt(), 10 < c)) {
            if (Va(
              o,
              t,
              jn,
              !Fa
            ), Hr(o, 0, !0) !== 0) break e;
            Ir = t, o.timeoutHandle = vh(
              i1.bind(
                null,
                o,
                r,
                Cn,
                uc,
                Ym,
                t,
                jn,
                Mi,
                Ro,
                Fa,
                f,
                "Throttled",
                -0,
                0
              ),
              c
            );
            break e;
          }
          i1(
            o,
            r,
            Cn,
            uc,
            Ym,
            t,
            jn,
            Mi,
            Ro,
            Fa,
            f,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    zr(e);
  }
  function i1(e, t, r, o, c, f, w, R, F, Z, le, he, K, ie) {
    e.timeoutHandle = -1;
    var be = t.subtreeFlags, Ee = (f & 335544064) === f;
    if (he = null, (Ee || be & 8192 || (be & 16785408) === 16785408) && (he = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Cr
    }, zn = null, Zy(
      t,
      f,
      he
    ), Ee && (be = he, Ee = e.containerInfo, Ee = (Ee.nodeType === 9 ? Ee : Ee.ownerDocument).__reactViewTransition, Ee != null && (be.count++, be.waitingForViewTransition = !0, be = iu.bind(be), Ee.finished.then(be, be))), be = (f & 62914560) === f ? oc - wt() : (f & 4194048) === f ? t1 - wt() : 0, be = jE(
      he,
      be
    ), be !== null)) {
      Ir = f, e.cancelPendingCommit = be(
        m1.bind(
          null,
          e,
          t,
          f,
          r,
          o,
          c,
          w,
          R,
          F,
          Z,
          le,
          he,
          null,
          K,
          ie
        )
      ), Va(e, f, w, !Z);
      return;
    }
    m1(
      e,
      t,
      f,
      r,
      o,
      c,
      w,
      R,
      F,
      Z,
      le,
      he
    );
  }
  function D5(e) {
    for (var t = e; ; ) {
      var r = t.tag;
      if ((r === 0 || r === 11 || r === 15) && t.flags & 16384 && (r = t.updateQueue, r !== null && (r = r.stores, r !== null)))
        for (var o = 0; o < r.length; o++) {
          var c = r[o], f = c.getSnapshot;
          c = c.value;
          try {
            if (!Dn(f(), c)) return !1;
          } catch {
            return !1;
          }
        }
      if (r = t.child, t.subtreeFlags & 16384 && r !== null)
        r.return = t, t = r;
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function Va(e, t, r, o) {
    t = Vn(e, t), t &= ~ic, t &= ~Mi, e.suspendedLanes |= t, e.pingedLanes &= ~t, o && (e.warmLanes |= t), o = e.expirationTimes;
    for (var c = t; 0 < c; ) {
      var f = 31 - zt(c), w = 1 << f;
      o[f] = -1, c &= ~w;
    }
    r !== 0 && ga(e, r, t);
  }
  function cc() {
    return (Xe & 6) === 0 ? (Wl(0), !1) : !0;
  }
  function Qm() {
    if (He !== null) {
      if (Je === 0)
        var e = He.return;
      else
        e = He, Zr = pi = null, am(e), go = null, Ll = 0, e = He;
      for (; e !== null; )
        Ay(e.alternate, e), e = e.return;
      He = null;
    }
  }
  function _o(e, t) {
    var r = e.timeoutHandle;
    return r !== -1 && (e.timeoutHandle = -1, nE(r)), r = e.cancelPendingCommit, r !== null && (e.cancelPendingCommit = null, r()), Ir = 0, Qm(), lt = e, He = r = Xr(e.current, null), Be = t, Je = 0, Ln = null, Fa = !1, To = br(e, t), Gm = !1, Ro = jn = ic = Mi = ka = Rt = 0, Cn = Ql = null, Ym = !1, ra = Vn(e, t), ys(), r;
  }
  function o1(e, t) {
    Ie = null, ae.H = Bs, t === vo || t === Ns ? (t = mg(), Je = 3) : t === $d ? (t = mg(), Je = 4) : Je = t === bm ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Ln = t, He === null && (Rt = 1, qs(
      e,
      Bn(t, e.current)
    ));
  }
  function l1() {
    var e = Wt.current;
    return e === null ? !0 : (Be & 4194048) === Be ? sn === null : (Be & 62914560) === Be || (Be & 536870912) !== 0 ? e === sn : !1;
  }
  function u1() {
    var e = ae.H;
    return ae.H = Bs, e === null ? Bs : e;
  }
  function s1() {
    var e = ae.A;
    return ae.A = O5, e;
  }
  function fc() {
    Rt = 4, Fa || (Be & 4194048) !== Be && Wt.current !== null || (To = !0), (ka & 134217727) === 0 && (Mi & 134217727) === 0 || lt === null || Va(
      lt,
      Be,
      jn,
      !1
    );
  }
  function Zm(e, t, r) {
    var o = Xe;
    Xe |= 2;
    var c = u1(), f = s1();
    (lt !== e || Be !== t) && (uc = null, _o(e, t)), t = !1;
    var w = Rt;
    e: do
      try {
        if (Je !== 0 && He !== null) {
          var R = He, F = Ln;
          switch (Je) {
            case 8:
              Qm(), w = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              Wt.current === null && (t = !0);
              var Z = Je;
              if (Je = 0, Ln = null, Do(e, R, F, Z), r && To) {
                w = 0;
                break e;
              }
              break;
            default:
              Z = Je, Je = 0, Ln = null, Do(e, R, F, Z);
          }
        }
        I5(), w = Rt;
        break;
      } catch (le) {
        o1(e, le);
      }
    while (!0);
    return t && e.shellSuspendCounter++, Zr = pi = null, Xe = o, ae.H = c, ae.A = f, He === null && (lt = null, Be = 0, ys()), w;
  }
  function I5() {
    for (; He !== null; ) c1(He);
  }
  function z5(e, t) {
    var r = Xe;
    Xe |= 2;
    var o = u1(), c = s1();
    lt !== e || Be !== t ? (uc = null, lc = wt() + 500, _o(e, t)) : To = br(
      e,
      t
    );
    e: do
      try {
        if (Je !== 0 && He !== null) {
          t = He;
          var f = Ln;
          t: switch (Je) {
            case 1:
              Je = 0, Ln = null, Do(e, t, f, 1);
              break;
            case 2:
            case 9:
              if (fg(f)) {
                Je = 0, Ln = null, f1(t);
                break;
              }
              t = function() {
                Je !== 2 && Je !== 9 || lt !== e || (Je = 7), zr(e);
              }, f.then(t, t);
              break e;
            case 3:
              Je = 7;
              break e;
            case 4:
              Je = 5;
              break e;
            case 7:
              fg(f) ? (Je = 0, Ln = null, f1(t)) : (Je = 0, Ln = null, Do(e, t, f, 7));
              break;
            case 5:
              var w = null;
              switch (He.tag) {
                case 26:
                  w = He.memoizedState;
                case 5:
                case 27:
                  var R = He;
                  if (w ? nb(w) : R.stateNode.complete) {
                    Je = 0, Ln = null;
                    var F = R.sibling;
                    if (F !== null) He = F;
                    else {
                      var Z = R.return;
                      Z !== null ? (He = Z, dc(Z)) : He = null;
                    }
                    break t;
                  }
              }
              Je = 0, Ln = null, Do(e, t, f, 5);
              break;
            case 6:
              Je = 0, Ln = null, Do(e, t, f, 6);
              break;
            case 8:
              Qm(), Rt = 6;
              break e;
            default:
              throw Error(l(462));
          }
        }
        L5();
        break;
      } catch (le) {
        o1(e, le);
      }
    while (!0);
    return Zr = pi = null, ae.H = o, ae.A = c, Xe = r, He !== null ? 0 : (lt = null, Be = 0, ys(), Rt);
  }
  function L5() {
    for (; He !== null && !ln(); )
      c1(He);
  }
  function c1(e) {
    var t = Ry(e.alternate, e, ra);
    e.memoizedProps = e.pendingProps, t === null ? dc(e) : He = t;
  }
  function f1(e) {
    var t = e, r = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = by(
          r,
          t,
          t.pendingProps,
          t.type,
          void 0,
          Be
        );
        break;
      case 11:
        t = by(
          r,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          Be
        );
        break;
      case 5:
        am(t);
        var o = t;
        o === $t && (ke ? (Cs(o), o.tag === 5 && o.stateNode != null && (ct = o.stateNode)) : (Cs(o), ke = !0));
      default:
        Ay(r, t), t = He = eg(t, ra), t = Ry(r, t, ra);
    }
    e.memoizedProps = e.pendingProps, t === null ? dc(e) : He = t;
  }
  function Do(e, t, r, o) {
    Zr = pi = null, am(t), go = null, Ll = 0;
    var c = t.return;
    try {
      if (E5(
        e,
        c,
        t,
        r,
        Be
      )) {
        Rt = 1, qs(
          e,
          Bn(r, e.current)
        ), He = null;
        return;
      }
    } catch (f) {
      if (c !== null) throw He = c, f;
      Rt = 1, qs(
        e,
        Bn(r, e.current)
      ), He = null;
      return;
    }
    t.flags & 32768 ? (ke || o === 1 ? e = !0 : To || (Be & 536870912) !== 0 ? e = !1 : (Fa = e = !0, (o === 2 || o === 9 || o === 3 || o === 6) && (o = Wt.current, o !== null && o.tag === 13 && (o.flags |= 16384))), d1(t, e)) : dc(t);
  }
  function dc(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        d1(
          t,
          Fa
        );
        return;
      }
      e = t.return;
      var r = R5(
        t.alternate,
        t,
        ra
      );
      if (r !== null) {
        He = r;
        return;
      }
      if (t = t.sibling, t !== null) {
        He = t;
        return;
      }
      He = t = e;
    } while (t !== null);
    Rt === 0 && (Rt = 5);
  }
  function d1(e, t) {
    do {
      var r = M5(e.alternate, e);
      if (r !== null) {
        r.flags &= 32767, He = r;
        return;
      }
      if (r = e.return, r !== null && (r.flags |= 32768, r.subtreeFlags = 0, r.deletions = null), !t && (e = e.sibling, e !== null)) {
        He = e;
        return;
      }
      He = e = r;
    } while (e !== null);
    Rt = 6, He = null;
  }
  function m1(e, t, r, o, c, f, w, R, F, Z, le, he) {
    e.cancelPendingCommit = null;
    do
      mc();
    while (Et !== 0);
    if ((Xe & 6) !== 0) throw Error(l(327));
    if (t !== null) {
      if (t === e.current) throw Error(l(177));
      e === lt && (He = lt = null, Be = 0), Ai = t, dr = e, Ir = r, Xm = c, n1 = o, j5(
        e,
        t,
        r,
        w,
        R,
        F,
        he
      );
    }
  }
  function j5(e, t, r, o, c, f, w) {
    var R = t.lanes | t.childLanes;
    if (Km = R, R |= Dd, eo(
      e,
      r,
      R,
      o,
      c,
      f
    ), Ao = null, (r & 335544064) === r ? (No = c5(e), o = 10262) : (No = null, o = 10256), (t.subtreeFlags & o) !== 0 || (t.flags & o) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, U5(gt, function() {
      return th(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), Ws = !1, o = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || o) {
      o = ae.T, ae.T = null, c = ce.p, ce.p = 2, f = Xe, Xe |= 4;
      try {
        A5(e, t, r);
      } finally {
        Xe = f, ce.p = c, ae.T = o;
      }
    }
    Et = 1, Ws ? Mo = uE(
      w,
      e.containerInfo,
      No,
      Wm,
      Jm,
      k5,
      eh,
      th,
      F5
    ) : (Wm(), Jm(), eh());
  }
  function F5(e) {
    if (Et !== 0) {
      var t = dr.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function k5() {
    Et === 3 && (Et = 0, Xy(Ai, dr), Et = 4);
  }
  function Wm() {
    if (Et === 1) {
      Et = 0;
      var e = dr, t = Ai, r = Ir, o = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || o) {
        o = ae.T, ae.T = null;
        var c = ce.p;
        ce.p = 2;
        var f = Xe;
        Xe |= 4;
        try {
          Yl = tc = !1, Yy(t, e, r), r = mh;
          var w = qv(e.containerInfo), R = r.focusedElem, F = r.selectionRange;
          if (w !== R && R && R.ownerDocument && Bv(
            R.ownerDocument.documentElement,
            R
          )) {
            if (F !== null && Md(R)) {
              var Z = F.start, le = F.end;
              if (le === void 0 && (le = Z), "selectionStart" in R)
                R.selectionStart = Z, R.selectionEnd = Math.min(
                  le,
                  R.value.length
                );
              else {
                var he = R.ownerDocument || document, K = he && he.defaultView || window;
                if (K.getSelection) {
                  var ie = K.getSelection(), be = R.textContent.length, Ee = Math.min(F.start, be), ze = F.end === void 0 ? Ee : Math.min(F.end, be);
                  !ie.extend && Ee > ze && (w = ze, ze = Ee, Ee = w);
                  var Q = Uv(
                    R,
                    Ee
                  ), B = Uv(
                    R,
                    ze
                  );
                  if (Q && B && (ie.rangeCount !== 1 || ie.anchorNode !== Q.node || ie.anchorOffset !== Q.offset || ie.focusNode !== B.node || ie.focusOffset !== B.offset)) {
                    var te = he.createRange();
                    te.setStart(Q.node, Q.offset), ie.removeAllRanges(), Ee > ze ? (ie.addRange(te), ie.extend(B.node, B.offset)) : (te.setEnd(B.node, B.offset), ie.addRange(te));
                  }
                }
              }
            }
            for (he = [], ie = R; ie = ie.parentNode; )
              ie.nodeType === 1 && he.push({
                element: ie,
                left: ie.scrollLeft,
                top: ie.scrollTop
              });
            for (typeof R.focus == "function" && R.focus(), R = 0; R < he.length; R++) {
              var me = he[R];
              me.element.scrollLeft = me.left, me.element.scrollTop = me.top;
            }
          }
          Vo = !!dh, mh = dh = null;
        } finally {
          Xe = f, ce.p = c, ae.T = o;
        }
      }
      e.current = t, Et = 2;
    }
  }
  function Jm() {
    if (Et === 2) {
      Et = 0;
      var e = dr, t = Ai, r = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || r) {
        r = ae.T, ae.T = null;
        var o = ce.p;
        ce.p = 2;
        var c = Xe;
        Xe |= 4;
        try {
          Hy(e, t.alternate, t);
        } finally {
          Xe = c, ce.p = o, ae.T = r;
        }
      }
      Et = 3;
    }
  }
  function eh() {
    if (Et === 4 || Et === 3) {
      Et = 0;
      var e = Mo;
      Mo = null, At();
      var t = dr, r = Ai, o = Ir, c = n1, f = (o & 335544064) === o ? 10262 : 10256;
      if ((r.subtreeFlags & f) !== 0 || (r.flags & f) !== 0 ? Et = 5 : (Et = 0, Ai = dr = null, h1(t, t.pendingLanes)), f = t.pendingLanes, f === 0 && (Pa = null), Ot(o), r = r.stateNode, Nt && typeof Nt.onCommitFiberRoot == "function")
        try {
          Nt.onCommitFiberRoot(
            It,
            r,
            void 0,
            (r.current.flags & 128) === 128
          );
        } catch {
        }
      if (c !== null) {
        r = ae.T, f = ce.p, ce.p = 2, ae.T = null;
        try {
          for (var w = t.onRecoverableError, R = 0; R < c.length; R++) {
            var F = c[R];
            w(F.value, {
              componentStack: F.stack
            });
          }
        } finally {
          ae.T = r, ce.p = f;
        }
      }
      if (c = Ao, w = No, No = null, c !== null && (Ao = null, w === null && (w = []), e !== null))
        for (F = 0; F < c.length; F++)
          r = (0, c[F])(
            w
          ), r !== void 0 && e.finished.finally(r);
      (Ir & 3) !== 0 && mc(), zr(t), f = t.pendingLanes, (o & 261930) !== 0 && (f & 42) !== 0 ? t === sc ? Zl++ : (Zl = 0, sc = t) : (Zl = 0, sc = null), Wl(0);
    }
  }
  function h1(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Dl(t)));
  }
  function mc() {
    return Mo !== null && (Mo.skipTransition(), Mo = null), Wm(), Jm(), eh(), th();
  }
  function th() {
    if (Et !== 5) return !1;
    var e = dr, t = Km;
    Km = 0;
    var r = Ot(Ir), o = ae.T, c = ce.p;
    try {
      ce.p = 32 > r ? 32 : r, ae.T = null, r = Xm, Xm = null;
      var f = dr, w = Ir;
      if (Et = 0, Ai = dr = null, Ir = 0, (Xe & 6) !== 0) throw Error(l(331));
      var R = Xe;
      if (Xe |= 4, Jy(f.current), Qy(
        f,
        f.current,
        w,
        r
      ), Xe = R, Wl(0, !1), Nt && typeof Nt.onPostCommitFiberRoot == "function")
        try {
          Nt.onPostCommitFiberRoot(It, f);
        } catch {
        }
      return !0;
    } finally {
      ce.p = c, ae.T = o, h1(e, t);
    }
  }
  function p1(e, t, r) {
    t = Bn(r, t), t = ym(e.stateNode, t, 2), e = _a(e, t, 2), e !== null && (wr(e, 2), zr(e));
  }
  function et(e, t, r) {
    if (e.tag === 3)
      p1(e, e, r);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          p1(
            t,
            e,
            r
          );
          break;
        } else if (t.tag === 1) {
          var o = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof o.componentDidCatch == "function" && (Pa === null || !Pa.has(o))) {
            e = Bn(r, e), r = fy(2), o = _a(t, r, 2), o !== null && (dy(
              r,
              o,
              t,
              e
            ), wr(o, 2), zr(o));
            break;
          }
        }
        t = t.return;
      }
  }
  function nh(e, t, r) {
    var o = e.pingCache;
    if (o === null) {
      o = e.pingCache = new _5();
      var c = /* @__PURE__ */ new Set();
      o.set(t, c);
    } else
      c = o.get(t), c === void 0 && (c = /* @__PURE__ */ new Set(), o.set(t, c));
    c.has(r) || (Gm = !0, c.add(r), e = P5.bind(null, e, t, r), t.then(e, e));
  }
  function P5(e, t, r) {
    var o = e.pingCache;
    o !== null && o.delete(t), e.pingedLanes |= e.suspendedLanes & r, e.warmLanes &= ~r, lt === e && (Be & r) === r && ((Rt === 4 || Rt === 3 && (Be & 62914560) === Be && 300 > wt() - oc) && (Xe & 2) === 0 ? _o(e, 0) : ic |= r, Ro === Be && (Ro = 0)), zr(e);
  }
  function v1(e, t) {
    t === 0 && (t = Ji()), e = di(e, t), e !== null && (wr(e, t), zr(e));
  }
  function V5(e) {
    var t = e.memoizedState, r = 0;
    t !== null && (r = t.retryLane), v1(e, r);
  }
  function H5(e, t) {
    var r = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var o = e.stateNode, c = e.memoizedState;
        c !== null && (r = c.retryLane);
        break;
      case 19:
        o = e.stateNode;
        break;
      case 22:
        o = e.stateNode._retryCache;
        break;
      default:
        throw Error(l(314));
    }
    o !== null && o.delete(t), v1(e, r);
  }
  function U5(e, t) {
    return pt(e, t);
  }
  var Io = null, zo = null, rh = !1, hc = !1, ah = !1, Ha = 0;
  function zr(e) {
    e !== zo && e.next === null && (zo === null ? Io = zo = e : zo = zo.next = e), hc = !0, rh || (rh = !0, q5());
  }
  function Wl(e, t) {
    if (!ah && hc) {
      ah = !0;
      do
        for (var r = !1, o = Io; o !== null; ) {
          if (e !== 0) {
            var c = o.pendingLanes;
            if (c === 0) var f = 0;
            else {
              var w = o.suspendedLanes, R = o.pingedLanes;
              f = (1 << 31 - zt(42 | e) + 1) - 1, f &= c & ~(w & ~R), f = f & 201326741 ? f & 201326741 | 1 : f ? f | 2 : 0;
            }
            f !== 0 && (r = !0, w1(o, f));
          } else
            f = Be, f = Hr(
              o,
              o === lt ? f : 0,
              o.cancelPendingCommit !== null || o.timeoutHandle !== -1
            ), (f & 3) === 0 || br(o, f) || (r = !0, w1(o, f));
          o = o.next;
        }
      while (r);
      ah = !1;
    }
  }
  function B5() {
    g1();
  }
  function g1() {
    hc = rh = !1;
    var e = 0;
    Ha !== 0 && tE() && (e = Ha);
    for (var t = wt(), r = null, o = Io; o !== null; ) {
      var c = o.next, f = y1(o, t);
      f === 0 ? (o.next = null, r === null ? Io = c : r.next = c, c === null && (zo = r)) : (r = o, (e !== 0 || (f & 3) !== 0) && (hc = !0)), o = c;
    }
    Et !== 0 && Et !== 5 || Wl(e), Ha !== 0 && (Ha = 0);
  }
  function y1(e, t) {
    for (var r = e.suspendedLanes, o = e.pingedLanes, c = e.expirationTimes, f = e.pendingLanes & -62914561; 0 < f; ) {
      var w = 31 - zt(f), R = 1 << w, F = c[w];
      F === -1 ? ((R & r) === 0 || (R & o) !== 0) && (c[w] = pa(R, t)) : F <= t && (e.expiredLanes |= R), f &= ~R;
    }
    if (t = lt, r = Be, r = Hr(
      e,
      e === t ? r : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), o = e.callbackNode, r === 0 || e === t && (Je === 2 || Je === 9) || e.cancelPendingCommit !== null)
      return o !== null && o !== null && Ze(o), e.callbackNode = null, e.callbackPriority = 0;
    if ((r & 3) === 0 || br(e, r)) {
      if (t = r & -r, t === e.callbackPriority) return t;
      switch (o !== null && Ze(o), Ot(r)) {
        case 2:
        case 8:
          r = vt;
          break;
        case 32:
          r = gt;
          break;
        case 268435456:
          r = Dt;
          break;
        default:
          r = gt;
      }
      return o = b1.bind(null, e), r = pt(r, o), e.callbackPriority = t, e.callbackNode = r, t;
    }
    return o !== null && o !== null && Ze(o), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function b1(e, t) {
    if (Et !== 0 && Et !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var r = e.callbackNode;
    if (mc() && e.callbackNode !== r)
      return null;
    var o = Be;
    return o = Hr(
      e,
      e === lt ? o : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), o === 0 ? null : (a1(e, o, t), y1(e, wt()), e.callbackNode != null && e.callbackNode === r ? b1.bind(null, e) : null);
  }
  function w1(e, t) {
    if (mc()) return null;
    a1(e, t, !0);
  }
  function q5() {
    rE(function() {
      (Xe & 6) !== 0 ? pt(
        ar,
        B5
      ) : g1();
    });
  }
  function ih() {
    if (Ha === 0) {
      var e = yi;
      e === 0 && (e = ir, ir <<= 1, (ir & 261888) === 0 && (ir = 256)), Ha = e;
    }
    return Ha;
  }
  function S1(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : cs(e);
  }
  function $5(e, t, r, o, c) {
    if (t === "submit" && r && r.stateNode === c) {
      var f = S1(
        (c[Qt] || null).action
      ), w = o.submitter;
      w && (t = (t = w[Qt] || null) ? S1(t.formAction) : w.getAttribute("formAction"), t !== null && (f = t, w = null));
      var R = new hs(
        "action",
        "action",
        null,
        o,
        c
      );
      e.push({
        event: R,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (o.defaultPrevented) {
                if (Ha !== 0) {
                  var F = new FormData(c, w);
                  mm(
                    r,
                    {
                      pending: !0,
                      data: F,
                      method: c.method,
                      action: f
                    },
                    null,
                    F
                  );
                }
              } else
                typeof f == "function" && (R.preventDefault(), F = new FormData(c, w), mm(
                  r,
                  {
                    pending: !0,
                    data: F,
                    method: c.method,
                    action: f
                  },
                  f,
                  F
                ));
            },
            currentTarget: c
          }
        ]
      });
    }
  }
  for (var oh = 0; oh < _d.length; oh++) {
    var lh = _d[oh], G5 = lh.toLowerCase(), Y5 = lh[0].toUpperCase() + lh.slice(1);
    ur(
      G5,
      "on" + Y5
    );
  }
  ur(Yv, "onAnimationEnd"), ur(Kv, "onAnimationIteration"), ur(Xv, "onAnimationStart"), ur("dblclick", "onDoubleClick"), ur("focusin", "onFocus"), ur("focusout", "onBlur"), ur(n5, "onTransitionRun"), ur(r5, "onTransitionStart"), ur(a5, "onTransitionCancel"), ur(Qv, "onTransitionEnd"), qr("onMouseEnter", ["mouseout", "mouseover"]), qr("onMouseLeave", ["mouseout", "mouseover"]), qr("onPointerEnter", ["pointerout", "pointerover"]), qr("onPointerLeave", ["pointerout", "pointerover"]), xr(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), xr(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), xr("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), xr(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), xr(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), xr(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Jl = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), K5 = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Jl)
  );
  function E1(e, t) {
    t = (t & 4) !== 0;
    for (var r = 0; r < e.length; r++) {
      var o = e[r], c = o.event;
      o = o.listeners;
      e: {
        var f = void 0;
        if (t)
          for (var w = o.length - 1; 0 <= w; w--) {
            var R = o[w], F = R.instance, Z = R.currentTarget;
            if (R = R.listener, F !== f && c.isPropagationStopped())
              break e;
            f = R, c.currentTarget = Z;
            try {
              f(c);
            } catch (le) {
              gs(le);
            }
            c.currentTarget = null, f = F;
          }
        else
          for (w = 0; w < o.length; w++) {
            if (R = o[w], F = R.instance, Z = R.currentTarget, R = R.listener, F !== f && c.isPropagationStopped())
              break e;
            f = R, c.currentTarget = Z;
            try {
              f(c);
            } catch (le) {
              gs(le);
            }
            c.currentTarget = null, f = F;
          }
      }
    }
  }
  function Ue(e, t) {
    var r = t[ui];
    r === void 0 && (r = t[ui] = /* @__PURE__ */ new Set());
    var o = e + "__bubble";
    r.has(o) || (x1(t, e, 2, !1), r.add(o));
  }
  function uh(e, t, r) {
    var o = 0;
    t && (o |= 4), x1(
      r,
      e,
      o,
      t
    );
  }
  var pc = "_reactListening" + Math.random().toString(36).slice(2);
  function sh(e) {
    if (!e[pc]) {
      e[pc] = !0, bl.forEach(function(r) {
        r !== "selectionchange" && (K5.has(r) || uh(r, !1, e), uh(r, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[pc] || (t[pc] = !0, uh("selectionchange", !1, t));
    }
  }
  function x1(e, t, r, o) {
    switch (db(t)) {
      case 2:
        var c = VE;
        break;
      case 8:
        c = HE;
        break;
      default:
        c = Nh;
    }
    r = c.bind(
      null,
      t,
      r,
      e
    ), c = void 0, !gd || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (c = !0), o ? c !== void 0 ? e.addEventListener(t, r, {
      capture: !0,
      passive: c
    }) : e.addEventListener(t, r, !0) : c !== void 0 ? e.addEventListener(t, r, {
      passive: c
    }) : e.addEventListener(t, r, !1);
  }
  function ch(e, t, r, o, c) {
    var f = o;
    if ((t & 1) === 0 && (t & 2) === 0 && o !== null)
      e: for (; ; ) {
        if (o === null) return;
        var w = o.tag;
        if (w === 3 || w === 4) {
          var R = o.stateNode.containerInfo;
          if (R === c) break;
          if (w === 4)
            for (w = o.return; w !== null; ) {
              var F = w.tag;
              if ((F === 3 || F === 4) && w.stateNode.containerInfo === c)
                return;
              w = w.return;
            }
          for (; R !== null; ) {
            if (w = lr(R), w === null) return;
            if (F = w.tag, F === 5 || F === 6 || F === 26 || F === 27) {
              o = f = w;
              continue e;
            }
            R = R.parentNode;
          }
        }
        o = o.return;
      }
    xv(function() {
      var Z = f, le = pd(r), he = [];
      e: {
        var K = Zv.get(e);
        if (K !== void 0) {
          var ie = hs, be = e;
          switch (e) {
            case "keypress":
              if (ds(r) === 0) break e;
            case "keydown":
            case "keyup":
              ie = D4;
              break;
            case "focusin":
              be = "focus", ie = Sd;
              break;
            case "focusout":
              be = "blur", ie = Sd;
              break;
            case "beforeblur":
            case "afterblur":
              ie = Sd;
              break;
            case "click":
              if (r.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              ie = Rv;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              ie = w4;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              ie = F4;
              break;
            case Yv:
            case Kv:
            case Xv:
              ie = x4;
              break;
            case Qv:
              ie = P4;
              break;
            case "scroll":
            case "scrollend":
              ie = y4;
              break;
            case "wheel":
              ie = H4;
              break;
            case "copy":
            case "cut":
            case "paste":
              ie = T4;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              ie = Av;
              break;
            case "submit":
              ie = L4;
              break;
            case "toggle":
            case "beforetoggle":
              ie = B4;
          }
          var Ee = (t & 4) !== 0, ze = !Ee && (e === "scroll" || e === "scrollend"), Q = Ee ? K !== null ? K + "Capture" : null : K;
          Ee = [];
          for (var B = Z, te; B !== null; ) {
            var me = B;
            if (te = me.stateNode, me = me.tag, me !== 5 && me !== 26 && me !== 27 || te === null || Q === null || (me = Sl(B, Q), me != null && Ee.push(
              eu(B, me, te)
            )), ze) break;
            B = B.return;
          }
          0 < Ee.length && (K = new ie(
            K,
            be,
            null,
            r,
            le
          ), he.push({ event: K, listeners: Ee }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (ie = e === "mouseover" || e === "pointerover", K = e === "mouseout" || e === "pointerout", ie && r !== hd && (be = r.relatedTarget || r.fromElement) && (lr(be) || be[ya]))
            break e;
          (K || ie) && (be = le.window === le ? le : (ie = le.ownerDocument) ? ie.defaultView || ie.parentWindow : window, K ? (ie = r.relatedTarget || r.toElement, K = Z, ie = ie ? lr(ie) : null, ie !== null && (ze = s(ie), Ee = ie.tag, ie !== ze || Ee !== 5 && Ee !== 27 && Ee !== 6) && (ie = null)) : (K = null, ie = Z), K !== ie && (Ee = Rv, me = "onMouseLeave", Q = "onMouseEnter", B = "mouse", (e === "pointerout" || e === "pointerover") && (Ee = Av, me = "onPointerLeave", Q = "onPointerEnter", B = "pointer"), ze = K == null ? be : Br(K), te = ie == null ? be : Br(ie), be = new Ee(
            me,
            B + "leave",
            K,
            r,
            le
          ), be.target = ze, be.relatedTarget = te, me = null, lr(le) === Z && (Ee = new Ee(
            Q,
            B + "enter",
            ie,
            r,
            le
          ), Ee.target = te, Ee.relatedTarget = ze, me = Ee), ze = me, Ee = K && ie ? O(
            K,
            ie,
            X5
          ) : null, K !== null && C1(
            he,
            be,
            K,
            Ee,
            !1
          ), ie !== null && ze !== null && C1(
            he,
            ze,
            ie,
            Ee,
            !0
          )));
        }
        e: {
          if (K = Z ? Br(Z) : window, ie = K.nodeName && K.nodeName.toLowerCase(), ie === "select" || ie === "input" && K.type === "file")
            var Se = jv;
          else if (zv(K))
            if (Fv)
              Se = J4;
            else {
              Se = Z4;
              var qe = Q4;
            }
          else
            ie = K.nodeName, !ie || ie.toLowerCase() !== "input" || K.type !== "checkbox" && K.type !== "radio" ? Z && md(Z.elementType) && (Se = jv) : Se = W4;
          if (Se && (Se = Se(e, Z))) {
            Lv(
              he,
              Se,
              r,
              le
            );
            break e;
          }
          qe && qe(e, K, Z);
        }
        switch (qe = Z ? Br(Z) : window, e) {
          case "focusin":
            (zv(qe) || qe.contentEditable === "true") && (lo = qe, Ad = Z, Nl = null);
            break;
          case "focusout":
            Nl = Ad = lo = null;
            break;
          case "mousedown":
            Nd = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Nd = !1, $v(he, r, le);
            break;
          case "selectionchange":
            if (t5) break;
          case "keydown":
          case "keyup":
            $v(he, r, le);
        }
        var Te;
        if (xd)
          e: {
            switch (e) {
              case "compositionstart":
                var _e = "onCompositionStart";
                break e;
              case "compositionend":
                _e = "onCompositionEnd";
                break e;
              case "compositionupdate":
                _e = "onCompositionUpdate";
                break e;
            }
            _e = void 0;
          }
        else
          oo ? Dv(e, r) && (_e = "onCompositionEnd") : e === "keydown" && r.keyCode === 229 && (_e = "onCompositionStart");
        _e && (Nv && r.locale !== "ko" && (oo || _e !== "onCompositionStart" ? _e === "onCompositionEnd" && oo && (Te = Cv()) : (Ea = le, yd = "value" in Ea ? Ea.value : Ea.textContent, oo = !0)), qe = vc(Z, _e), 0 < qe.length && (_e = new Mv(
          _e,
          e,
          null,
          r,
          le
        ), he.push({ event: _e, listeners: qe }), Te ? _e.data = Te : (Te = Iv(r), Te !== null && (_e.data = Te)))), (Te = $4 ? G4(e, r) : Y4(e, r)) && (_e = vc(Z, "onBeforeInput"), 0 < _e.length && (qe = new Mv(
          "onBeforeInput",
          "beforeinput",
          null,
          r,
          le
        ), he.push({
          event: qe,
          listeners: _e
        }), qe.data = Te)), $5(
          he,
          e,
          Z,
          r,
          le
        );
      }
      E1(he, t);
    });
  }
  function eu(e, t, r) {
    return {
      instance: e,
      listener: t,
      currentTarget: r
    };
  }
  function vc(e, t) {
    for (var r = t + "Capture", o = []; e !== null; ) {
      var c = e, f = c.stateNode;
      if (c = c.tag, c !== 5 && c !== 26 && c !== 27 || f === null || (c = Sl(e, r), c != null && o.unshift(
        eu(e, c, f)
      ), c = Sl(e, t), c != null && o.push(
        eu(e, c, f)
      )), e.tag === 3) return o;
      e = e.return;
    }
    return [];
  }
  function X5(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function C1(e, t, r, o, c) {
    for (var f = t._reactName, w = []; r !== null && r !== o; ) {
      var R = r, F = R.alternate, Z = R.stateNode;
      if (R = R.tag, F !== null && F === o) break;
      R !== 5 && R !== 26 && R !== 27 || Z === null || (F = Z, c ? (Z = Sl(r, f), Z != null && w.unshift(
        eu(r, Z, F)
      )) : c || (Z = Sl(r, f), Z != null && w.push(
        eu(r, Z, F)
      ))), r = r.return;
    }
    w.length !== 0 && e.push({ event: t, listeners: w });
  }
  var Q5 = /\r\n?/g, Z5 = /\u0000|\uFFFD/g;
  function T1(e) {
    return (typeof e == "string" ? e : "" + e).replace(Q5, `
`).replace(Z5, "");
  }
  function R1(e, t) {
    return t = T1(t), T1(e) === t;
  }
  function tt(e, t, r, o, c, f) {
    switch (r) {
      case "children":
        if (typeof o == "string")
          t === "body" || t === "textarea" && o === "" || ro(e, o);
        else if (typeof o == "number" || typeof o == "bigint")
          t !== "body" && ro(e, "" + o);
        else return;
        break;
      case "className":
        ss(e, "class", o);
        break;
      case "tabIndex":
        ss(e, "tabindex", o);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        ss(e, r, o);
        break;
      case "style":
        Sv(e, o, f);
        return;
      case "data":
        if (t !== "object") {
          ss(e, "data", o);
          break;
        }
      case "src":
      case "href":
        if (o === "" && (t !== "a" || r !== "href")) {
          e.removeAttribute(r);
          break;
        }
        if (o == null || typeof o == "function" || typeof o == "symbol" || typeof o == "boolean") {
          e.removeAttribute(r);
          break;
        }
        o = cs(o), e.setAttribute(r, o);
        break;
      case "action":
      case "formAction":
        if (typeof o == "function") {
          e.setAttribute(
            r,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof f == "function" && (r === "formAction" ? (t !== "input" && tt(e, t, "name", c.name, c, null), tt(
            e,
            t,
            "formEncType",
            c.formEncType,
            c,
            null
          ), tt(
            e,
            t,
            "formMethod",
            c.formMethod,
            c,
            null
          ), tt(
            e,
            t,
            "formTarget",
            c.formTarget,
            c,
            null
          )) : (tt(e, t, "encType", c.encType, c, null), tt(e, t, "method", c.method, c, null), tt(e, t, "target", c.target, c, null)));
        if (o == null || typeof o == "symbol" || typeof o == "boolean") {
          e.removeAttribute(r);
          break;
        }
        o = cs(o), e.setAttribute(r, o);
        break;
      case "onClick":
        o != null && (e.onclick = Cr);
        return;
      case "onScroll":
        o != null && Ue("scroll", e);
        return;
      case "onScrollEnd":
        o != null && Ue("scrollend", e);
        return;
      case "dangerouslySetInnerHTML":
        if (o != null) {
          if (typeof o != "object" || !("__html" in o))
            throw Error(l(61));
          if (r = o.__html, r != null) {
            if (c.children != null) throw Error(l(60));
            (f != null ? f.__html : void 0) !== r && (e.innerHTML = r);
          }
        }
        break;
      case "multiple":
        e.multiple = o && typeof o != "function" && typeof o != "symbol";
        break;
      case "muted":
        e.muted = o && typeof o != "function" && typeof o != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (o == null || typeof o == "function" || typeof o == "boolean" || typeof o == "symbol") {
          e.removeAttribute("xlink:href");
          break;
        }
        r = cs(o), e.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          r
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        o != null && typeof o != "function" && typeof o != "symbol" ? e.setAttribute(r, o) : e.removeAttribute(r);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "credentialless":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        o && typeof o != "function" && typeof o != "symbol" ? e.setAttribute(r, "") : e.removeAttribute(r);
        break;
      case "capture":
      case "download":
        o === !0 ? e.setAttribute(r, "") : o !== !1 && o != null && typeof o != "function" && typeof o != "symbol" ? e.setAttribute(r, o) : e.removeAttribute(r);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        o != null && typeof o != "function" && typeof o != "symbol" && !isNaN(o) && 1 <= o ? e.setAttribute(r, o) : e.removeAttribute(r);
        break;
      case "rowSpan":
      case "start":
        o == null || typeof o == "function" || typeof o == "symbol" || isNaN(o) ? e.removeAttribute(r) : e.setAttribute(r, o);
        break;
      case "popover":
        Ue("beforetoggle", e), Ue("toggle", e), us(e, "popover", o);
        break;
      case "xlinkActuate":
        $r(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          o
        );
        break;
      case "xlinkArcrole":
        $r(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          o
        );
        break;
      case "xlinkRole":
        $r(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          o
        );
        break;
      case "xlinkShow":
        $r(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          o
        );
        break;
      case "xlinkTitle":
        $r(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          o
        );
        break;
      case "xlinkType":
        $r(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          o
        );
        break;
      case "xmlBase":
        $r(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          o
        );
        break;
      case "xmlLang":
        $r(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          o
        );
        break;
      case "xmlSpace":
        $r(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          o
        );
        break;
      case "is":
        us(e, "is", o);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < r.length) || r[0] !== "o" && r[0] !== "O" || r[1] !== "n" && r[1] !== "N")
          r = v4.get(r) || r, us(e, r, o);
        else return;
    }
    Ye = !0;
  }
  function fh(e, t, r, o, c, f) {
    switch (r) {
      case "style":
        Sv(e, o, f);
        return;
      case "dangerouslySetInnerHTML":
        if (o != null) {
          if (typeof o != "object" || !("__html" in o))
            throw Error(l(61));
          if (r = o.__html, r != null) {
            if (c.children != null) throw Error(l(60));
            (f != null ? f.__html : void 0) !== r && (e.innerHTML = r);
          }
        }
        break;
      case "children":
        if (typeof o == "string") ro(e, o);
        else if (typeof o == "number" || typeof o == "bigint")
          ro(e, "" + o);
        else return;
        break;
      case "onScroll":
        o != null && Ue("scroll", e);
        return;
      case "onScrollEnd":
        o != null && Ue("scrollend", e);
        return;
      case "onClick":
        o != null && (e.onclick = Cr);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!wl.hasOwnProperty(r))
          e: {
            if (r[0] === "o" && r[1] === "n" && (c = r.endsWith("Capture"), f = r.slice(2, c ? r.length - 7 : void 0), t = e[Qt] || null, t = t != null ? t[r] : null, typeof t == "function" && e.removeEventListener(f, t, c), typeof o == "function")) {
              typeof t != "function" && t !== null && (r in e ? e[r] = null : e.hasAttribute(r) && e.removeAttribute(r)), e.addEventListener(f, o, c);
              break e;
            }
            Ye = !0, r in e ? e[r] = o : o === !0 ? e.setAttribute(r, "") : us(e, r, o);
          }
        return;
    }
    Ye = !0;
  }
  function tn(e, t, r) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        Ue("error", e), Ue("load", e);
        var o = !1, c = !1, f;
        for (f in r)
          if (r.hasOwnProperty(f)) {
            var w = r[f];
            if (w != null)
              switch (f) {
                case "src":
                  o = !0;
                  break;
                case "srcSet":
                  c = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(l(137, t));
                default:
                  tt(e, t, f, w, r, null);
              }
          }
        c && tt(e, t, "srcSet", r.srcSet, r, null), o && tt(e, t, "src", r.src, r, null);
        return;
      case "input":
        Ue("invalid", e);
        var R = f = w = c = null, F = null, Z = null;
        for (o in r)
          if (r.hasOwnProperty(o)) {
            var le = r[o];
            if (le != null)
              switch (o) {
                case "name":
                  c = le;
                  break;
                case "type":
                  w = le;
                  break;
                case "checked":
                  F = le;
                  break;
                case "defaultChecked":
                  Z = le;
                  break;
                case "value":
                  f = le;
                  break;
                case "defaultValue":
                  R = le;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (le != null)
                    throw Error(l(137, t));
                  break;
                default:
                  tt(e, t, o, le, r, null);
              }
          }
        gv(
          e,
          f,
          R,
          F,
          Z,
          w,
          c,
          !1
        );
        return;
      case "select":
        Ue("invalid", e), o = w = f = null;
        for (c in r)
          if (r.hasOwnProperty(c) && (R = r[c], R != null))
            switch (c) {
              case "value":
                f = R;
                break;
              case "defaultValue":
                w = R;
                break;
              case "multiple":
                o = R;
              default:
                tt(e, t, c, R, r, null);
            }
        t = f, r = w, e.multiple = !!o, t != null ? no(e, !!o, t, !1) : r != null && no(e, !!o, r, !0);
        return;
      case "textarea":
        Ue("invalid", e), f = c = o = null;
        for (w in r)
          if (r.hasOwnProperty(w) && (R = r[w], R != null))
            switch (w) {
              case "value":
                o = R;
                break;
              case "defaultValue":
                c = R;
                break;
              case "children":
                f = R;
                break;
              case "dangerouslySetInnerHTML":
                if (R != null) throw Error(l(91));
                break;
              default:
                tt(e, t, w, R, r, null);
            }
        bv(e, o, c, f);
        return;
      case "option":
        for (F in r)
          if (r.hasOwnProperty(F) && (o = r[F], o != null))
            switch (F) {
              case "selected":
                e.selected = o && typeof o != "function" && typeof o != "symbol";
                break;
              default:
                tt(e, t, F, o, r, null);
            }
        return;
      case "dialog":
        Ue("beforetoggle", e), Ue("toggle", e), Ue("cancel", e), Ue("close", e);
        break;
      case "iframe":
      case "object":
        Ue("load", e);
        break;
      case "video":
      case "audio":
        for (o = 0; o < Jl.length; o++)
          Ue(Jl[o], e);
        break;
      case "image":
        Ue("error", e), Ue("load", e);
        break;
      case "details":
        Ue("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        Ue("error", e), Ue("load", e);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (Z in r)
          if (r.hasOwnProperty(Z) && (o = r[Z], o != null))
            switch (Z) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(l(137, t));
              default:
                tt(e, t, Z, o, r, null);
            }
        return;
      default:
        if (md(t)) {
          for (le in r)
            r.hasOwnProperty(le) && (o = r[le], o !== void 0 && fh(
              e,
              t,
              le,
              o,
              r,
              void 0
            ));
          return;
        }
    }
    for (R in r)
      r.hasOwnProperty(R) && (o = r[R], o != null && tt(e, t, R, o, r, null));
  }
  var W5 = {};
  function J5(e, t, r, o) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var c = null, f = null, w = null, R = null, F = null, Z = null, le = null;
        for (ie in r) {
          var he = r[ie];
          if (r.hasOwnProperty(ie) && he != null)
            switch (ie) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                F = he;
              default:
                o.hasOwnProperty(ie) || tt(e, t, ie, null, o, he);
            }
        }
        for (var K in o) {
          var ie = o[K];
          if (he = r[K], o.hasOwnProperty(K) && (ie != null || he != null))
            switch (K) {
              case "type":
                ie !== he && (Ye = !0), f = ie;
                break;
              case "name":
                ie !== he && (Ye = !0), c = ie;
                break;
              case "checked":
                ie !== he && (Ye = !0), Z = ie;
                break;
              case "defaultChecked":
                ie !== he && (Ye = !0), le = ie;
                break;
              case "value":
                ie !== he && (Ye = !0), w = ie;
                break;
              case "defaultValue":
                ie !== he && (Ye = !0), R = ie;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (ie != null)
                  throw Error(l(137, t));
                break;
              default:
                ie !== he && tt(
                  e,
                  t,
                  K,
                  ie,
                  o,
                  he
                );
            }
        }
        fd(
          e,
          w,
          R,
          F,
          Z,
          le,
          f,
          c
        );
        return;
      case "select":
        ie = w = R = K = null;
        for (f in r)
          if (F = r[f], r.hasOwnProperty(f) && F != null)
            switch (f) {
              case "value":
                break;
              case "multiple":
                ie = F;
              default:
                o.hasOwnProperty(f) || tt(
                  e,
                  t,
                  f,
                  null,
                  o,
                  F
                );
            }
        for (c in o)
          if (f = o[c], F = r[c], o.hasOwnProperty(c) && (f != null || F != null))
            switch (c) {
              case "value":
                f !== F && (Ye = !0), K = f;
                break;
              case "defaultValue":
                f !== F && (Ye = !0), R = f;
                break;
              case "multiple":
                f !== F && (Ye = !0), w = f;
              default:
                f !== F && tt(
                  e,
                  t,
                  c,
                  f,
                  o,
                  F
                );
            }
        t = R, r = w, o = ie, K != null ? no(e, !!r, K, !1) : !!o != !!r && (t != null ? no(e, !!r, t, !0) : no(e, !!r, r ? [] : "", !1));
        return;
      case "textarea":
        ie = K = null;
        for (R in r)
          if (c = r[R], r.hasOwnProperty(R) && c != null && !o.hasOwnProperty(R))
            switch (R) {
              case "value":
                break;
              case "children":
                break;
              default:
                tt(e, t, R, null, o, c);
            }
        for (w in o)
          if (c = o[w], f = r[w], o.hasOwnProperty(w) && (c != null || f != null))
            switch (w) {
              case "value":
                c !== f && (Ye = !0), K = c;
                break;
              case "defaultValue":
                c !== f && (Ye = !0), ie = c;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (c != null) throw Error(l(91));
                break;
              default:
                c !== f && tt(e, t, w, c, o, f);
            }
        yv(e, K, ie);
        return;
      case "option":
        for (var be in r)
          if (K = r[be], r.hasOwnProperty(be) && K != null && !o.hasOwnProperty(be))
            switch (be) {
              case "selected":
                e.selected = !1;
                break;
              default:
                tt(
                  e,
                  t,
                  be,
                  null,
                  o,
                  K
                );
            }
        for (F in o)
          if (K = o[F], ie = r[F], o.hasOwnProperty(F) && K !== ie && (K != null || ie != null))
            switch (F) {
              case "selected":
                K !== ie && (Ye = !0), e.selected = K && typeof K != "function" && typeof K != "symbol";
                break;
              default:
                tt(
                  e,
                  t,
                  F,
                  K,
                  o,
                  ie
                );
            }
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var Ee in r)
          K = r[Ee], r.hasOwnProperty(Ee) && K != null && !o.hasOwnProperty(Ee) && tt(e, t, Ee, null, o, K);
        for (Z in o)
          if (K = o[Z], ie = r[Z], o.hasOwnProperty(Z) && K !== ie && (K != null || ie != null))
            switch (Z) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (K != null)
                  throw Error(l(137, t));
                break;
              default:
                tt(
                  e,
                  t,
                  Z,
                  K,
                  o,
                  ie
                );
            }
        return;
      default:
        if (md(t)) {
          for (var ze in r)
            K = r[ze], r.hasOwnProperty(ze) && K !== void 0 && !o.hasOwnProperty(ze) && fh(
              e,
              t,
              ze,
              void 0,
              o,
              K
            );
          for (le in o)
            K = o[le], ie = r[le], !o.hasOwnProperty(le) || K === ie || K === void 0 && ie === void 0 || fh(
              e,
              t,
              le,
              K,
              o,
              ie
            );
          return;
        }
    }
    for (var Q in r)
      K = r[Q], r.hasOwnProperty(Q) && K != null && !o.hasOwnProperty(Q) && tt(e, t, Q, null, o, K);
    for (he in o)
      K = o[he], ie = r[he], !o.hasOwnProperty(he) || K === ie || K == null && ie == null || tt(e, t, he, K, o, ie);
  }
  function M1(e) {
    switch (e) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function eE() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, r = performance.getEntriesByType("resource"), o = 0; o < r.length; o++) {
        var c = r[o], f = c.transferSize, w = c.initiatorType, R = c.duration;
        if (f && R && M1(w)) {
          for (w = 0, R = c.responseEnd, o += 1; o < r.length; o++) {
            var F = r[o], Z = F.startTime;
            if (Z > R) break;
            var le = F.transferSize, he = F.initiatorType;
            le && M1(he) && (F = F.responseEnd, w += le * (F < R ? 1 : (R - Z) / (F - Z)));
          }
          if (--o, t += 8 * (f + w) / (c.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var dh = null, mh = null;
  function tu(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function A1(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function N1(e, t) {
    if (e === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return e === 1 && t === "foreignObject" ? 0 : e;
  }
  function O1(e, t, r, o) {
    return r = tu(
      r
    ).createElement(e), r[yt] = o, r[Qt] = t, tn(r, e, t), Lt(r), r;
  }
  function hh(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var ph = null;
  function tE() {
    var e = window.event;
    return e && e.type === "popstate" ? e === ph ? !1 : (ph = e, !0) : (ph = null, !1);
  }
  var vh = typeof setTimeout == "function" ? setTimeout : void 0, nE = typeof clearTimeout == "function" ? clearTimeout : void 0, _1 = typeof Promise == "function" ? Promise : void 0, D1 = typeof requestAnimationFrame == "function" ? requestAnimationFrame : vh, rE = typeof queueMicrotask == "function" ? queueMicrotask : typeof _1 < "u" ? function(e) {
    return _1.resolve(null).then(e).catch(aE);
  } : vh;
  function aE(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Ua(e) {
    return e === "head";
  }
  function I1(e, t) {
    var r = t, o = 0;
    do {
      var c = r.nextSibling;
      if (e.removeChild(r), c && c.nodeType === 8)
        if (r = c.data, r === "/$" || r === "/&") {
          if (o === 0) {
            e.removeChild(c), Ho(t);
            return;
          }
          o--;
        } else if (r === "$" || r === "$?" || r === "$~" || r === "$!" || r === "&")
          o++;
        else if (r === "html")
          Ch(
            e.ownerDocument.documentElement
          );
        else if (r === "head") {
          r = e.ownerDocument.head, Ch(r);
          for (var f = r.firstChild; f; ) {
            var w = f.nextSibling, R = f.nodeName;
            f[to] || R === "SCRIPT" || R === "STYLE" || R === "LINK" && f.rel.toLowerCase() === "stylesheet" || r.removeChild(f), f = w;
          }
        } else
          r === "body" && Ch(e.ownerDocument.body);
      r = c;
    } while (r);
    Ho(t);
  }
  function z1(e, t) {
    var r = e;
    e = 0;
    do {
      var o = r.nextSibling;
      if (r.nodeType === 1 ? t ? (r._stashedDisplay = r.style.display, r.style.display = "none") : (r.style.display = r._stashedDisplay || "", r.getAttribute("style") === "" && r.removeAttribute("style")) : r.nodeType === 3 && (t ? (r._stashedText = r.nodeValue, r.nodeValue = "") : r.nodeValue = r._stashedText || ""), o && o.nodeType === 8)
        if (r = o.data, r === "/$") {
          if (e === 0) break;
          e--;
        } else
          r !== "$" && r !== "$?" && r !== "$~" && r !== "$!" || e++;
      r = o;
    } while (r);
  }
  function L1(e, t, r) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, e.style.viewTransitionName = t, r != null && (e.style.viewTransitionClass = r), r = getComputedStyle(e), r.display === "inline") {
      if (t = e.getClientRects(), t.length === 1) var o = 1;
      else
        for (var c = o = 0; c < t.length; c++) {
          var f = t[c];
          0 < f.width && 0 < f.height && o++;
        }
      o === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + r.paddingTop, e.marginBottom = "-" + r.paddingBottom);
    }
  }
  function j1(e, t) {
    e = e.style, t = t.style;
    var r = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = r == null || typeof r == "boolean" ? "" : ("" + r).trim(), r = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = r == null || typeof r == "boolean" ? "" : ("" + r).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (r = t.display, e.display = r == null || typeof r == "boolean" ? "" : r, r = t.margin, r != null ? e.margin = r : (r = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = r == null || typeof r == "boolean" ? "" : r, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function iE(e, t, r) {
    return r = r.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= r.innerHeight && e.left <= r.innerWidth
    };
  }
  function gh(e) {
    var t = e.getBoundingClientRect(), r = getComputedStyle(e);
    return iE(t, r, e);
  }
  function oE(e) {
    return e.documentElement.clientHeight;
  }
  function lE(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function uE(e, t, r, o, c, f, w, R, F) {
    var Z = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var le = Z.startViewTransition({
        update: function() {
          var K = Z.defaultView, ie = K.navigation && K.navigation.transition, be = Z.fonts.status;
          o();
          var Ee = [];
          if (be === "loaded" && (oE(Z), Z.fonts.status === "loading" && Ee.push(Z.fonts.ready)), be = Ee.length, e !== null)
            for (var ze = e.suspenseyImages, Q = 0, B = 0; B < ze.length; B++) {
              var te = ze[B];
              if (!te.complete) {
                var me = te.getBoundingClientRect();
                if (0 < me.bottom && 0 < me.right && me.top < K.innerHeight && me.left < K.innerWidth) {
                  if (Q += rb(te), Q > bc) {
                    Ee.length = be;
                    break;
                  }
                  te = new Promise(
                    lE.bind(te)
                  ), Ee.push(te);
                }
              }
            }
          if (0 < Ee.length)
            return K = Promise.race([
              Promise.all(Ee),
              new Promise(function(Se) {
                return setTimeout(Se, 500);
              })
            ]).then(c, c), (ie ? Promise.allSettled([ie.finished, K]) : K).then(f, f);
          if (c(), ie)
            return ie.finished.then(
              f,
              f
            );
          f();
        },
        types: r
      });
      Z.__reactViewTransition = le;
      var he = [];
      return le.ready.then(
        function() {
          for (var K = Z.documentElement.getAnimations({
            subtree: !0
          }), ie = 0; ie < K.length; ie++) {
            var be = K[ie], Ee = be.effect, ze = Ee.pseudoElement;
            if (ze != null && ze.startsWith("::view-transition")) {
              he.push(be), be = Ee.getKeyframes();
              for (var Q = ze = void 0, B = !0, te = 0; te < be.length; te++) {
                var me = be[te], Se = me.width;
                if (ze === void 0) ze = Se;
                else if (ze !== Se) {
                  B = !1;
                  break;
                }
                if (Se = me.height, Q === void 0) Q = Se;
                else if (Q !== Se) {
                  B = !1;
                  break;
                }
                delete me.width, delete me.height, me.transform === "none" && delete me.transform;
              }
              B && ze !== void 0 && Q !== void 0 && (Ee.setKeyframes(be), B = getComputedStyle(
                Ee.target,
                Ee.pseudoElement
              ), B.width !== ze || B.height !== Q) && (B = be[0], B.width = ze, B.height = Q, B = be[be.length - 1], B.width = ze, B.height = Q, Ee.setKeyframes(be));
            }
          }
          w();
        },
        function(K) {
          Z.__reactViewTransition === le && (Z.__reactViewTransition = null);
          try {
            if (typeof K == "object" && K !== null)
              switch (K.name) {
                case "InvalidStateError":
                  (K.message === "View transition was skipped because document visibility state is hidden." || K.message === "Skipping view transition because document visibility state has become hidden." || K.message === "Skipping view transition because viewport size changed." || K.message === "Transition was aborted because of invalid state") && (K = null);
              }
            K !== null && F(K);
          } finally {
            o(), c(), w();
          }
        }
      ), le.finished.finally(function() {
        for (var K = 0; K < he.length; K++)
          he[K].cancel();
        Z.__reactViewTransition === le && (Z.__reactViewTransition = null), R();
      }), le;
    } catch {
      return o(), c(), w(), null;
    }
  }
  function Ni(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  Ni.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : k({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, Ni.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, r = e.getAnimations({ subtree: !0 }), o = [], c = 0; c < r.length; c++) {
      var f = r[c].effect;
      f !== null && f.target === e && f.pseudoElement === t && o.push(r[c]);
    }
    return o;
  }, Ni.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function F1(e) {
    return {
      name: e,
      group: new Ni("group", e),
      imagePair: new Ni("image-pair", e),
      old: new Ni("old", e),
      new: new Ni("new", e)
    };
  }
  function kn(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  kn.prototype.addEventListener = function(e, t, r) {
    var o = null, c = null;
    if (!(r != null && typeof r != "boolean" && (o = r.signal || null, o !== null && o.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var f = this._eventListeners;
      if (P1(f, e, t, r) === -1) {
        var w = this, R = t;
        r != null && typeof r != "boolean" && r.once === !0 && (R = function(F) {
          w.removeEventListener(
            e,
            t,
            r
          ), typeof t == "function" ? t.call(this, F) : t.handleEvent(F);
        }), o !== null && (c = w.removeEventListener.bind(
          w,
          e,
          t,
          r
        ), o.addEventListener("abort", c, { once: !0 }), c = o.removeEventListener.bind(o, "abort", c)), o = Lo(r), f.push({
          type: e,
          listener: t,
          optionsOrUseCapture: r,
          attachedListener: R,
          cleanup: c
        }), v(
          this._fragmentFiber.child,
          !1,
          sE,
          e,
          R,
          o
        );
      }
      this._eventListeners = f;
    }
  };
  function sE(e, t, r, o) {
    return A(e).addEventListener(
      t,
      r,
      o
    ), !1;
  }
  kn.prototype.removeEventListener = function(e, t, r) {
    var o = this._eventListeners;
    if (o !== null && (t = P1(
      o,
      e,
      t,
      r
    ), t !== -1)) {
      var c = o[t];
      r = c.attachedListener;
      var f = c.cleanup;
      c = Lo(c.optionsOrUseCapture), v(
        this._fragmentFiber.child,
        !1,
        cE,
        e,
        r,
        c
      ), o.splice(t, 1), f !== null && f();
    }
  };
  function cE(e, t, r, o) {
    return A(e).removeEventListener(
      t,
      r,
      o
    ), !1;
  }
  function Lo(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function k1(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function P1(e, t, r, o) {
    if (e.length === 0) return -1;
    o = k1(o);
    for (var c = 0; c < e.length; c++) {
      var f = e[c];
      if (f.type === t && f.listener === r && k1(f.optionsOrUseCapture) === o)
        return c;
    }
    return -1;
  }
  kn.prototype.dispatchEvent = function(e) {
    var t = b(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = A(t);
    var r = this._eventListeners;
    if (r !== null && 0 < r.length || !e.bubbles) {
      var o = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (r)
        for (var c = 0; c < r.length; c++) {
          var f = r[c];
          o.addEventListener(
            f.type,
            f.attachedListener,
            Lo(f.optionsOrUseCapture)
          );
        }
      if (t.appendChild(o), e = o.dispatchEvent(e), r)
        for (c = 0; c < r.length; c++)
          f = r[c], o.removeEventListener(
            f.type,
            f.attachedListener,
            Lo(f.optionsOrUseCapture)
          );
      return t.removeChild(o), e;
    }
    return t.dispatchEvent(e);
  }, kn.prototype.focus = function(e) {
    v(
      this._fragmentFiber.child,
      !0,
      V1,
      e,
      void 0,
      void 0
    );
  };
  function V1(e, t) {
    return e.tag === 6 ? !1 : (e = A(e), EE(e, t));
  }
  kn.prototype.focusLast = function(e) {
    var t = [];
    v(
      this._fragmentFiber.child,
      !0,
      yh,
      t,
      void 0,
      void 0
    );
    for (var r = t.length - 1; 0 <= r && !V1(t[r], e); r--) ;
  };
  function yh(e, t) {
    return t.push(e), !1;
  }
  kn.prototype.blur = function() {
    var e = b(
      this._fragmentFiber
    );
    e !== null && (e = A(e), e = tu(e).activeElement, e !== null && v(
      this._fragmentFiber.child,
      !1,
      fE,
      e,
      void 0,
      void 0
    ));
  };
  function fE(e, t) {
    return e.tag === 6 ? !1 : (e = A(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  kn.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), v(
      this._fragmentFiber.child,
      !1,
      dE,
      e,
      void 0,
      void 0
    );
  };
  function dE(e, t) {
    return e.tag === 6 || (e = A(e), t.observe(e)), !1;
  }
  kn.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), v(
        this._fragmentFiber.child,
        !1,
        mE,
        e,
        void 0,
        void 0
      );
      for (var r = t = 0; r < mr.length; r++) {
        var o = mr[r];
        o.fragmentInstance === this && o.observer === e ? e.unobserve(o.instance) : mr[t++] = o;
      }
      mr.length = t;
    }
  };
  function mE(e, t) {
    return e.tag === 6 || (e = A(e), t.unobserve(e)), !1;
  }
  var mr = [], bh = !1;
  function hE(e, t, r) {
    mr.push({
      fragmentInstance: e,
      observer: t,
      instance: r
    }), bh || (bh = !0, xE(function() {
      bh = !1;
      var o = mr;
      mr = [];
      for (var c = 0; c < o.length; c++) {
        var f = o[c];
        f.observer.unobserve(f.instance);
      }
    }));
  }
  kn.prototype.getClientRects = function() {
    var e = [];
    return v(
      this._fragmentFiber.child,
      !1,
      pE,
      e,
      void 0,
      void 0
    ), e;
  };
  function pE(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var r = e.ownerDocument.createRange();
      r.selectNodeContents(e), t.push.apply(t, r.getClientRects());
    } else
      e = A(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  kn.prototype.getRootNode = function(e) {
    var t = b(
      this._fragmentFiber
    );
    return t === null ? this : A(t).getRootNode(e);
  }, kn.prototype.compareDocumentPosition = function(e) {
    var t = b(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var r = [];
    v(
      this._fragmentFiber.child,
      !1,
      yh,
      r,
      void 0,
      void 0
    );
    var o = A(t);
    if (r.length === 0) {
      if (r = o, S(this._fragmentFiber)) {
        e: {
          for (t = this._fragmentFiber.return; t !== null; ) {
            if (t.tag === 4) {
              t = t.stateNode.containerInfo;
              break e;
            }
            if (t.tag === 3 || t.tag === 5 || t.tag === 27)
              break;
            t = t.return;
          }
          t = null;
        }
        t != null && (r = t);
      }
      t = this._fragmentFiber;
      var c = o = r.compareDocumentPosition(e);
      return r === e ? c = Node.DOCUMENT_POSITION_CONTAINS : o & Node.DOCUMENT_POSITION_CONTAINED_BY && (r = C(t)[1], r === null ? c = Node.DOCUMENT_POSITION_PRECEDING : (e = A(r).compareDocumentPosition(
        e
      ), c = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), c |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = A(r[0]), c = A(r[r.length - 1]);
    var f = S(this._fragmentFiber) ? t.parentElement : o;
    if (f == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    o = f.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, f = f.compareDocumentPosition(c) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var w = t.compareDocumentPosition(e), R = c.compareDocumentPosition(e), F = w & Node.DOCUMENT_POSITION_CONTAINED_BY || R & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return R = o && f && w & Node.DOCUMENT_POSITION_FOLLOWING && R & Node.DOCUMENT_POSITION_PRECEDING, t = o && t === e || f && c === e || F || R ? Node.DOCUMENT_POSITION_CONTAINED_BY : !o && t === e || !f && c === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : w, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || vE(
      t,
      this._fragmentFiber,
      r[0],
      r[r.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function vE(e, t, r, o, c) {
    var f = lr(c);
    if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (r = !!f)
        e: {
          for (; f !== null; ) {
            if (f.tag === 7 && (f === t || f.alternate === t)) {
              r = !0;
              break e;
            }
            f = f.return;
          }
          r = !1;
        }
      return r;
    }
    if (e & Node.DOCUMENT_POSITION_CONTAINS) {
      if (f === null)
        return f = c.ownerDocument, c === f || c === f.documentElement || c === f.body;
      e: {
        for (f = t, t = b(t); f !== null; ) {
          if (!(f.tag !== 5 && f.tag !== 3 && f.tag !== 27 || f !== t && f.alternate !== t)) {
            f = !0;
            break e;
          }
          f = f.return;
        }
        f = !1;
      }
      return f;
    }
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!f) && !(t = f === r) && (t = O(
      r,
      f,
      L
    ), t === null ? t = !1 : (v(
      t,
      !0,
      T,
      f,
      r
    ), f = N, N = null, t = f !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!f) && !(t = f === o) && (t = O(
      o,
      f,
      L
    ), t === null ? t = !1 : (v(
      t,
      !0,
      I,
      f,
      o
    ), f = N, M = N = null, t = f !== null)), t) : !1;
  }
  function H1(e, t) {
    var r = e.ownerDocument.createRange();
    r.selectNodeContents(e), e = r.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  kn.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(l(566));
    var t = [];
    v(
      this._fragmentFiber.child,
      !1,
      yh,
      t,
      void 0,
      void 0
    );
    var r = e !== !1;
    if (t.length === 0) {
      var o = C(
        this._fragmentFiber
      );
      if (o = r ? o[1] || o[0] || b(this._fragmentFiber) : o[0] || o[1], o === null) return;
      if (o.tag === 6) {
        e = A(o), H1(e, r);
        return;
      }
      if (o = A(o), o.nodeType !== 9) {
        if (o.nodeType === 11) {
          r = "host" in o ? o.host : null, r !== null && r.scrollIntoView(e);
          return;
        }
        o.scrollIntoView(e);
      }
    }
    for (o = r ? t.length - 1 : 0; o !== (r ? -1 : t.length); ) {
      var c = t[o];
      c.tag === 6 ? (c = A(c), H1(c, r)) : A(c).scrollIntoView(e), o += r ? -1 : 1;
    }
  };
  function gE(e, t) {
    return e = A(e), U1(e, t), !1;
  }
  function U1(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function B1(e, t) {
    var r = t._eventListeners;
    if (r !== null)
      for (var o = 0; o < r.length; o++) {
        var c = r[o];
        e.addEventListener(
          c.type,
          c.attachedListener,
          Lo(c.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (r = t._observers, r !== null && r.forEach(function(f) {
      for (var w = 0, R = 0; R < mr.length; R++) {
        var F = mr[R];
        (F.fragmentInstance !== t || F.observer !== f || F.instance !== e) && (mr[w++] = F);
      }
      mr.length = w, f.observe(e);
    }), U1(e, t));
  }
  function yE(e, t) {
    var r = t._eventListeners;
    if (r !== null)
      for (var o = 0; o < r.length; o++) {
        var c = r[o];
        e.removeEventListener(
          c.type,
          c.attachedListener,
          Lo(c.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (r = t._observers, r !== null && r.forEach(function(f) {
      typeof f.rootMargin == "string" ? hE(
        t,
        f,
        e
      ) : f.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function wh(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var r = t;
      switch (t = t.nextSibling, r.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          wh(r), si(r);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (r.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(r);
    }
  }
  function bE(e, t, r, o) {
    for (; e.nodeType === 1; ) {
      var c = r;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!o && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (o) {
        if (!e[to])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (f = e.getAttribute("rel"), f === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (f !== c.rel || e.getAttribute("href") !== (c.href == null || c.href === "" ? null : c.href) || e.getAttribute("crossorigin") !== (c.crossOrigin == null ? null : c.crossOrigin) || e.getAttribute("title") !== (c.title == null ? null : c.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (f = e.getAttribute("src"), (f !== (c.src == null ? null : c.src) || e.getAttribute("type") !== (c.type == null ? null : c.type) || e.getAttribute("crossorigin") !== (c.crossOrigin == null ? null : c.crossOrigin)) && f && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var f = c.name == null ? null : "" + c.name;
        if (c.type === "hidden" && e.getAttribute("name") === f)
          return e;
      } else return e;
      if (e = Kn(e.nextSibling), e === null) break;
    }
    return null;
  }
  function wE(e, t, r) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !r || (e = Kn(e.nextSibling), e === null)) return null;
    return e;
  }
  function q1(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = Kn(e.nextSibling), e === null)) return null;
    return e;
  }
  function Sh(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function Eh(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function SE(e, t) {
    var r = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || r.readyState !== "loading")
      t();
    else {
      var o = function() {
        t(), r.removeEventListener("DOMContentLoaded", o);
      };
      r.addEventListener("DOMContentLoaded", o), e._reactRetry = o;
    }
  }
  function Kn(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F")
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return e;
  }
  var xh = null;
  function $1(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var r = e.data;
        if (r === "/$" || r === "/&") {
          if (t === 0)
            return Kn(e.nextSibling);
          t--;
        } else
          r !== "$" && r !== "$!" && r !== "$?" && r !== "$~" && r !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function G1(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var r = e.data;
        if (r === "$" || r === "$!" || r === "$?" || r === "$~" || r === "&") {
          if (t === 0) return e;
          t--;
        } else r !== "/$" && r !== "/&" || t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function EE(e, t) {
    function r() {
      o = !0;
    }
    if (e.ownerDocument.activeElement === e) return !0;
    var o = !1;
    try {
      e.ownerDocument.addEventListener("focus", r, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
    } finally {
      e.ownerDocument.removeEventListener("focus", r, !0);
    }
    return o;
  }
  function xE(e) {
    D1(function() {
      D1(function(t) {
        return e(t);
      });
    });
  }
  function Y1(e, t, r) {
    switch (t = tu(r), e) {
      case "html":
        if (e = t.documentElement, !e) throw Error(l(452));
        return e;
      case "head":
        if (e = t.head, !e) throw Error(l(453));
        return e;
      case "body":
        if (e = t.body, !e) throw Error(l(454));
        return e;
      default:
        throw Error(l(451));
    }
  }
  function K1(e, t, r) {
    for (var o in r) {
      var c = r[o];
      r.hasOwnProperty(o) && c != null && tt(e, t, o, null, W5, c);
    }
    r.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === Cr && (e.onclick = null), si(e);
  }
  function Ch(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    si(e);
  }
  var Xn = /* @__PURE__ */ new Map(), X1 = /* @__PURE__ */ new Set();
  function nu(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var aa = ce.d;
  ce.d = {
    f: CE,
    r: TE,
    D: RE,
    C: ME,
    L: AE,
    m: NE,
    X: _E,
    S: OE,
    M: DE
  };
  function CE() {
    var e = aa.f(), t = cc();
    return e || t;
  }
  function TE(e) {
    var t = Er(e);
    t !== null && t.tag === 5 && t.type === "form" ? Zg(t) : aa.r(e);
  }
  var jo = typeof document > "u" ? null : document;
  function Q1(e, t, r) {
    var o = jo;
    if (o && typeof t == "string" && t) {
      var c = Hn(t);
      c = 'link[rel="' + e + '"][href="' + c + '"]', typeof r == "string" && (c += '[crossorigin="' + r + '"]'), X1.has(c) || (X1.add(c), e = { rel: e, crossOrigin: r, href: t }, o.querySelector(c) === null && (t = o.createElement("link"), tn(t, "link", e), Lt(t), o.head.appendChild(t)));
    }
  }
  function RE(e) {
    aa.D(e), Q1("dns-prefetch", e, null);
  }
  function ME(e, t) {
    aa.C(e, t), Q1("preconnect", e, t);
  }
  function AE(e, t, r) {
    aa.L(e, t, r);
    var o = jo;
    if (o && e && t) {
      var c = 'link[rel="preload"][as="' + Hn(t) + '"]';
      t === "image" && r && r.imageSrcSet ? (c += '[imagesrcset="' + Hn(
        r.imageSrcSet
      ) + '"]', typeof r.imageSizes == "string" && (c += '[imagesizes="' + Hn(
        r.imageSizes
      ) + '"]')) : c += '[href="' + Hn(e) + '"]';
      var f = c;
      switch (t) {
        case "style":
          f = Fo(e);
          break;
        case "script":
          f = ko(e);
      }
      if (!(Xn.has(f) || (e = k(
        {
          rel: "preload",
          href: t === "image" && r && r.imageSrcSet ? void 0 : e,
          as: t
        },
        r
      ), Xn.set(f, e), o.querySelector(c) !== null || t === "style" && o.querySelector(ru(f)) || t === "script" && o.querySelector(au(f))))) {
        var w = o.createElement("link");
        tn(w, "link", e), t === "style" && (w[ba] = !0, w.onload = w.onerror = function() {
          yl(w);
        }), Lt(w), o.head.appendChild(w);
      }
    }
  }
  function NE(e, t) {
    aa.m(e, t);
    var r = jo;
    if (r && e) {
      var o = t && typeof t.as == "string" ? t.as : "script", c = 'link[rel="modulepreload"][as="' + Hn(o) + '"][href="' + Hn(e) + '"]', f = c;
      switch (o) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          f = ko(e);
      }
      if (!Xn.has(f) && (e = k({ rel: "modulepreload", href: e }, t), Xn.set(f, e), r.querySelector(c) === null)) {
        switch (o) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (r.querySelector(au(f)))
              return;
        }
        o = r.createElement("link"), tn(o, "link", e), Lt(o), r.head.appendChild(o);
      }
    }
  }
  function OE(e, t, r) {
    aa.S(e, t, r);
    var o = jo;
    if (o && e) {
      var c = wa(o).hoistableStyles, f = Fo(e);
      t = t || "default";
      var w = c.get(f);
      if (!w) {
        var R = { loading: 0, preload: null };
        if (w = o.querySelector(
          ru(f)
        ))
          R.loading = 5;
        else {
          e = k(
            { rel: "stylesheet", href: e, "data-precedence": t },
            r
          ), (r = Xn.get(f)) && Th(e, r);
          var F = w = o.createElement("link");
          Lt(F), tn(F, "link", e), F._p = new Promise(function(Z, le) {
            F.onload = Z, F.onerror = le;
          }), F.addEventListener("load", function() {
            R.loading |= 1;
          }), F.addEventListener("error", function() {
            R.loading |= 2;
          }), R.loading |= 4, gc(w, t, o);
        }
        w = {
          type: "stylesheet",
          instance: w,
          count: 1,
          state: R
        }, c.set(f, w);
      }
    }
  }
  function _E(e, t) {
    aa.X(e, t);
    var r = jo;
    if (r && e) {
      var o = wa(r).hoistableScripts, c = ko(e), f = o.get(c);
      f || (f = r.querySelector(au(c)), f || (e = k({ src: e, async: !0 }, t), (t = Xn.get(c)) && Rh(e, t), f = r.createElement("script"), Lt(f), tn(f, "link", e), r.head.appendChild(f)), f = {
        type: "script",
        instance: f,
        count: 1,
        state: null
      }, o.set(c, f));
    }
  }
  function DE(e, t) {
    aa.M(e, t);
    var r = jo;
    if (r && e) {
      var o = wa(r).hoistableScripts, c = ko(e), f = o.get(c);
      f || (f = r.querySelector(au(c)), f || (e = k({ src: e, async: !0, type: "module" }, t), (t = Xn.get(c)) && Rh(e, t), f = r.createElement("script"), Lt(f), tn(f, "link", e), r.head.appendChild(f)), f = {
        type: "script",
        instance: f,
        count: 1,
        state: null
      }, o.set(c, f));
    }
  }
  function Z1(e, t, r, o) {
    var c = (c = Qe.current) ? nu(c) : null;
    if (!c) throw Error(l(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof r.precedence == "string" && typeof r.href == "string" ? (r = Fo(r.href), t = wa(
          c
        ).hoistableStyles, o = t.get(r), o || (o = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(r, o)), o) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (r.rel === "stylesheet" && typeof r.href == "string" && typeof r.precedence == "string") {
          e = Fo(r.href);
          var f = wa(
            c
          ).hoistableStyles, w = f.get(e);
          if (w || (c = c.ownerDocument || c, w = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, f.set(e, w), (f = c.querySelector(
            ru(e)
          )) ? f._p || (w.instance = f, w.state.loading = 5) : (f = Xn.get(e), f || (f = {
            rel: "preload",
            as: "style",
            href: r.href,
            crossOrigin: r.crossOrigin,
            integrity: r.integrity,
            media: r.media,
            hrefLang: r.hrefLang,
            referrerPolicy: r.referrerPolicy
          }, Xn.set(e, f)), IE(
            c,
            e,
            f,
            w.state
          ))), t && o === null)
            throw Error(l(528, ""));
          return w;
        }
        if (t && o !== null)
          throw Error(l(529, ""));
        return null;
      case "script":
        return t = r.async, r = r.src, typeof r == "string" && t && typeof t != "function" && typeof t != "symbol" ? (r = ko(r), t = wa(
          c
        ).hoistableScripts, o = t.get(r), o || (o = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(r, o)), o) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(l(444, e));
    }
  }
  function Fo(e) {
    return 'href="' + Hn(e) + '"';
  }
  function ru(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function W1(e) {
    return k({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function IE(e, t, r, o) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[ba] !== !0) {
        o.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[ba] = !0, t.onload = t.onerror = yl.bind(null, t), tn(t, "link", r), Lt(t), e.head.appendChild(t);
    o.preload = t, t.addEventListener("load", function() {
      return o.loading |= 1;
    }), t.addEventListener("error", function() {
      return o.loading |= 2;
    });
  }
  function ko(e) {
    return '[src="' + Hn(e) + '"]';
  }
  function au(e) {
    return "script[async]" + e;
  }
  function J1(e, t, r) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var o = e.querySelector(
            'style[data-href~="' + Hn(r.href) + '"]'
          );
          if (o)
            return t.instance = o, Lt(o), o;
          var c = k({}, r, {
            "data-href": r.href,
            "data-precedence": r.precedence,
            href: null,
            precedence: null
          });
          return o = (e.ownerDocument || e).createElement(
            "style"
          ), Lt(o), tn(o, "style", c), gc(o, r.precedence, e), t.instance = o;
        case "stylesheet":
          c = Fo(r.href);
          var f = e.querySelector(
            ru(c)
          );
          if (f)
            return t.state.loading |= 4, t.instance = f, Lt(f), f;
          o = W1(r), (c = Xn.get(c)) && Th(o, c), f = (e.ownerDocument || e).createElement("link"), Lt(f);
          var w = f;
          return w._p = new Promise(function(R, F) {
            w.onload = R, w.onerror = F;
          }), tn(f, "link", o), t.state.loading |= 4, gc(f, r.precedence, e), t.instance = f;
        case "script":
          return f = ko(r.src), (c = e.querySelector(
            au(f)
          )) ? (t.instance = c, Lt(c), c) : (o = r, (c = Xn.get(f)) && (o = k({}, r), Rh(o, c)), e = e.ownerDocument || e, c = e.createElement("script"), Lt(c), tn(c, "link", o), e.head.appendChild(c), t.instance = c);
        case "void":
          return null;
        default:
          throw Error(l(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (o = t.instance, t.state.loading |= 4, gc(o, r.precedence, e));
    return t.instance;
  }
  function gc(e, t, r) {
    for (var o = r.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), c = o.length ? o[o.length - 1] : null, f = c, w = 0; w < o.length; w++) {
      var R = o[w];
      if (R.dataset.precedence === t) f = R;
      else if (f !== c) break;
    }
    f ? f.parentNode.insertBefore(e, f.nextSibling) : (t = r.nodeType === 9 ? r.head : r, t.insertBefore(e, t.firstChild));
  }
  function Th(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function Rh(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var yc = null;
  function eb(e, t, r) {
    if (yc === null) {
      var o = /* @__PURE__ */ new Map(), c = yc = /* @__PURE__ */ new Map();
      c.set(r, o);
    } else
      c = yc, o = c.get(r), o || (o = /* @__PURE__ */ new Map(), c.set(r, o));
    if (o.has(e)) return o;
    for (o.set(e, null), r = r.getElementsByTagName(e), c = 0; c < r.length; c++) {
      var f = r[c];
      if (!(f[to] || f[yt] || e === "link" && f.getAttribute("rel") === "stylesheet") && f.namespaceURI !== "http://www.w3.org/2000/svg") {
        var w = f.getAttribute(t) || "";
        w = e + w;
        var R = o.get(w);
        R ? R.push(f) : o.set(w, [f]);
      }
    }
    return o;
  }
  function Mh(e, t, r) {
    e = e.ownerDocument || e, e.head.insertBefore(
      r,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function zE(e, t, r) {
    if (r === 1 || t.itemProp != null) return !1;
    switch (e) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "")
          break;
        return !0;
      case "link":
        if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError)
          break;
        switch (t.rel) {
          case "stylesheet":
            return e = t.disabled, typeof t.precedence == "string" && e == null;
          default:
            return !0;
        }
      case "script":
        if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string")
          return !0;
    }
    return !1;
  }
  function tb(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function nb(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function rb(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function ab(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += rb(t), e.suspenseyImages.push(t)), e = FE.bind(e), t.decode().then(e, e));
  }
  function LE(e, t, r, o) {
    if (r.type === "stylesheet" && (typeof o.media != "string" || matchMedia(o.media).matches !== !1) && (r.state.loading & 4) === 0) {
      if (r.instance === null) {
        var c = Fo(o.href), f = t.querySelector(
          ru(c)
        );
        if (f) {
          t = f._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = iu.bind(e), t.then(e, e)), r.state.loading |= 4, r.instance = f, Lt(f);
          return;
        }
        f = t.ownerDocument || t, o = W1(o), (c = Xn.get(c)) && Th(o, c), f = f.createElement("link"), Lt(f);
        var w = f;
        w._p = new Promise(function(R, F) {
          w.onload = R, w.onerror = F;
        }), tn(f, "link", o), r.instance = f;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(r, t), (t = r.state.preload) && (r.state.loading & 3) === 0 && (e.count++, r = iu.bind(e), t.addEventListener("load", r), t.addEventListener("error", r));
    }
  }
  var bc = 0;
  function jE(e, t) {
    return e.stylesheets && e.count === 0 && Sc(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(r) {
      var o = setTimeout(function() {
        if (e.stylesheets && Sc(e, e.stylesheets), e.unsuspend) {
          var f = e.unsuspend;
          e.unsuspend = null, f();
        }
      }, 6e4 + t);
      0 < e.imgBytes && bc === 0 && (bc = 62500 * eE());
      var c = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Sc(e, e.stylesheets), e.unsuspend)) {
            var f = e.unsuspend;
            e.unsuspend = null, f();
          }
        },
        (e.imgBytes > bc ? 50 : 800) + t
      );
      return e.unsuspend = r, function() {
        e.unsuspend = null, clearTimeout(o), clearTimeout(c);
      };
    } : null;
  }
  function ib(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) Sc(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function iu() {
    this.count--, ib(this);
  }
  function FE() {
    this.imgCount--, ib(this);
  }
  var wc = null;
  function Sc(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, wc = /* @__PURE__ */ new Map(), t.forEach(kE, e), wc = null, iu.call(e));
  }
  function kE(e, t) {
    if (!(t.state.loading & 4)) {
      var r = wc.get(e);
      if (r) var o = r.get(null);
      else {
        r = /* @__PURE__ */ new Map(), wc.set(e, r);
        for (var c = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), f = 0; f < c.length; f++) {
          var w = c[f];
          (w.nodeName === "LINK" || w.getAttribute("media") !== "not all") && (r.set(w.dataset.precedence, w), o = w);
        }
        o && r.set(null, o);
      }
      c = t.instance, w = c.getAttribute("data-precedence"), f = r.get(w) || o, f === o && r.set(null, c), r.set(w, c), this.count++, o = iu.bind(this), c.addEventListener("load", o), c.addEventListener("error", o), f ? f.parentNode.insertBefore(c, f.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(c, e.firstChild)), t.state.loading |= 4;
    }
  }
  var Po = {
    $$typeof: re,
    Provider: null,
    Consumer: null,
    _currentValue: ve,
    _currentValue2: ve,
    _threadCount: 0
  };
  function PE(e, t, r, o, c, f, w, R, F) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = va(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = va(0), this.hiddenUpdates = va(null), this.identifierPrefix = o, this.onUncaughtError = c, this.onCaughtError = f, this.onRecoverableError = w, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = F, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function ob(e, t, r, o, c, f, w, R, F, Z, le, he) {
    return e = new PE(
      e,
      t,
      r,
      w,
      F,
      Z,
      le,
      he,
      R
    ), t = 1, f === !0 && (t |= 24), f = Sn(3, null, null, t), e.current = f, f.stateNode = e, t = Ud(), t.refCount++, e.pooledCache = t, t.refCount++, f.memoizedState = {
      element: o,
      isDehydrated: r,
      cache: t
    }, Gd(f), e;
  }
  function lb(e) {
    return e ? (e = co, e) : co;
  }
  function ub(e, t, r, o, c, f) {
    c = lb(c), o.context === null ? o.context = c : o.pendingContext = c, o = Oa(t), o.payload = { element: r }, f = f === void 0 ? null : f, f !== null && (o.callback = f), r = _a(e, o, t), r !== null && (Tn(r, e, t), jl(r, e, t));
  }
  function sb(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var r = e.retryLane;
      e.retryLane = r !== 0 && r < t ? r : t;
    }
  }
  function Ah(e, t) {
    sb(e, t), (e = e.alternate) && sb(e, t);
  }
  function cb(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = di(e, 67108864);
      t !== null && Tn(t, e, 67108864), Ah(e, 67108864);
    }
  }
  function fb(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Fn();
      t = Fe(t);
      var r = di(e, t);
      r !== null && Tn(r, e, t), Ah(e, t);
    }
  }
  var Vo = !0;
  function VE(e, t, r, o) {
    var c = ae.T;
    ae.T = null;
    var f = ce.p;
    try {
      ce.p = 2, Nh(e, t, r, o);
    } finally {
      ce.p = f, ae.T = c;
    }
  }
  function HE(e, t, r, o) {
    var c = ae.T;
    ae.T = null;
    var f = ce.p;
    try {
      ce.p = 8, Nh(e, t, r, o);
    } finally {
      ce.p = f, ae.T = c;
    }
  }
  function Nh(e, t, r, o) {
    if (Vo) {
      var c = Oh(o);
      if (c === null)
        ch(
          e,
          t,
          o,
          Ec,
          r
        ), mb(e, o);
      else if (BE(
        c,
        e,
        t,
        r,
        o
      ))
        o.stopPropagation();
      else if (mb(e, o), t & 4 && -1 < UE.indexOf(e)) {
        for (; c !== null; ) {
          var f = Er(c);
          if (f !== null)
            switch (f.tag) {
              case 3:
                if (f = f.stateNode, f.current.memoizedState.isDehydrated) {
                  var w = Xt(f.pendingLanes);
                  if (w !== 0) {
                    var R = f;
                    for (R.pendingLanes |= 2, R.entangledLanes |= 2; w; ) {
                      var F = 1 << 31 - zt(w);
                      R.entanglements[1] |= F, w &= ~F;
                    }
                    zr(f), (Xe & 6) === 0 && (lc = wt() + 500, Wl(0));
                  }
                }
                break;
              case 31:
              case 13:
                R = di(f, 2), R !== null && Tn(R, f, 2), cc(), Ah(f, 2);
            }
          if (f = Oh(o), f === null && ch(
            e,
            t,
            o,
            Ec,
            r
          ), f === c) break;
          c = f;
        }
        c !== null && o.stopPropagation();
      } else
        ch(
          e,
          t,
          o,
          null,
          r
        );
    }
  }
  function Oh(e) {
    return e = pd(e), _h(e);
  }
  var Ec = null;
  function _h(e) {
    if (Ec = null, e = lr(e), e !== null) {
      var t = s(e);
      if (t === null) e = null;
      else {
        var r = t.tag;
        if (r === 13) {
          if (e = m(t), e !== null) return e;
          e = null;
        } else if (r === 31) {
          if (e = p(t), e !== null) return e;
          e = null;
        } else if (r === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return Ec = e, null;
  }
  function db(e) {
    switch (e) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "fullscreenerror":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "resize":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (bn()) {
          case ar:
            return 2;
          case vt:
            return 8;
          case gt:
          case st:
            return 32;
          case Dt:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Dh = !1, Ba = null, qa = null, $a = null, ou = /* @__PURE__ */ new Map(), lu = /* @__PURE__ */ new Map(), Ga = [], UE = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function mb(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Ba = null;
        break;
      case "dragenter":
      case "dragleave":
        qa = null;
        break;
      case "mouseover":
      case "mouseout":
        $a = null;
        break;
      case "pointerover":
      case "pointerout":
        ou.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        lu.delete(t.pointerId);
    }
  }
  function uu(e, t, r, o, c, f) {
    return e === null || e.nativeEvent !== f ? (e = {
      blockedOn: t,
      domEventName: r,
      eventSystemFlags: o,
      nativeEvent: f,
      targetContainers: [c]
    }, t !== null && (t = Er(t), t !== null && cb(t)), e) : (e.eventSystemFlags |= o, t = e.targetContainers, c !== null && t.indexOf(c) === -1 && t.push(c), e);
  }
  function BE(e, t, r, o, c) {
    switch (t) {
      case "focusin":
        return Ba = uu(
          Ba,
          e,
          t,
          r,
          o,
          c
        ), !0;
      case "dragenter":
        return qa = uu(
          qa,
          e,
          t,
          r,
          o,
          c
        ), !0;
      case "mouseover":
        return $a = uu(
          $a,
          e,
          t,
          r,
          o,
          c
        ), !0;
      case "pointerover":
        var f = c.pointerId;
        return ou.set(
          f,
          uu(
            ou.get(f) || null,
            e,
            t,
            r,
            o,
            c
          )
        ), !0;
      case "gotpointercapture":
        return f = c.pointerId, lu.set(
          f,
          uu(
            lu.get(f) || null,
            e,
            t,
            r,
            o,
            c
          )
        ), !0;
    }
    return !1;
  }
  function hb(e) {
    var t = lr(e.target);
    if (t !== null) {
      var r = s(t);
      if (r !== null) {
        if (t = r.tag, t === 13) {
          if (t = m(r), t !== null) {
            e.blockedOn = t, Sr(e.priority, function() {
              fb(r);
            });
            return;
          }
        } else if (t === 31) {
          if (t = p(r), t !== null) {
            e.blockedOn = t, Sr(e.priority, function() {
              fb(r);
            });
            return;
          }
        } else if (t === 3 && r.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = r.tag === 3 ? r.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function xc(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var r = Oh(e.nativeEvent);
      if (r === null) {
        r = e.nativeEvent;
        var o = new r.constructor(
          r.type,
          r
        );
        hd = o, r.target.dispatchEvent(o), hd = null;
      } else
        return t = Er(r), t !== null && cb(t), e.blockedOn = r, !1;
      t.shift();
    }
    return !0;
  }
  function pb(e, t, r) {
    xc(e) && r.delete(t);
  }
  function qE() {
    Dh = !1, Ba !== null && xc(Ba) && (Ba = null), qa !== null && xc(qa) && (qa = null), $a !== null && xc($a) && ($a = null), ou.forEach(pb), lu.forEach(pb);
  }
  function Cc(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Dh || (Dh = !0, n.unstable_scheduleCallback(
      n.unstable_NormalPriority,
      qE
    )));
  }
  var Tc = null;
  function vb(e) {
    Tc !== e && (Tc = e, n.unstable_scheduleCallback(
      n.unstable_NormalPriority,
      function() {
        Tc === e && (Tc = null);
        for (var t = 0; t < e.length; t += 3) {
          var r = e[t], o = e[t + 1], c = e[t + 2];
          if (typeof o != "function") {
            if (_h(o || r) === null)
              continue;
            break;
          }
          var f = Er(r);
          f !== null && (e.splice(t, 3), t -= 3, mm(
            f,
            {
              pending: !0,
              data: c,
              method: r.method,
              action: o
            },
            o,
            c
          ));
        }
      }
    ));
  }
  function Ho(e) {
    function t(F) {
      return Cc(F, e);
    }
    Ba !== null && Cc(Ba, e), qa !== null && Cc(qa, e), $a !== null && Cc($a, e), ou.forEach(t), lu.forEach(t);
    for (var r = 0; r < Ga.length; r++) {
      var o = Ga[r];
      o.blockedOn === e && (o.blockedOn = null);
    }
    for (; 0 < Ga.length && (r = Ga[0], r.blockedOn === null); )
      hb(r), r.blockedOn === null && Ga.shift();
    if (r = (e.ownerDocument || e).$$reactFormReplay, r != null)
      for (o = 0; o < r.length; o += 3) {
        var c = r[o], f = r[o + 1], w = c[Qt] || null;
        if (typeof f == "function")
          w || vb(r);
        else if (w) {
          var R = null;
          if (f && f.hasAttribute("formAction")) {
            if (c = f, w = f[Qt] || null)
              R = w.formAction;
            else if (_h(c) !== null) continue;
          } else R = w.action;
          typeof R == "function" ? r[o + 1] = R : (r.splice(o, 3), o -= 3), vb(r);
        }
      }
  }
  function gb() {
    function e(f) {
      f.canIntercept && f.info === "react-transition" && f.intercept({
        handler: function() {
          return new Promise(function(w) {
            return c = w;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      c !== null && (c(), c = null), o || setTimeout(r, 20);
    }
    function r() {
      if (!o && !navigation.transition) {
        var f = navigation.currentEntry;
        f && f.url != null && navigation.navigate(f.url, {
          state: f.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var o = !1, c = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(r, 100), function() {
        o = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), c !== null && (c(), c = null);
      };
    }
  }
  function Ih(e) {
    this._internalRoot = e;
  }
  Rc.prototype.render = Ih.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(l(409));
    var r = t.current, o = Fn();
    ub(r, o, e, t, null, null);
  }, Rc.prototype.unmount = Ih.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      ub(e.current, 2, null, e, null, null), cc(), t[ya] = null;
    }
  };
  function Rc(e) {
    this._internalRoot = e;
  }
  Rc.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = or();
      e = { blockedOn: null, target: e, priority: t };
      for (var r = 0; r < Ga.length && t !== 0 && t < Ga[r].priority; r++) ;
      Ga.splice(r, 0, e), r === 0 && hb(e);
    }
  };
  var yb = a.version;
  if (yb !== "19.3.1")
    throw Error(
      l(
        527,
        yb,
        "19.3.1"
      )
    );
  ce.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(l(188)) : (e = Object.keys(e).join(","), Error(l(268, e)));
    return e = y(t), e = e !== null ? g(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var $E = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: ae,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Mc = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Mc.isDisabled && Mc.supportsFiber)
      try {
        It = Mc.inject(
          $E
        ), Nt = Mc;
      } catch {
      }
  }
  return cu.createRoot = function(e, t) {
    if (!u(e)) throw Error(l(299));
    var r = !1, o = "", c = ly, f = uy, w = sy;
    return t != null && (t.unstable_strictMode === !0 && (r = !0), t.identifierPrefix !== void 0 && (o = t.identifierPrefix), t.onUncaughtError !== void 0 && (c = t.onUncaughtError), t.onCaughtError !== void 0 && (f = t.onCaughtError), t.onRecoverableError !== void 0 && (w = t.onRecoverableError)), t = ob(
      e,
      1,
      !1,
      null,
      null,
      r,
      o,
      null,
      c,
      f,
      w,
      gb
    ), e[ya] = t.current, sh(e), new Ih(t);
  }, cu.hydrateRoot = function(e, t, r) {
    if (!u(e)) throw Error(l(299));
    var o = !1, c = "", f = ly, w = uy, R = sy, F = null;
    return r != null && (r.unstable_strictMode === !0 && (o = !0), r.identifierPrefix !== void 0 && (c = r.identifierPrefix), r.onUncaughtError !== void 0 && (f = r.onUncaughtError), r.onCaughtError !== void 0 && (w = r.onCaughtError), r.onRecoverableError !== void 0 && (R = r.onRecoverableError), r.formState !== void 0 && (F = r.formState)), t = ob(
      e,
      1,
      !0,
      t,
      r ?? null,
      o,
      c,
      F,
      f,
      w,
      R,
      gb
    ), t.context = lb(null), r = t.current, o = Fn(), o = Fe(o), c = Oa(o), c.callback = null, _a(r, c, o), r = o, t.current.lanes = r, wr(t, r), zr(t), e[ya] = t.current, sh(e), new Rc(t);
  }, cu.version = "19.3.1", cu;
}
var Ab;
function rx() {
  if (Ab) return Lh.exports;
  Ab = 1;
  function n() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (a) {
        console.error(a);
      }
  }
  return n(), Lh.exports = nx(), Lh.exports;
}
var ax = rx(), d = Z0();
const pe = /* @__PURE__ */ XE(d);
function Pi(n) {
  return !!n;
}
function Nb() {
  return ["NOD", "E_EN", "V"].join("");
}
var Ob = () => ["e", "nv"].join(""), vr = () => {
  const n = typeof window < "u" && window.remotion_isPlayer, a = typeof window < "u" && typeof window.process < "u" && typeof window.process.env < "u" && (window.process[Ob()][Nb()] === "test" || window.process[Ob()][Nb()] === "production" && typeof window < "u" && typeof window.remotion_puppeteerTimeout < "u"), i = typeof window < "u" && window.remotion_isStudio, l = typeof window < "u" && window.remotion_isReadOnlyStudio;
  return {
    isStudio: i,
    isRendering: a,
    isPlayer: n,
    isReadOnlyStudio: l,
    isClientSideRendering: !1
  };
}, uf = "remotion-date:", Pu = "remotion-file:", X2 = ({
  data: n,
  indent: a,
  staticBase: i
}) => {
  let l = !1, u = !1, s = !1, m = !1;
  try {
    return { serializedString: JSON.stringify(n, function(h, y) {
      const g = this[h];
      return g instanceof Date ? (l = !0, `${uf}${g.toISOString()}`) : g instanceof Map ? (s = !0, y) : g instanceof Set ? (m = !0, y) : typeof g == "string" && i !== null && i !== "" && g.startsWith(i) ? (u = !0, `${Pu}${g.replace(i + "/", "")}`) : y;
    }, a), customDateUsed: l, customFileUsed: u, mapUsed: s, setUsed: m };
  } catch (p) {
    throw new Error("Could not serialize the passed input props to JSON: " + p.message);
  }
}, Q2 = (n) => {
  var u;
  const a = n.replace(Pu, "");
  let i = a;
  try {
    i = a.split("/").map(decodeURIComponent).join("/");
  } catch {
  }
  const l = (u = window.remotion_staticFiles) == null ? void 0 : u.find((s) => s.name === i);
  return l ? l.src : `${window.remotion_staticBase}/${a}`;
}, W0 = (n) => JSON.parse(n, (a, i) => typeof i == "string" && i.startsWith(uf) ? new Date(i.replace(uf, "")) : typeof i == "string" && i.startsWith(Pu) ? Q2(i) : i), ix = (n) => W0(X2({
  data: n,
  indent: 2,
  staticBase: window.remotion_staticBase
}).serializedString), c0 = (n) => vr().isStudio ? ix(n) : n, J0 = (n, a, i) => {
  if (n != null) {
    if (typeof n != "object")
      throw new Error(`"${a}" must be an object, but you passed a value of type ${typeof n}`);
    if (Array.isArray(n))
      throw new Error(`"${a}" must be an object, an array was passed ${i ? `for composition "${i}"` : ""}`);
  }
};
function Li(n, a, i) {
  if (typeof n != "number")
    throw new Error(`The "${a}" prop ${i} must be a number, but you passed a value of type ${typeof n}`);
  if (isNaN(n))
    throw new TypeError(`The "${a}" prop ${i} must not be NaN, but is NaN.`);
  if (!Number.isFinite(n))
    throw new TypeError(`The "${a}" prop ${i} must be finite, but is ${n}.`);
  if (n % 1 !== 0)
    throw new TypeError(`The "${a}" prop ${i} must be an integer, but is ${n}.`);
  if (n <= 0)
    throw new TypeError(`The "${a}" prop ${i} must be positive, but got ${n}.`);
}
function ti(n, a) {
  const { allowFloats: i, component: l } = a;
  if (typeof n > "u")
    throw new Error(`The "durationInFrames" prop ${l} is missing.`);
  if (typeof n != "number")
    throw new Error(`The "durationInFrames" prop ${l} must be a number, but you passed a value of type ${typeof n}`);
  if (n <= 0)
    throw new TypeError(`The "durationInFrames" prop ${l} must be positive, but got ${n}.`);
  if (!Number.isFinite(n))
    throw new TypeError(`The "durationInFrames" prop ${l} must be finite, but got ${n}.`);
  if (!i && n % 1 !== 0)
    throw new TypeError(`The "durationInFrames" prop ${l} must be an integer, but got ${n}.`);
}
function Vu(n, a, i) {
  if (typeof n != "number")
    throw new Error(`"fps" must be a number, but you passed a value of type ${typeof n} ${a}`);
  if (!Number.isFinite(n))
    throw new Error(`"fps" must be a finite, but you passed ${n} ${a}`);
  if (isNaN(n))
    throw new Error(`"fps" must not be NaN, but got ${n} ${a}`);
  if (n <= 0)
    throw new TypeError(`"fps" must be positive, but got ${n} ${a}`);
  if (i && n > 50)
    throw new TypeError("The FPS for a GIF cannot be higher than 50. Use the --every-nth-frame option to lower the FPS: https://remotion.dev/docs/render-as-gif");
}
var Z2 = "The delayRender was called:", W2 = "Retries left: ", J2 = "- Rendering the frame will be retried.", ew = "handle was cleared after", tw = !1, Hu = (n) => n ?? tw, nw = 0, ox = 2, lx = (n) => {
  if (typeof n != "number" || !Number.isFinite(n) || n < 0)
    throw new TypeError(`defaultPremountInSeconds must be a finite, non-negative number, but got ${String(n)}.`);
}, ll = 1 / 0, ux = {
  captions: {
    type: "remotion-captions",
    default: void 0,
    description: "Captions",
    keyframable: !1
  }
}, tr = {
  "style.transformOrigin": {
    type: "transform-origin",
    step: 1,
    default: "50% 50%",
    description: "Origin"
  },
  "style.translate": {
    type: "translate",
    step: 1,
    default: "0px 0px",
    description: "Offset"
  },
  "style.scale": {
    type: "scale",
    max: 100,
    step: 0.01,
    default: 1,
    description: "Scale",
    defaultKeyframeOutput: "perceptual-scale"
  },
  "style.rotate": {
    type: "rotation-css",
    step: 1,
    default: "0deg",
    description: "Rotation"
  },
  "style.opacity": {
    type: "number",
    min: 0,
    max: 1,
    step: 0.01,
    default: 1,
    description: "Opacity",
    hiddenFromList: !1
  }
}, sx = tr, Uu = {
  "style.color": {
    type: "color",
    default: void 0,
    description: "Color"
  },
  "style.fontFamily": {
    type: "font-family",
    default: void 0,
    description: "Font family",
    keyframable: !1
  },
  "style.fontSize": {
    type: "number",
    default: void 0,
    min: 0,
    step: 1,
    description: "Font size",
    hiddenFromList: !1
  },
  "style.lineHeight": {
    type: "number",
    default: void 0,
    min: 0,
    step: 0.05,
    description: "Line height",
    hiddenFromList: !1
  },
  "style.fontWeight": {
    type: "font-weight",
    default: 400,
    description: "Font weight"
  },
  "style.fontStyle": {
    type: "enum",
    default: "normal",
    description: "Font style",
    variants: {
      normal: {},
      italic: {},
      oblique: {}
    }
  },
  "style.textAlign": {
    type: "enum",
    default: "left",
    description: "Text align",
    variants: {
      left: {},
      center: {},
      right: {},
      justify: {},
      start: {},
      end: {}
    }
  },
  "style.letterSpacing": {
    type: "number",
    default: void 0,
    step: 0.1,
    description: "Letter spacing",
    hiddenFromList: !1
  }
}, sa = {
  "style.borderWidth": {
    type: "number",
    default: void 0,
    min: 0,
    step: 1,
    description: "Border width",
    hiddenFromList: !1
  },
  "style.borderStyle": {
    type: "enum",
    default: "none",
    description: "Border style",
    variants: {
      none: {},
      hidden: {},
      solid: {},
      dashed: {},
      dotted: {},
      double: {},
      groove: {},
      ridge: {},
      inset: {},
      outset: {}
    }
  },
  "style.borderColor": {
    type: "color",
    default: void 0,
    description: "Border color"
  }
}, ca = {
  "style.borderRadius": {
    type: "number",
    default: 0,
    min: 0,
    step: 1,
    description: "Border radius",
    hiddenFromList: !1,
    keyframable: !0
  },
  "style.borderTopLeftRadius": {
    type: "number",
    default: 0,
    min: 0,
    step: 1,
    description: "Top left radius",
    hiddenFromList: !1
  },
  "style.borderTopRightRadius": {
    type: "number",
    default: 0,
    min: 0,
    step: 1,
    description: "Top right radius",
    hiddenFromList: !1
  },
  "style.borderBottomRightRadius": {
    type: "number",
    default: 0,
    min: 0,
    step: 1,
    description: "Bottom right radius",
    hiddenFromList: !1
  },
  "style.borderBottomLeftRadius": {
    type: "number",
    default: 0,
    min: 0,
    step: 1,
    description: "Bottom left radius",
    hiddenFromList: !1
  }
}, fa = {
  "style.backgroundColor": {
    type: "color",
    default: "transparent",
    description: "Color"
  }
}, cx = {
  color: {
    type: "color",
    default: void 0,
    description: "Current color"
  }
}, ep = {
  ...cx,
  stroke: {
    type: "color",
    default: "none",
    description: "Stroke"
  },
  strokeWidth: {
    type: "number",
    default: 1,
    description: "Stroke width",
    min: 0,
    step: 1,
    hiddenFromList: !1
  }
}, xf = {
  fill: {
    type: "color",
    default: void 0,
    description: "Fill"
  },
  ...ep
}, Cf = {
  children: {
    type: "string",
    default: "",
    description: "Text",
    keyframable: !1
  }
}, tp = {
  premountFor: {
    type: "number",
    default: void 0,
    description: "Premount For",
    min: 0,
    step: 1,
    hiddenFromList: !1,
    keyframable: !1
  },
  postmountFor: {
    type: "number",
    default: 0,
    min: 0,
    step: 1,
    hiddenFromList: !0,
    keyframable: !1
  }
}, fx = {
  ...tp
}, da = {
  cropLeft: {
    type: "number",
    default: 0,
    description: "Crop left",
    min: 0,
    max: 1,
    step: 0.01,
    hiddenFromList: !1,
    keyframable: !0
  },
  cropRight: {
    type: "number",
    default: 0,
    description: "Crop right",
    min: 0,
    max: 1,
    step: 0.01,
    hiddenFromList: !1,
    keyframable: !0
  },
  cropTop: {
    type: "number",
    default: 0,
    description: "Crop top",
    min: 0,
    max: 1,
    step: 0.01,
    hiddenFromList: !1,
    keyframable: !0
  },
  cropBottom: {
    type: "number",
    default: 0,
    description: "Crop bottom",
    min: 0,
    max: 1,
    step: 0.01,
    hiddenFromList: !1,
    keyframable: !0
  }
}, rw = da, aw = {
  ...rw,
  ...tr,
  ...fa,
  ...sa,
  ...ca
}, Tf = {
  type: "boolean",
  default: !1,
  description: "Hidden"
}, np = {
  type: "hidden"
}, Rf = {
  type: "hidden"
}, dx = (n) => ({
  name: Rf,
  ...n
}), Bu = {
  type: "number",
  default: void 0,
  min: 1,
  step: 1,
  hiddenFromList: !0
}, Mf = {
  type: "number",
  default: 0,
  step: 1,
  hiddenFromList: !0
}, Af = {
  type: "number",
  default: 0,
  min: 0,
  step: 1,
  hiddenFromList: !0
}, rp = {
  from: {
    ...Mf,
    description: "From",
    hiddenFromList: !1,
    keyframable: !1
  },
  durationInFrames: {
    ...Bu,
    description: "Duration",
    hiddenFromList: !1,
    keyframable: !1
  },
  trimBefore: {
    ...Af,
    description: "Trim before",
    hiddenFromList: !1,
    keyframable: !1
  }
}, mx = {
  type: "number",
  default: void 0,
  min: 1,
  step: 1,
  hiddenFromList: !0
}, hx = {
  type: "boolean",
  default: !1,
  description: "Loop",
  keyframable: !1
}, Nf = {
  type: "number",
  default: null,
  step: 1,
  hiddenFromList: !0
}, iw = {
  type: "number",
  default: 1,
  min: 0.01,
  step: 0.1,
  description: "Playback rate",
  hiddenFromList: !1,
  keyframable: !1
}, ma = {
  durationInFrames: Bu,
  from: Mf,
  trimBefore: Af,
  playbackRate: iw,
  freeze: Nf,
  hidden: Tf,
  name: Rf,
  showInTimeline: np
}, ow = {
  durationInFrames: Bu,
  from: Mf,
  trimBefore: Af,
  freeze: Nf,
  hidden: Tf,
  name: Rf,
  showInTimeline: np
}, Ja = {
  ...ma,
  layout: {
    type: "enum",
    default: "absolute-fill",
    description: "Layout",
    variants: {
      "absolute-fill": aw,
      none: {}
    }
  }
}, px = {
  durationInFrames: Bu,
  trimBefore: Af,
  playbackRate: iw,
  freeze: Nf,
  hidden: Tf,
  name: Rf,
  showInTimeline: np
}, vx = {
  ...px,
  layout: Ja.layout
}, gx = {
  ...Ja,
  layout: {
    ...Ja.layout,
    default: "none"
  }
}, Za = (n, a) => {
  if (typeof n == "number")
    return n;
  if (n.type === "literal")
    return n.value;
  if (n.type === "binary") {
    const l = Za(n.left, a), u = Za(n.right, a);
    switch (n.operator) {
      case "+":
        return l + u;
      case "-":
        return l - u;
      case "*":
        return l * u;
      case "/":
        return l / u;
      default:
        throw new Error("Unknown source expression operator");
    }
  }
  const i = n.binding.type === "constant" ? n.binding.value : (a == null ? void 0 : a[n.binding.field]) ?? NaN;
  return n.type === "video-config-multiplication" ? i * n.multiplier : n.type === "video-config-subtraction" ? i - n.subtrahend : i;
}, _b = /* @__PURE__ */ new WeakMap(), qu = (n, a) => {
  const i = a === null ? "" : `${a.durationInFrames}:${a.fps}:${a.width}:${a.height}`, l = _b.get(n) ?? /* @__PURE__ */ new Map(), u = l.get(i);
  if (u)
    return u;
  const s = Object.fromEntries(Object.entries(n).map(([m, p]) => {
    if (p.status === "computed")
      return [m, p];
    const h = p.keyframeDisplayOffsetAdjustment === null ? null : Za(p.keyframeDisplayOffsetAdjustment, a), y = Za(p.keyframePlaybackRateAdjustment ?? 1, a);
    if (h !== null && !Number.isFinite(h) || !Number.isFinite(y) || y <= 0)
      return [m, { status: "computed" }];
    const g = {
      keyframeDisplayOffsetAdjustment: h,
      ...p.keyframePlaybackRateAdjustment === void 0 ? {} : { keyframePlaybackRateAdjustment: y }
    };
    if (p.status === "static") {
      const b = p.numericExpression === void 0 ? p.codeValue : Za(p.numericExpression, a);
      return [
        m,
        p.numericExpression !== void 0 && !Number.isFinite(b) ? { status: "computed" } : { ...p, ...g, codeValue: b }
      ];
    }
    const v = p.keyframes.map((b) => ({
      ...b,
      frame: Za(b.frame, a)
    }));
    return v.some((b, S) => !Number.isFinite(b.frame) || S > 0 && b.frame <= v[S - 1].frame) ? [m, { status: "computed" }] : [m, { ...p, ...g, keyframes: v }];
  }));
  return l.set(i, s), l.size > 8 && l.delete(l.keys().next().value), _b.set(n, l), s;
}, yx = 4, bx = 1e-3, wx = 1e-7, Sx = 10, wu = 11, Ac = 1 / (wu - 1), Ex = typeof Float32Array == "function";
function lw(n, a) {
  return 1 - 3 * a + 3 * n;
}
function uw(n, a) {
  return 3 * a - 6 * n;
}
function sw(n) {
  return 3 * n;
}
function sf(n, a, i) {
  return ((lw(a, i) * n + uw(a, i)) * n + sw(a)) * n;
}
function cw(n, a, i) {
  return 3 * lw(a, i) * n * n + 2 * uw(a, i) * n + sw(a);
}
function xx({
  aX: n,
  _aA: a,
  _aB: i,
  mX1: l,
  mX2: u
}) {
  let s, m, p = 0, h = a, y = i;
  do
    m = h + (y - h) / 2, s = sf(m, l, u) - n, s > 0 ? y = m : h = m;
  while (Math.abs(s) > wx && ++p < Sx);
  return m;
}
function Cx(n, a, i, l) {
  let u = a;
  for (let s = 0; s < yx; ++s) {
    const m = cw(u, i, l);
    if (m === 0)
      return u;
    const p = sf(u, i, l) - n;
    u -= p / m;
  }
  return u;
}
function fw(n, a, i, l) {
  if (!(n >= 0 && n <= 1 && i >= 0 && i <= 1))
    throw new Error("bezier x values must be in [0, 1] range");
  const u = Ex ? new Float32Array(wu) : new Array(wu);
  if (n !== a || i !== l)
    for (let m = 0; m < wu; ++m)
      u[m] = sf(m * Ac, n, i);
  function s(m) {
    let p = 0, h = 1;
    const y = wu - 1;
    for (; h !== y && u[h] <= m; ++h)
      p += Ac;
    --h;
    const g = (m - u[h]) / (u[h + 1] - u[h]), v = p + g * Ac, b = cw(v, n, i);
    return b >= bx ? Cx(m, v, n, i) : b === 0 ? v : xx({
      aX: m,
      _aA: p,
      _aB: p + Ac,
      mX1: n,
      mX2: i
    });
  }
  return function(m) {
    const p = Math.min(1, Math.max(0, m));
    return n === a && i === l ? p : p === 0 ? 0 : p === 1 ? 1 : sf(s(p), a, l);
  };
}
var qc = (n) => Math.round(n * 1e6) / 1e6, Tx = /* @__PURE__ */ new Set(["deg", "rad", "grad", "turn"]), dw = /* @__PURE__ */ new Set([
  "%",
  "cap",
  "ch",
  "cm",
  "cqb",
  "cqh",
  "cqi",
  "cqmax",
  "cqmin",
  "cqw",
  "dvh",
  "dvw",
  "em",
  "ex",
  "ic",
  "in",
  "lh",
  "lvh",
  "lvw",
  "mm",
  "pc",
  "pt",
  "px",
  "q",
  "rem",
  "rlh",
  "svh",
  "svw",
  "vb",
  "vh",
  "vi",
  "vmax",
  "vmin",
  "vw"
]), Of = /^([+-]?(?:\d+\.?\d*|\.\d+))([a-zA-Z%]+)?$/, f0 = /* @__PURE__ */ new Set([
  "left",
  "center",
  "right",
  "top",
  "bottom"
]), Wo = (n) => n === "left" ? [{ axis: "x", value: { value: 0, unit: "%" } }] : n === "right" ? [{ axis: "x", value: { value: 100, unit: "%" } }] : n === "top" ? [{ axis: "y", value: { value: 0, unit: "%" } }] : n === "bottom" ? [{ axis: "y", value: { value: 100, unit: "%" } }] : [
  { axis: "x", value: { value: 50, unit: "%" } },
  { axis: "y", value: { value: 50, unit: "%" } }
], fu = { value: 50, unit: "%" }, Uo = (n) => String(qc(n));
class ap extends TypeError {
}
var d0 = (n, a) => {
  const i = Of.exec(n);
  if (i === null)
    throw new ap(`Cannot interpolate "${a}" because "${n}" is not a supported scale, translate, or rotate value`);
  const l = i[2] ?? null, u = Number(i[1]);
  if (!Number.isFinite(u))
    throw new TypeError(`Cannot interpolate "${a}" because "${n}" is not finite`);
  if (l === null)
    return { kind: "scale", value: u, unit: null };
  if (Tx.has(l))
    return { kind: "rotate", value: u, unit: l };
  if (dw.has(l))
    return { kind: "translate", value: u, unit: l };
  throw new TypeError(`Cannot interpolate "${a}" because "${l}" is not a supported translate or rotate unit`);
}, mw = ({
  component: n,
  value: a,
  allowPercentage: i
}) => {
  const l = Of.exec(n);
  if (l === null)
    throw new TypeError(`Cannot interpolate "${a}" because "${n}" is not a supported transform-origin ${i ? "length-percentage" : "z length"}`);
  const u = l[2] ?? null, s = Number(l[1]);
  if (!Number.isFinite(s))
    throw new TypeError(`Cannot interpolate "${a}" because "${n}" is not finite`);
  if (u === null || !dw.has(u) || !i && u === "%")
    throw new TypeError(`Cannot interpolate "${a}" because "${n}" is not a supported transform-origin ${i ? "length-percentage" : "z length"}`);
  return { value: s, unit: u };
}, Vh = (n, a) => {
  const i = n.toLowerCase();
  return f0.has(i) ? { type: "keyword", keyword: i } : {
    type: "length-percentage",
    parsed: mw({
      component: n,
      value: a,
      allowPercentage: !0
    })
  };
}, Rx = (n, a, i) => {
  const l = [];
  for (const u of Wo(n))
    for (const s of Wo(a))
      u.axis !== s.axis && l.push(u.axis === "x" ? [u.value, s.value] : [s.value, u.value]);
  if (l.length === 0)
    throw new TypeError(`Cannot interpolate "${i}" because "${n} ${a}" is not a valid transform-origin keyword pair`);
  return l[0];
}, Mx = (n, a) => {
  if (n.length === 1) {
    const p = Vh(n[0], a);
    return p.type === "length-percentage" ? [p.parsed, fu] : p.keyword === "top" || p.keyword === "bottom" ? [
      fu,
      Wo(p.keyword)[0].value
    ] : [
      Wo(p.keyword)[0].value,
      fu
    ];
  }
  const i = Vh(n[0], a), l = Vh(n[1], a);
  if (i.type === "length-percentage" && l.type === "length-percentage")
    return [i.parsed, l.parsed];
  if (i.type === "keyword" && l.type === "keyword")
    return Rx(i.keyword, l.keyword, a);
  const u = i.type === "keyword" ? i : l.type === "keyword" ? l : null, s = i.type === "length-percentage" ? i.parsed : l.type === "length-percentage" ? l.parsed : null;
  if (u === null || s === null)
    throw new Error("Expected a keyword and a length-percentage value");
  const m = i.type === "keyword";
  if (u.keyword === "left" || u.keyword === "right") {
    if (!m)
      throw new TypeError(`Cannot interpolate "${a}" because horizontal transform-origin keywords must come before a length-percentage value`);
    return [Wo(u.keyword)[0].value, s];
  }
  return u.keyword === "top" || u.keyword === "bottom" ? [s, Wo(u.keyword)[0].value] : m ? [fu, s] : [s, fu];
}, Db = (n, a) => {
  const [i, l] = Mx(a.slice(0, 2), n), u = a[2] === void 0 ? { value: 0, unit: null } : mw({
    component: a[2],
    value: n,
    allowPercentage: !1
  });
  return {
    kind: "translate",
    values: [i.value, l.value, u.value, 0],
    units: [i.unit, l.unit, u.unit, null],
    dimensions: a[2] === void 0 ? 2 : 3,
    axisRotation: !1
  };
}, Ax = (n) => {
  const a = n.trim().split(/\s+/), i = a.length === 2 ? a[0].toLowerCase() : null;
  if (i === "x" || i === "y" || i === "z") {
    const s = d0(a[1], n);
    return s.kind !== "rotate" ? null : {
      kind: "rotate",
      values: i === "x" ? [1, 0, 0, s.value] : i === "y" ? [0, 1, 0, s.value] : [0, 0, 1, s.value],
      units: [null, null, null, s.unit],
      dimensions: 4,
      axisRotation: !0
    };
  }
  if (a.length !== 4)
    return null;
  const l = a.slice(0, 3).map(Number);
  if (!l.every(Number.isFinite))
    return null;
  const u = d0(a[3], n);
  return u.kind !== "rotate" ? null : {
    kind: "rotate",
    values: [l[0], l[1], l[2], u.value],
    units: [null, null, null, u.unit],
    dimensions: 4,
    axisRotation: !0
  };
}, hw = (n, a) => {
  var m, p, h, y, g, v;
  if (typeof n == "number") {
    if (!Number.isFinite(n))
      throw new Error(`outputRange must contain only finite numbers, but got [${n}]`);
    return {
      kind: "scale",
      values: [n, n, 1, 0],
      units: [null, null, null, null],
      dimensions: 1,
      axisRotation: !1
    };
  }
  if (a === "transform-origin") {
    const b = n.trim().split(/\s+/);
    if (b.length < 1 || b.length > 3 || b[0] === "")
      throw new TypeError(`String outputRange values must contain 1 to 3 components, but got "${n}"`);
    return Db(n, b);
  }
  const i = Ax(n);
  if (i !== null) {
    if (a !== void 0 && a !== "rotate")
      throw new TypeError(`Cannot interpolate "${n}" as ${a} because it is a rotate value`);
    return i;
  }
  const l = n.trim().split(/\s+/);
  if (l.length < 1 || l.length > 3 || l[0] === "") {
    const b = a === void 0 && l.some((S) => !Of.test(S) && !f0.has(S.toLowerCase())) ? ap : TypeError;
    throw new b(`String outputRange values must contain 1 to 3 components, but got "${n}"`);
  }
  if (l.some((b) => f0.has(b.toLowerCase()))) {
    if (a !== void 0)
      throw new TypeError(`Cannot interpolate "${n}" as ${a} because it is a transform-origin value`);
    return Db(n, l);
  }
  const u = l.map((b) => d0(b, n)), [{ kind: s }] = u;
  for (const b of u)
    if (b.kind !== s)
      throw new TypeError(`Cannot interpolate "${n}" because it mixes ${s} and ${b.kind} values`);
  if (a !== void 0 && a !== s)
    throw new TypeError(`Cannot interpolate "${n}" as ${a} because it is a ${s} value`);
  if (s === "scale") {
    const b = u[0].value, S = ((m = u[1]) == null ? void 0 : m.value) ?? b, C = ((p = u[2]) == null ? void 0 : p.value) ?? 1;
    return {
      kind: s,
      values: [b, S, C, 0],
      units: [null, null, null, null],
      dimensions: u.length,
      axisRotation: !1
    };
  }
  return {
    kind: s,
    values: [u[0].value, ((h = u[1]) == null ? void 0 : h.value) ?? 0, ((y = u[2]) == null ? void 0 : y.value) ?? 0, 0],
    units: [
      u[0].unit,
      ((g = u[1]) == null ? void 0 : g.unit) ?? null,
      ((v = u[2]) == null ? void 0 : v.unit) ?? null,
      null
    ],
    dimensions: u.length,
    axisRotation: !1
  };
}, Nx = ({
  kind: n,
  values: a,
  units: i,
  dimensions: l,
  axisRotation: u
}) => u ? `${Uo(a[0])} ${Uo(a[1])} ${Uo(a[2])} ${Uo(a[3])}${i[3]}` : n === "scale" ? a.slice(0, l).map((s) => Uo(s)).join(" ") : a.slice(0, l).map((s, m) => `${Uo(s)}${i[m]}`).join(" "), Ib = (n) => n === 0 ? 0 : Math.sign(n) * n * n, Ox = (n) => n === 0 ? 0 : Math.sign(n) * Math.sqrt(Math.abs(n));
function _x(n, a, i, l) {
  const { extrapolateLeft: u, extrapolateRight: s, easing: m, output: p } = l;
  let h = n;
  const [y, g] = a, [v, b] = i;
  if (h < y) {
    if (u === "identity")
      return h;
    if (u === "clamp")
      h = y;
    else if (u === "wrap") {
      const S = g - y;
      h = ((h - y) % S + S) % S + y;
    }
  }
  if (h > g) {
    if (s === "identity")
      return h;
    if (s === "clamp")
      h = g;
    else if (s === "wrap") {
      const S = g - y;
      h = ((h - y) % S + S) % S + y;
    }
  }
  if (v === b)
    return v;
  if (h = (h - y) / (g - y), h = m(h), p === "perceptual-scale") {
    const S = Ib(v), C = Ib(b);
    h = Ox(h * (C - S) + S);
  } else
    h = h * (b - v) + v;
  return h;
}
function ip(n, a) {
  let i;
  for (i = 1; i < a.length - 1 && !(a[i] >= n); ++i)
    ;
  return i - 1;
}
var Dx = (n) => n, Ix = (n) => n ?? "linear", pw = (n) => n.remotionShouldExtendRight === !0, m0 = ({
  easing: n,
  segmentIndex: a
}) => n === void 0 ? Dx : typeof n == "function" ? n : n[a], zb = ({
  input: n,
  inputRange: a,
  outputRange: i,
  easing: l,
  extrapolateLeft: u,
  extrapolateRight: s,
  output: m
}) => _x(n, a, i, {
  easing: l,
  extrapolateLeft: u,
  extrapolateRight: n > a[1] && s === "clamp" && pw(l) ? "extend" : s,
  output: m
}), op = ({
  input: n,
  inputRange: a,
  options: i
}) => {
  const l = (i == null ? void 0 : i.posterize) === void 0 ? n : Math.floor(n / i.posterize) * i.posterize, u = a[0], s = a[a.length - 1];
  if (a.length === 1 || !(l < u && (i == null ? void 0 : i.extrapolateLeft) === "wrap" || l > s && (i == null ? void 0 : i.extrapolateRight) === "wrap"))
    return l;
  const m = s - u;
  return ((l - u) % m + m) % m + u;
}, $u = ({
  input: n,
  inputRange: a,
  outputRange: i,
  options: l
}) => {
  const u = Ix(l == null ? void 0 : l.output);
  if (a.length === 1)
    return i[0];
  const s = l == null ? void 0 : l.easing;
  let m = "extend";
  (l == null ? void 0 : l.extrapolateLeft) !== void 0 && (m = l.extrapolateLeft);
  let p = "extend";
  (l == null ? void 0 : l.extrapolateRight) !== void 0 && (p = l.extrapolateRight);
  const h = op({
    input: n,
    inputRange: a,
    options: l ?? null
  }), y = ip(h, a), g = m0({
    easing: s,
    segmentIndex: y
  });
  let v = zb({
    input: h,
    inputRange: [a[y], a[y + 1]],
    outputRange: [i[y], i[y + 1]],
    easing: g,
    extrapolateLeft: m,
    extrapolateRight: p,
    output: u
  });
  for (let b = 0; b < y; b++) {
    const S = m0({
      easing: s,
      segmentIndex: b
    });
    if (!pw(S))
      continue;
    const C = a[b + 1];
    if (h <= C)
      continue;
    const E = zb({
      input: h,
      inputRange: [a[b], C],
      outputRange: [i[b], i[b + 1]],
      easing: S,
      extrapolateLeft: m,
      extrapolateRight: "extend",
      output: u
    });
    v += E - i[b + 1];
  }
  return v;
}, zx = ({
  input: n,
  inputRange: a,
  outputRange: i,
  options: l,
  outputType: u
}) => {
  var C;
  const s = i.map((E) => hw(E, u)), m = s.some((E) => E.axisRotation), p = op({
    input: n,
    inputRange: a,
    options: l ?? null
  }), h = a.length === 1 ? 0 : ip(p, a), y = m ? s.map((E, A) => {
    if (E.kind !== "rotate" || E.axisRotation)
      return E;
    if (E.dimensions !== 1)
      throw new TypeError("Cannot interpolate a multi-angle rotate value with an axis rotation");
    const N = E.values[0] === 0 ? A === 0 ? s.find((T) => T.axisRotation) : A === s.length - 1 ? [...s].reverse().find((T) => T.axisRotation) : A === h ? s[A + 1] : A === h + 1 ? s[A - 1] : void 0 : void 0, M = N != null && N.axisRotation ? N.values : [0, 0, 1];
    return {
      kind: "rotate",
      values: [M[0], M[1], M[2], E.values[0]],
      units: [null, null, null, E.units[0]],
      dimensions: 4,
      axisRotation: !0
    };
  }) : s, g = (C = y[0]) == null ? void 0 : C.kind;
  if (g === void 0)
    throw new Error("outputRange must have at least 1 element");
  for (const E of y)
    if (E.kind !== g)
      throw new TypeError(`Cannot interpolate ${g} values with ${E.kind} values`);
  const v = Math.max(...y.map((E) => E.dimensions)), b = [
    null,
    null,
    null,
    null
  ];
  if (g !== "scale") {
    for (let E = 0; E < v; E++)
      if (!(m && E < 3)) {
        for (const A of y) {
          const N = A.units[E];
          if (N !== null) {
            if (b[E] === null) {
              b[E] = N;
              continue;
            }
            if (b[E] !== N)
              throw new TypeError(`Cannot interpolate ${g} values with different units on axis ${E + 1}: ${b[E]} and ${N}`);
          }
        }
        if (b[E] === null)
          throw new TypeError(`Cannot interpolate ${g} values because axis ${E + 1} has no unit`);
      }
  }
  const S = [0, 0, 0, 0];
  for (let E = 0; E < v; E++)
    S[E] = $u({
      input: n,
      inputRange: a,
      outputRange: y.map((A) => A.values[E]),
      options: l
    });
  return Nx({
    kind: g,
    values: S,
    units: b,
    dimensions: v,
    axisRotation: m
  });
}, Lx = ({
  input: n,
  inputRange: a,
  outputRange: i,
  options: l
}) => {
  const u = i.map((s) => {
    if (typeof s == "string") {
      const h = s.toLowerCase();
      if (h === "normal")
        return 400;
      if (h === "bold")
        return 700;
    }
    const m = typeof s == "string" ? Of.exec(s) : null, p = typeof s == "number" ? s : m !== null && m[2] === void 0 ? Number(m[1]) : Number.NaN;
    if (!Number.isFinite(p) || p < 1 || p > 1e3)
      throw new TypeError(`Cannot interpolate font weight "${s}". Expected "normal", "bold", or a number between 1 and 1000`);
    return p;
  });
  return $u({
    input: n,
    inputRange: a,
    outputRange: u,
    options: l
  });
}, Lb = ({
  input: n,
  inputRange: a,
  outputRange: i,
  options: l
}) => {
  if (a.length === 1)
    return i[0];
  for (let h = 0; h < a.length - 1; h++)
    if (m0({
      easing: l == null ? void 0 : l.easing,
      segmentIndex: h
    }) !== tl.step1)
      throw new TypeError(typeof i[0] == "boolean" ? "Booleans can only be interpolated using Easing.step1" : "Non-numeric strings can only be interpolated using Easing.step1");
  const u = op({
    input: n,
    inputRange: a,
    options: l ?? null
  }), s = a[0], m = a[a.length - 1];
  if (u < s) {
    if ((l == null ? void 0 : l.extrapolateLeft) === "identity")
      throw new TypeError(typeof i[0] == "boolean" ? 'extrapolateLeft: "identity" is not supported for booleans' : 'extrapolateLeft: "identity" is not supported for non-numeric strings');
    return i[0];
  }
  if (u > m) {
    if ((l == null ? void 0 : l.extrapolateRight) === "identity")
      throw new TypeError(typeof i[0] == "boolean" ? 'extrapolateRight: "identity" is not supported for booleans' : 'extrapolateRight: "identity" is not supported for non-numeric strings');
    return i[i.length - 1];
  }
  const p = ip(u, a);
  return u >= a[p + 1] ? i[p + 1] : i[p];
}, jx = (n) => {
  var i;
  const a = (i = n[0]) == null ? void 0 : i.length;
  if (a === void 0)
    throw new Error("outputRange must have at least 1 element");
  if (a === 0)
    throw new TypeError("outputRange tuples must contain at least 1 number");
  for (const l of n) {
    if (l.length !== a)
      throw new TypeError(`outputRange tuples must all have the same length, but got ${a} and ${l.length}`);
    for (const u of l)
      if (typeof u != "number" || !Number.isFinite(u))
        throw new TypeError(`outputRange tuples must contain only finite numbers, but got [${l.join(",")}]`);
  }
  return a;
}, Fx = ({
  input: n,
  inputRange: a,
  outputRange: i,
  options: l
}) => {
  const u = jx(i);
  return new Array(u).fill(!0).map((s, m) => $u({
    input: n,
    inputRange: a,
    outputRange: i.map((p) => p[m]),
    options: l
  }));
};
function kx(n) {
  for (let a = 1; a < n.length; ++a)
    if (!(n[a] > n[a - 1]))
      throw new Error(`inputRange must be strictly monotonically increasing but got [${n.join(",")}]`);
}
function jb(n, a) {
  if (a.length < 1)
    throw new Error(n + " must have at least 1 element");
  for (const i of a) {
    if (typeof i != "number")
      throw new Error(`${n} must contain only numbers`);
    if (!Number.isFinite(i))
      throw new Error(`${n} must contain only finite numbers, but got [${a.join(",")}]`);
  }
}
function Px(n, a) {
  if (n === void 0 || typeof n == "function")
    return;
  const i = a - 1;
  if (n.length !== i)
    throw new Error(`When easing is an array, it must have one entry per segment between keyframes (length inputRange.length - 1 = ${i}), but got length ${n.length}`);
  for (let l = 0; l < n.length; l++)
    if (typeof n[l] != "function")
      throw new Error(`easing[${l}] must be a function`);
}
function Vx(n) {
  if (n !== void 0 && (typeof n != "number" || !Number.isFinite(n) || n <= 0))
    throw new Error(`posterize must be a positive finite number, but got ${n}`);
}
function Hx(n) {
  if (!(n === void 0 || n === "linear" || n === "perceptual-scale"))
    throw new Error(`output must be "linear" or "perceptual-scale", but got ${String(n)}`);
}
function Ux(n) {
  if (!(n === void 0 || n === "font-weight" || n === "scale" || n === "translate" || n === "rotate" || n === "transform-origin"))
    throw new Error(`outputType must be "font-weight", "scale", "translate", "rotate", or "transform-origin", but got ${String(n)}`);
}
function ni(n, a, i, l) {
  if (typeof n > "u")
    throw new Error("input can not be undefined");
  if (typeof a > "u")
    throw new Error("inputRange can not be undefined");
  if (typeof i > "u")
    throw new Error("outputRange can not be undefined");
  if (a.length !== i.length)
    throw new Error("inputRange (" + a.length + ") and outputRange (" + i.length + ") must have the same length");
  if (jb("inputRange", a), kx(a), Px(l == null ? void 0 : l.easing, a.length), Vx(l == null ? void 0 : l.posterize), Hx(l == null ? void 0 : l.output), Ux(l == null ? void 0 : l.outputType), typeof n != "number")
    throw new TypeError("Cannot interpolate an input which is not a number");
  if (!Array.isArray(i))
    throw new Error("outputRange must contain only numbers");
  const u = l == null ? void 0 : l.outputType;
  if (i.some((m) => typeof m == "boolean")) {
    if (!i.every((m) => typeof m == "boolean"))
      throw new TypeError("Boolean outputRange must contain only booleans");
    if (u !== void 0)
      throw new TypeError("Boolean outputRange cannot use outputType");
    return Lb({
      input: n,
      inputRange: a,
      outputRange: i,
      options: l
    });
  }
  if (u === "font-weight") {
    if (!i.every((m) => typeof m == "number" || typeof m == "string"))
      throw new TypeError("Font weight outputRange must contain only numbers or strings");
    return Lx({
      input: n,
      inputRange: a,
      outputRange: i,
      options: l
    });
  }
  const s = i.some((m) => typeof m == "string");
  if (u !== void 0 && u !== "scale" && !s)
    throw new TypeError(`${u} outputRange must contain strings with the appropriate CSS units`);
  if (s) {
    if (!i.every((m) => typeof m == "string" || typeof m == "number"))
      throw new TypeError("outputRange must contain only numbers, or supported scale, translate, and rotate strings");
    try {
      return zx({
        input: n,
        inputRange: a,
        outputRange: i,
        options: l,
        outputType: u
      });
    } catch (m) {
      if (!i.every((h) => typeof h == "string") || !i.some((h) => {
        try {
          return hw(h, u), !1;
        } catch (y) {
          return y instanceof ap;
        }
      }))
        throw m;
      return Lb({
        input: n,
        inputRange: a,
        outputRange: i,
        options: l
      });
    }
  }
  if (i.every((m) => Array.isArray(m)))
    return Fx({ input: n, inputRange: a, outputRange: i, options: l });
  if (!i.every((m) => typeof m == "number"))
    throw new TypeError("outputRange must contain only numbers, numeric tuples, or supported scale, translate, and rotate strings");
  return jb("outputRange", i), $u({ input: n, inputRange: a, outputRange: i, options: l });
}
var Bx = ({
  inputRange: n,
  outputRange: a,
  options: i
}) => (ni(n[0], n, a, i), (l) => $u({ input: l, inputRange: n, outputRange: a, options: i })), vw = ({
  allowFloats: n,
  durationInFrames: a,
  frame: i
}) => {
  if (typeof i > "u")
    throw new TypeError('Argument missing for parameter "frame"');
  if (typeof i != "number")
    throw new TypeError(`Argument passed for "frame" is not a number: ${i}`);
  if (!Number.isFinite(i))
    throw new RangeError(`Frame ${i} is not finite`);
  if (i % 1 !== 0 && !n)
    throw new RangeError(`Argument for frame must be an integer, but got ${i}`);
  if (i < 0 && i < -a)
    throw new RangeError(`Cannot use frame ${i}: Duration of composition is ${a}, therefore the lowest frame that can be rendered is ${-a}`);
  if (i > a - 1)
    throw new RangeError(`Cannot use frame ${i}: Duration of composition is ${a}, therefore the highest frame that can be rendered is ${a - 1}`);
}, qx = (n) => {
  if (!(typeof n > "u")) {
    if (typeof n != "number")
      throw new TypeError(`A "duration" of a spring must be a "number" but is "${typeof n}"`);
    if (Number.isNaN(n))
      throw new TypeError('A "duration" of a spring is NaN, which it must not be');
    if (!Number.isFinite(n))
      throw new TypeError('A "duration" of a spring must be finite, but is ' + n);
    if (n <= 0)
      throw new TypeError('A "duration" of a spring must be positive, but is ' + n);
  }
}, Nc = {
  damping: 10,
  mass: 1,
  stiffness: 100,
  overshootClamping: !1
}, Hh = {};
function Fb({
  animation: n,
  now: a,
  config: i
}) {
  const { toValue: l, lastTimestamp: u, current: s, velocity: m } = n, p = Math.min(a - u, 64);
  if (i.damping <= 0)
    throw new Error("Spring damping must be greater than 0, otherwise the spring() animation will never end, causing an infinite loop.");
  const h = i.damping, y = i.mass, g = i.stiffness, v = [
    l,
    u,
    s,
    m,
    h,
    y,
    g,
    a
  ].join("-");
  if (Hh[v])
    return Hh[v];
  const b = -m, S = l - s, C = h / (2 * Math.sqrt(g * y)), E = Math.sqrt(g / y), A = E * Math.sqrt(1 - C ** 2), N = p / 1e3, M = Math.sin(A * N), T = Math.cos(A * N), I = Math.exp(-C * E * N), L = I * (M * ((b + C * E * S) / A) + S * T), O = l - L, k = C * E * L - I * (T * (b + C * E * S) - A * S * M), V = Math.exp(-E * N), q = l - V * (S + (b + E * S) * N), X = V * (b * (N * E - 1) + N * S * E * E), G = {
    toValue: l,
    prevPosition: s,
    lastTimestamp: a,
    current: C < 1 ? O : q,
    velocity: C < 1 ? k : X
  };
  return Hh[v] = G, G;
}
var Oc = {};
function gw({
  frame: n,
  fps: a,
  config: i = {}
}) {
  const s = {
    damping: i.damping ?? Nc.damping,
    mass: i.mass ?? Nc.mass,
    stiffness: i.stiffness ?? Nc.stiffness,
    overshootClamping: i.overshootClamping ?? Nc.overshootClamping
  }, m = [
    a,
    s.damping,
    s.mass,
    s.overshootClamping,
    s.stiffness
  ].join("-"), p = `${n}-${m}`;
  if (Oc[p])
    return Oc[p];
  const h = Math.max(0, n), y = Math.ceil(h) - 1, g = y >= 0 ? Oc[`${y}-${m}`] : void 0;
  let v = g ?? {
    lastTimestamp: 0,
    current: 0,
    toValue: 1,
    velocity: 0,
    prevPosition: 0
  };
  const b = h % 1, S = g ? y + 1 : 0;
  for (let C = S; C <= Math.floor(h); C++) {
    const E = C / a * 1e3;
    v = Fb({
      animation: v,
      now: E,
      config: s
    });
  }
  return b > 0 && (v = Fb({
    animation: v,
    now: h / a * 1e3,
    config: s
  })), Oc[p] = v, v;
}
var Uh = /* @__PURE__ */ new Map();
function yw({
  fps: n,
  config: a = {},
  threshold: i = 5e-3
}) {
  if (typeof i != "number")
    throw new TypeError(`threshold must be a number, got ${i} of type ${typeof i}`);
  if (i === 0)
    return 1 / 0;
  if (i === 1)
    return 0;
  if (isNaN(i))
    throw new TypeError("Threshold is NaN");
  if (!Number.isFinite(i))
    throw new TypeError("Threshold is not finite");
  if (i < 0)
    throw new TypeError("Threshold is below 0");
  const l = [
    n,
    a.damping,
    a.mass,
    a.overshootClamping,
    a.stiffness,
    i
  ].join("-");
  if (Uh.has(l))
    return Uh.get(l);
  Vu(n, "to the measureSpring() function", !1);
  let u = 0, s = 0;
  const m = () => gw({
    fps: n,
    frame: u,
    config: a
  });
  let p = m();
  const h = () => Math.abs(p.current - p.toValue);
  let y = h();
  for (; y >= i; )
    u++, p = m(), y = h();
  s = u;
  for (let g = 0; g < 20; g++)
    u++, p = m(), y = h(), y >= i && (g = 0, s = u + 1);
  return Uh.set(l, s), s;
}
function kb({
  frame: n,
  fps: a,
  config: i = {},
  from: l = 0,
  to: u = 1,
  durationInFrames: s,
  durationRestThreshold: m,
  delay: p = 0,
  reverse: h = !1
}) {
  qx(s), vw({
    frame: n,
    durationInFrames: 1 / 0,
    allowFloats: !0
  }), Vu(a, "to spring()", !1);
  const y = h || typeof s < "u", g = y ? yw({
    fps: a,
    config: i,
    threshold: m
  }) : void 0, v = y ? {
    get: () => g
  } : {
    get: () => {
      throw new Error("did not calculate natural duration, this is an error with Remotion. Please report");
    }
  }, S = (h ? (s ?? v.get()) - n : n) + (h ? p : -p), C = s === void 0 ? S : S / (s / v.get());
  if (s && S > s)
    return u;
  const E = gw({
    fps: a,
    frame: C,
    config: i
  }), A = i.overshootClamping ? Math.min(E.current, 1) : E.current;
  return l === 0 && u === 1 ? A : ni(A, [0, 1], [l, u]);
}
var Pb = (n) => Math.min(1, Math.max(0, n)), du = 30, Vb = null;
class tl {
  static step0(a) {
    return a > 0 ? 1 : 0;
  }
  static step1(a) {
    return a >= 1 ? 1 : 0;
  }
  static linear(a) {
    return a;
  }
  static ease(a) {
    return Vb ?? (Vb = tl.bezier(0.42, 0, 1, 1)), Vb(a);
  }
  static quad(a) {
    return a * a;
  }
  static cubic(a) {
    return a * a * a;
  }
  static poly(a) {
    return (i) => i ** a;
  }
  static sin(a) {
    return 1 - Math.cos(a * Math.PI / 2);
  }
  static circle(a) {
    const i = Pb(a);
    return 1 - Math.sqrt(1 - i * i);
  }
  static exp(a) {
    return 2 ** (10 * (a - 1));
  }
  static elastic(a = 1) {
    const i = a * Math.PI;
    return (l) => 1 - Math.cos(l * Math.PI / 2) ** 3 * Math.cos(l * i);
  }
  static back(a = 1.70158) {
    return (i) => i * i * ((a + 1) * i - a);
  }
  static spring({
    allowTail: a = !1,
    durationRestThreshold: i,
    ...l
  } = {}) {
    return Object.assign((s) => s <= 0 ? 0 : !a && s >= 1 ? 1 : kb(a ? {
      fps: du,
      frame: s * yw({
        fps: du,
        config: l,
        threshold: i
      }),
      config: l
    } : {
      fps: du,
      frame: s * du,
      config: l,
      durationInFrames: du,
      durationRestThreshold: i
    }), {
      remotionShouldExtendRight: a
    });
  }
  static bounce(a) {
    const i = Pb(a);
    if (i < 1 / 2.75)
      return 7.5625 * i * i;
    if (i < 2 / 2.75) {
      const u = i - 0.5454545454545454;
      return 7.5625 * u * u + 0.75;
    }
    if (i < 2.5 / 2.75) {
      const u = i - 0.8181818181818182;
      return 7.5625 * u * u + 0.9375;
    }
    const l = i - 2.625 / 2.75;
    return 7.5625 * l * l + 0.984375;
  }
  static bezier(a, i, l, u) {
    return fw(a, i, l, u);
  }
  static in(a) {
    return a;
  }
  static out(a) {
    return (i) => 1 - a(1 - i);
  }
  static inOut(a) {
    return (i) => i < 0.5 ? a(i * 2) / 2 : 1 - a((1 - i) * 2) / 2;
  }
}
var hr = "[-+]?\\d*\\.?\\d+", _c = hr + "%";
function Dc(...n) {
  return "\\(\\s*(" + n.join(")\\s*,\\s*(") + ")\\s*\\)";
}
var Ic = "(?:none|[-+]?\\d*\\.?\\d+(?:%|deg|rad|grad|turn)?)";
function mu(n) {
  return new RegExp(n + "\\(\\s*(" + Ic + ")\\s+(" + Ic + ")\\s+(" + Ic + ")(?:\\s*\\/\\s*(" + Ic + "))?\\s*\\)");
}
var gn = {
  rgb: void 0,
  rgba: void 0,
  hsl: void 0,
  hsla: void 0,
  hex3: void 0,
  hex4: void 0,
  hex5: void 0,
  hex6: void 0,
  hex8: void 0,
  oklch: void 0,
  oklab: void 0,
  lab: void 0,
  lch: void 0,
  hwb: void 0
};
function $x() {
  return gn.rgb === void 0 && (gn.rgb = new RegExp("rgb" + Dc(hr, hr, hr)), gn.rgba = new RegExp("rgba" + Dc(hr, hr, hr, hr)), gn.hsl = new RegExp("hsl" + Dc(hr, _c, _c)), gn.hsla = new RegExp("hsla" + Dc(hr, _c, _c, hr)), gn.hex3 = /^#([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/, gn.hex4 = /^#([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/, gn.hex6 = /^#([0-9a-fA-F]{6})$/, gn.hex8 = /^#([0-9a-fA-F]{8})$/, gn.oklch = mu("oklch"), gn.oklab = mu("oklab"), gn.lab = mu("lab"), gn.lch = mu("lch"), gn.hwb = mu("hwb")), gn;
}
function nl(n, a, i) {
  return i < 0 && (i += 1), i > 1 && (i -= 1), i < 1 / 6 ? n + (a - n) * 6 * i : i < 1 / 2 ? a : i < 2 / 3 ? n + (a - n) * (2 / 3 - i) * 6 : n;
}
function Hb(n, a, i) {
  const l = i < 0.5 ? i * (1 + a) : i + a - i * a, u = 2 * i - l, s = nl(u, l, n + 1 / 3), m = nl(u, l, n), p = nl(u, l, n - 1 / 3);
  return Math.round(s * 255) << 24 | Math.round(m * 255) << 16 | Math.round(p * 255) << 8;
}
function Bo(n) {
  const a = Math.round(Number.parseFloat(n));
  return a < 0 ? 0 : a > 255 ? 255 : a;
}
function Ub(n) {
  return (Number.parseFloat(n) % 360 + 360) % 360 / 360;
}
function Bb(n) {
  const a = Number.parseFloat(n);
  return a < 0 ? 0 : a > 1 ? 255 : Math.round(a * 255);
}
function zc(n) {
  const a = Number.parseFloat(n);
  return a < 0 ? 0 : a > 100 ? 1 : a / 100;
}
function Qn(n, a) {
  return n === "none" ? 0 : n.endsWith("%") ? Number.parseFloat(n) / 100 * a : Number.parseFloat(n);
}
function Bh(n) {
  if (n === "none")
    return 0;
  let a = Number.parseFloat(n);
  n.endsWith("grad") ? a *= 0.9 : n.endsWith("rad") ? a = a * 180 / Math.PI : n.endsWith("turn") && (a *= 360);
  const i = a % 360;
  return i < 0 ? (i + 360) % 360 : i;
}
function hu(n) {
  return n === void 0 || n === "none" ? 1 : n.endsWith("%") ? Math.max(0, Math.min(1, Number.parseFloat(n) / 100)) : Math.max(0, Math.min(1, Number.parseFloat(n)));
}
function rl(n) {
  return n <= 31308e-7 ? 12.92 * n : 1.055 * n ** (1 / 2.4) - 0.055;
}
function Lc(n) {
  return Math.max(0, Math.min(1, n));
}
function pu(n, a, i, l) {
  const u = Math.round(Lc(n) * 255), s = Math.round(Lc(a) * 255), m = Math.round(Lc(i) * 255), p = Math.round(Lc(l) * 255);
  return (u << 24 | s << 16 | m << 8 | p) >>> 0;
}
function qb(n, a, i) {
  const l = n + 0.3963377774 * a + 0.2158037573 * i, u = n - 0.1055613458 * a - 0.0638541728 * i, s = n - 0.0894841775 * a - 1.291485548 * i, m = l * l * l, p = u * u * u, h = s * s * s, y = 4.0767416621 * m - 3.3077115913 * p + 0.2309699292 * h, g = -1.2684380046 * m + 2.6097574011 * p - 0.3413193965 * h, v = -0.0041960863 * m - 0.7034186147 * p + 1.707614701 * h;
  return [rl(y), rl(g), rl(v)];
}
function $b(n, a, i) {
  const l = 0.008856451679035631, u = 24389 / 27, s = 0.95047, m = 1, p = 1.08883, h = (n + 16) / 116, y = a / 500 + h, g = h - i / 200, v = y * y * y, b = g * g * g, S = v > l ? v : (116 * y - 16) / u, C = n > u * l ? ((n + 16) / 116) ** 3 : n / u, E = b > l ? b : (116 * g - 16) / u, A = S * s, N = C * m, M = E * p, T = 3.2404542 * A - 1.5371385 * N - 0.4985314 * M, I = -0.969266 * A + 1.8760108 * N + 0.041556 * M, L = 0.0556434 * A - 0.2040259 * N + 1.0572252 * M;
  return [rl(T), rl(I), rl(L)];
}
function Gx(n, a, i) {
  if (a + i >= 1) {
    const y = a / (a + i);
    return [y, y, y];
  }
  const l = 1, u = 0, s = nl(u, l, n + 1 / 3), m = nl(u, l, n), p = nl(u, l, n - 1 / 3), h = 1 - a - i;
  return [s * h + a, m * h + a, p * h + a];
}
var h0 = {
  transparent: 0,
  aliceblue: 4042850303,
  antiquewhite: 4209760255,
  aqua: 16777215,
  aquamarine: 2147472639,
  azure: 4043309055,
  beige: 4126530815,
  bisque: 4293182719,
  black: 255,
  blanchedalmond: 4293643775,
  blue: 65535,
  blueviolet: 2318131967,
  brown: 2771004159,
  burlywood: 3736635391,
  burntsienna: 3934150143,
  cadetblue: 1604231423,
  chartreuse: 2147418367,
  chocolate: 3530104575,
  coral: 4286533887,
  cornflowerblue: 1687547391,
  cornsilk: 4294499583,
  crimson: 3692313855,
  cyan: 16777215,
  darkblue: 35839,
  darkcyan: 9145343,
  darkgoldenrod: 3095792639,
  darkgray: 2846468607,
  darkgreen: 6553855,
  darkgrey: 2846468607,
  darkkhaki: 3182914559,
  darkmagenta: 2332068863,
  darkolivegreen: 1433087999,
  darkorange: 4287365375,
  darkorchid: 2570243327,
  darkred: 2332033279,
  darksalmon: 3918953215,
  darkseagreen: 2411499519,
  darkslateblue: 1211993087,
  darkslategray: 793726975,
  darkslategrey: 793726975,
  darkturquoise: 13554175,
  darkviolet: 2483082239,
  deeppink: 4279538687,
  deepskyblue: 12582911,
  dimgray: 1768516095,
  dimgrey: 1768516095,
  dodgerblue: 512819199,
  firebrick: 2988581631,
  floralwhite: 4294635775,
  forestgreen: 579543807,
  fuchsia: 4278255615,
  gainsboro: 3705462015,
  ghostwhite: 4177068031,
  gold: 4292280575,
  goldenrod: 3668254975,
  gray: 2155905279,
  green: 8388863,
  greenyellow: 2919182335,
  grey: 2155905279,
  honeydew: 4043305215,
  hotpink: 4285117695,
  indianred: 3445382399,
  indigo: 1258324735,
  ivory: 4294963455,
  khaki: 4041641215,
  lavender: 3873897215,
  lavenderblush: 4293981695,
  lawngreen: 2096890111,
  lemonchiffon: 4294626815,
  lightblue: 2916673279,
  lightcoral: 4034953471,
  lightcyan: 3774873599,
  lightgoldenrodyellow: 4210742015,
  lightgray: 3553874943,
  lightgreen: 2431553791,
  lightgrey: 3553874943,
  lightpink: 4290167295,
  lightsalmon: 4288707327,
  lightseagreen: 548580095,
  lightskyblue: 2278488831,
  lightslategray: 2005441023,
  lightslategrey: 2005441023,
  lightsteelblue: 2965692159,
  lightyellow: 4294959359,
  lime: 16711935,
  limegreen: 852308735,
  linen: 4210091775,
  magenta: 4278255615,
  maroon: 2147483903,
  mediumaquamarine: 1724754687,
  mediumblue: 52735,
  mediumorchid: 3126187007,
  mediumpurple: 2473647103,
  mediumseagreen: 1018393087,
  mediumslateblue: 2070474495,
  mediumspringgreen: 16423679,
  mediumturquoise: 1221709055,
  mediumvioletred: 3340076543,
  midnightblue: 421097727,
  mintcream: 4127193855,
  mistyrose: 4293190143,
  moccasin: 4293178879,
  navajowhite: 4292783615,
  navy: 33023,
  oldlace: 4260751103,
  olive: 2155872511,
  olivedrab: 1804477439,
  orange: 4289003775,
  orangered: 4282712319,
  orchid: 3664828159,
  palegoldenrod: 4008225535,
  palegreen: 2566625535,
  paleturquoise: 2951671551,
  palevioletred: 3681588223,
  papayawhip: 4293907967,
  peachpuff: 4292524543,
  peru: 3448061951,
  pink: 4290825215,
  plum: 3718307327,
  powderblue: 2967529215,
  purple: 2147516671,
  rebeccapurple: 1714657791,
  red: 4278190335,
  rosybrown: 3163525119,
  royalblue: 1097458175,
  saddlebrown: 2336560127,
  salmon: 4202722047,
  sandybrown: 4104413439,
  seagreen: 780883967,
  seashell: 4294307583,
  sienna: 2689740287,
  silver: 3233857791,
  skyblue: 2278484991,
  slateblue: 1784335871,
  slategray: 1887473919,
  slategrey: 1887473919,
  snow: 4294638335,
  springgreen: 16744447,
  steelblue: 1182971135,
  tan: 3535047935,
  teal: 8421631,
  thistle: 3636451583,
  tomato: 4284696575,
  turquoise: 1088475391,
  violet: 4001558271,
  wheat: 4125012991,
  white: 4294967295,
  whitesmoke: 4126537215,
  yellow: 4294902015,
  yellowgreen: 2597139199
};
function Yx(n) {
  const a = $x();
  let i;
  if (a.hex6 && (i = a.hex6.exec(n)))
    return Number.parseInt(i[1] + "ff", 16) >>> 0;
  if (h0[n] !== void 0)
    return h0[n];
  if (a.rgb && (i = a.rgb.exec(n)))
    return (Bo(i[1]) << 24 | Bo(i[2]) << 16 | Bo(i[3]) << 8 | 255) >>> 0;
  if (a.rgba && (i = a.rgba.exec(n)))
    return (Bo(i[1]) << 24 | Bo(i[2]) << 16 | Bo(i[3]) << 8 | Bb(i[4])) >>> 0;
  if (a.hex3 && (i = a.hex3.exec(n)))
    return Number.parseInt(i[1] + i[1] + i[2] + i[2] + i[3] + i[3] + "ff", 16) >>> 0;
  if (a.hex8 && (i = a.hex8.exec(n)))
    return Number.parseInt(i[1], 16) >>> 0;
  if (a.hex4 && (i = a.hex4.exec(n)))
    return Number.parseInt(i[1] + i[1] + i[2] + i[2] + i[3] + i[3] + i[4] + i[4], 16) >>> 0;
  if (a.hsl && (i = a.hsl.exec(n)))
    return (Hb(Ub(i[1]), zc(i[2]), zc(i[3])) | 255) >>> 0;
  if (a.hsla && (i = a.hsla.exec(n)))
    return (Hb(Ub(i[1]), zc(i[2]), zc(i[3])) | Bb(i[4])) >>> 0;
  if (a.oklch && (i = a.oklch.exec(n))) {
    const l = Qn(i[1], 1), u = Qn(i[2], 0.4), s = Bh(i[3]), m = hu(i[4]), p = s * Math.PI / 180, [h, y, g] = qb(l, u * Math.cos(p), u * Math.sin(p));
    return pu(h, y, g, m);
  }
  if (a.oklab && (i = a.oklab.exec(n))) {
    const l = Qn(i[1], 1), u = Qn(i[2], 0.4), s = Qn(i[3], 0.4), m = hu(i[4]), [p, h, y] = qb(l, u, s);
    return pu(p, h, y, m);
  }
  if (a.lab && (i = a.lab.exec(n))) {
    const l = Qn(i[1], 100), u = Qn(i[2], 125), s = Qn(i[3], 125), m = hu(i[4]), [p, h, y] = $b(l, u, s);
    return pu(p, h, y, m);
  }
  if (a.lch && (i = a.lch.exec(n))) {
    const l = Qn(i[1], 100), u = Qn(i[2], 150), s = Bh(i[3]), m = hu(i[4]), p = s * Math.PI / 180, [h, y, g] = $b(l, u * Math.cos(p), u * Math.sin(p));
    return pu(h, y, g, m);
  }
  if (a.hwb && (i = a.hwb.exec(n))) {
    const l = Bh(i[1]), u = Qn(i[2], 1), s = Qn(i[3], 1), m = hu(i[4]), [p, h, y] = Gx(l / 360, u, s);
    return pu(p, h, y, m);
  }
  throw new Error(`invalid color string ${n} provided`);
}
var Gb = (n) => (n >> 24 & 255) / 255, Kx = (n) => n >> 16 & 255, Xx = (n) => n >> 8 & 255, Qx = (n) => n & 255, Zx = (n, a, i, l) => `rgba(${n}, ${a}, ${i}, ${l})`;
function bw(n) {
  const a = Yx(n);
  return (a << 24 | a >>> 8) >>> 0;
}
var Wx = (n, a, i, l) => {
  const [u, s, m, p] = [Kx, Xx, Qx, Gb].map((h) => {
    const y = ni(n, a, i.map((g) => h(g)), {
      easing: l == null ? void 0 : l.easing,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      posterize: l == null ? void 0 : l.posterize
    });
    return h === Gb ? Number(y.toFixed(3)) : Math.round(y);
  });
  return Zx(u, s, m, p);
}, Jx = (n, a, i, l) => {
  if (typeof n > "u")
    throw new TypeError("input can not be undefined");
  if (typeof a > "u")
    throw new TypeError("inputRange can not be undefined");
  if (typeof i > "u")
    throw new TypeError("outputRange can not be undefined");
  if (a.length !== i.length)
    throw new TypeError("inputRange (" + a.length + " values provided) and outputRange (" + i.length + " values provided) must have the same length");
  const u = i.map((s) => bw(s));
  return Wx(n, a, u, l);
}, lp = ({
  schema: n,
  key: a,
  value: i
}) => {
  const l = n[a];
  if (!l)
    throw new Error("Key " + JSON.stringify(a) + " not found in schema");
  if (typeof i != "string")
    throw new Error("Value must be a string, but is " + JSON.stringify(i));
  if (l.type !== "enum")
    throw new Error("Key " + JSON.stringify(a) + " is not an enum");
  if (!l.variants[i])
    throw new Error("Value for " + JSON.stringify(a) + " must be one of " + Object.keys(l.variants).map((p) => JSON.stringify(p)).join(", ") + ", got " + JSON.stringify(i));
  const s = Object.keys(l.variants).filter((p) => p !== i), m = /* @__PURE__ */ new Set();
  for (const p of s) {
    const h = l.variants[p], y = Object.keys(h);
    for (const g of y)
      m.add(g);
  }
  return [...m];
}, up = (n) => {
  if (n !== "auto" && n !== "webgpu" && n !== "webgl2" && n !== "2d")
    throw new TypeError(`preferredEffectBackend must be "auto", "webgpu", "webgl2" or "2d", got ${String(n)}`);
  return n;
}, ww = (n) => {
  if (typeof n != "string")
    throw new TypeError(`The "filename" must be a string, but you passed a value of type ${typeof n}`);
  if (n.trim() === "")
    throw new Error("The `filename` must not be empty");
  if (!n.match(/^([0-9a-zA-Z-!_.*'()/:&$@=;+,?]+)$/))
    throw new Error('The `filename` must match "/^([0-9a-zA-Z-!_.*\'()/:&$@=;+,?]+)$/". Use forward slashes only, even on Windows.');
  if (n.startsWith("/") || /^[a-z]:/i.test(n) || n.split("/").includes(".."))
    throw new Error("The `filename` must be a relative path without `..` segments.");
}, eC = (n) => {
  if (typeof n != "string" && !(n instanceof Uint8Array))
    throw new TypeError(`The "content" must be a string or Uint8Array, but you passed a value of type ${typeof n}`);
  if (typeof n == "string" && n.trim() === "")
    throw new Error("The `content` must not be empty");
}, Sw = (n) => {
  n.type === "artifact" && (ww(n.filename), n.contentType !== "thumbnail" && eC(n.content));
}, Fr = (n) => typeof window > "u" || n.startsWith("http://") || n.startsWith("https://") || n.startsWith("file://") || n.startsWith("blob:") || n.startsWith("data:") ? n : new URL(n, document.baseURI).href, sp = ({
  frame: n,
  playbackRate: a,
  startFrom: i
}) => ni(n, [-1, i, i + 1], [-1, i, i + a]), Ew = ({
  fps: n,
  frame: a,
  playbackRate: i,
  startFrom: l
}) => {
  const u = sp({
    frame: a,
    playbackRate: i,
    startFrom: l
  }), s = 1e3 / n;
  return u * s / 1e3;
};
function Yb(n) {
  let a = n + 1831565813;
  return a = Math.imul(a ^ a >>> 15, a | 1), a ^= a + Math.imul(a ^ a >>> 7, a | 61), ((a ^ a >>> 14) >>> 0) / 4294967296;
}
function tC(n) {
  let a = 0, i = 0, l = 0;
  for (a = 0; a < n.length; a++)
    i = n.charCodeAt(a), l = (l << 5) - l + i, l |= 0;
  return l;
}
var _f = (n, a) => {
  if (n === null)
    return Math.random();
  if (typeof n == "string")
    return Yb(tC(n));
  if (typeof n == "number")
    return Yb(n * 1e10);
  throw new Error("random() argument must be a number or a string");
}, Kb = [
  "h264",
  "h265",
  "vp8",
  "vp9",
  "av1",
  "mp3",
  "aac",
  "wav",
  "prores",
  "h264-mkv",
  "h264-ts",
  "gif"
];
function xw(n, a, i) {
  if (!(typeof n > "u")) {
    if (typeof n != "string")
      throw new TypeError(`The "${i}" prop ${a} must be a string, but you passed a value of type ${typeof n}.`);
    if (!Kb.includes(n))
      throw new Error(`The "${i}" prop ${a} must be one of ${Kb.join(", ")}, but you passed ${n}.`);
  }
}
var Cw = ({
  src: n,
  transparent: a,
  currentTime: i,
  toneMapped: l
}) => `http://localhost:${window.remotion_proxyPort}/proxy?src=${encodeURIComponent(Fr(n))}&time=${encodeURIComponent(Math.max(0, i))}&transparent=${String(a)}&toneMapped=${String(l)}`, p0 = [], qh = /* @__PURE__ */ new Map(), nC = (n) => {
  const a = qh.get(n);
  if (a)
    return a;
  const i = fetch(n).then((l) => {
    if (!l.ok)
      throw new Error(`Failed to load font ${JSON.stringify(n)}: ${l.status} ${l.statusText}`);
    return l.arrayBuffer();
  }).catch((l) => {
    throw qh.delete(n), l;
  });
  return qh.set(n, i), i;
}, rC = (n) => {
  p0.some((a) => a.ascentOverride === n.ascentOverride && a.descentOverride === n.descentOverride && a.display === n.display && a.featureSettings === n.featureSettings && a.fontFamily === n.fontFamily && a.fontUrl === n.fontUrl && a.format === n.format && a.lineGapOverride === n.lineGapOverride && a.style === n.style && a.weight === n.weight && a.stretch === n.stretch && a.unicodeRange === n.unicodeRange && a.variant === n.variant) || p0.push(n);
}, aC = () => p0.slice(), $c = /* @__PURE__ */ new Set(), iC = () => {
  let n, a;
  const i = new Promise((l, u) => {
    n = l, a = u;
  });
  return i.catch(() => {
  }), $c.add(i), {
    finish: () => {
      $c.delete(i), n();
    },
    fail: (l) => {
      $c.delete(i), a(l);
    }
  };
}, oC = () => [...$c], lC = [
  "4444-xq",
  "4444",
  "hq",
  "standard",
  "light",
  "proxy"
], uC = [1, 1, 1], sC = (n) => {
  const a = n.trim().split(/\s+/);
  if (a.length < 1 || a.length > 3 || a[0] === "")
    return null;
  const i = a.map((m) => Number(m));
  if (!i.every((m) => Number.isFinite(m)))
    return null;
  const l = i[0], u = i[1] ?? l, s = i[2] ?? 1;
  return [l, u, s];
}, cC = (n) => typeof n == "number" ? Number.isFinite(n) ? [n, n, 1] : null : typeof n == "string" ? sC(n) : null, fC = (n) => cC(n) ?? uC, dC = ([n, a, i]) => {
  const l = qc(n), u = qc(a), s = qc(i);
  return l === u && s === 1 ? l : s === 1 ? `${l} ${u}` : `${l} ${u} ${s}`;
}, mC = ({
  frames: n,
  durationInFrames: a
}) => {
  if (!Array.isArray(n))
    throw new TypeError("The `frames` option must be an array of frame numbers.");
  if (n.length === 0)
    throw new TypeError("The `frames` option must contain at least one frame.");
  for (const l of n) {
    if (typeof l != "number")
      throw new TypeError(`The \`frames\` option must contain only numbers, but got ${typeof l}.`);
    if (!Number.isFinite(l))
      throw new TypeError(`The \`frames\` option must contain only finite numbers, but got ${l}.`);
    if (!Number.isInteger(l))
      throw new TypeError(`The \`frames\` option must contain only integers, but got ${l}.`);
    if (l < 0)
      throw new TypeError(`The \`frames\` option must contain only non-negative numbers, but got ${l}.`);
    if (a !== null && l >= a)
      throw new RangeError(`Frame ${l} is out of range, must be between 0 and ${a - 1}.`);
  }
  if (new Set(n).size !== n.length)
    throw new TypeError("The `frames` option must not contain duplicate frames.");
  return [...n].sort((l, u) => l - u);
}, ol = {
  validatePreferredEffectBackend: up,
  DEFAULT_PREMOUNT_IN_SECONDS: nw,
  DEFAULT_STUDIO_PREMOUNT_IN_SECONDS: ox,
  DEFAULT_SEQUENCE_ACTIVITY_LIMIT: ll,
  validateDefaultPremountInSeconds: lx,
  evaluateSourceNumericValue: Za,
  evaluateSourcePropStatuses: qu,
  processColor: bw,
  truthy: Pi,
  validateFps: Vu,
  validateDimension: Li,
  validateDurationInFrames: ti,
  validateDefaultAndInputProps: J0,
  validateFrame: vw,
  validateSelectedFrames: mC,
  validateArtifactFilename: ww,
  serializeJSONWithSpecialTypes: X2,
  bundleName: "bundle.js",
  bundleMapName: "bundle.js.map",
  deserializeJSONWithSpecialTypes: W0,
  DELAY_RENDER_CALLSTACK_TOKEN: Z2,
  DELAY_RENDER_RETRY_TOKEN: J2,
  DELAY_RENDER_CLEAR_TOKEN: ew,
  DELAY_RENDER_ATTEMPT_TOKEN: W2,
  getOffthreadVideoSource: Cw,
  getExpectedMediaFrameUncorrected: sp,
  ENABLE_V5_BREAKING_CHANGES: tw,
  MIN_NODE_VERSION: 16,
  MIN_BUN_VERSION: "1.0.3",
  MIN_ESLINT_VERSION: "7.15.0",
  colorNames: h0,
  DATE_TOKEN: uf,
  FILE_TOKEN: Pu,
  validateCodec: xw,
  proResProfileOptions: lC,
  findPropsToDelete: lp,
  sequenceSchema: Ja,
  parseScaleValue: fC,
  serializeScaleValue: dC,
  getRegisteredFontFaces: aC,
  registerFontFace: rC,
  fetchFontData: nC,
  startFontLoad: iC,
  getPendingFontLoads: oC
}, v0 = K2(), hC = Object.defineProperty, pC = (n) => n;
function vC(n, a) {
  this[n] = pC.bind(null, a);
}
var Tw = (n, a) => {
  for (var i in a)
    hC(n, i, {
      get: a[i],
      enumerable: !0,
      configurable: !0,
      set: vC.bind(a, i)
    });
}, g0 = {};
Tw(g0, {
  clampFrameToCompositionRange: () => i3,
  getFrameForComposition: () => a3,
  getInitialFrameState: () => r3,
  persistCurrentFrame: () => n3,
  useAbsoluteTimelinePosition: () => o3,
  useBuffering: () => Cp,
  useIsInsideFreeze: () => Np,
  usePlaybackRate: () => Mp,
  usePlaying: () => xp,
  useTimelineContext: () => Gi,
  useTimelinePosition: () => Yi,
  useTimelinePositionWithOptionalSubscription: () => Ap,
  useTimelineSeekFrame: () => R6,
  useTimelineSetFrameWithoutSeek: () => l3
});
var Rw = {};
Tw(Rw, {
  OBJECTFIT_CONTAIN_CLASS_NAME: () => ku,
  injectCSS: () => q9,
  makeDefaultPreviewCSS: () => $9
});
if (typeof d.createContext != "function") {
  const n = [
    'Remotion requires React.createContext, but it is "undefined".',
    'If you are in a React Server Component, turn it into a client component by adding "use client" at the top of the file.',
    "",
    "Before:",
    '  import {useCurrentFrame} from "remotion";',
    "",
    "After:",
    '  "use client";',
    '  import {useCurrentFrame} from "remotion";'
  ];
  throw new Error(n.join(`
`));
}
var ri = d.createContext(!1), y0 = ({ children: n }) => /* @__PURE__ */ x.jsx(ri.Provider, {
  value: !0,
  children: n
}), gC = "_remotionCommitMetadata", b0 = "remotion:commit-order", ji = "remotion:commit-registration-error", Mw = Symbol.for("remotion.commit-order-observer-installed"), Aw = Symbol.for("remotion.commit-registration-observer-failed"), cp = () => {
  if (typeof window > "u")
    return !1;
  const n = Reflect.get(window, "__REACT_DEVTOOLS_GLOBAL_HOOK__");
  return typeof n == "object" && n !== null && Reflect.get(n, "isDisabled") !== !0 && Reflect.get(n, Mw) === !0 && Reflect.get(n, Aw) !== !0;
}, Xb = (n) => `${n.type}:${n.id}`, cf = ({
  name: n,
  parent: a
}) => [a, n].filter(Boolean).join("/"), Vi = (n) => n, Df = Vi(d.createContext(null).Provider), yC = {
  metadataProp: gC,
  eventName: b0,
  installationMarker: Mw,
  failureMarker: Aw,
  registrationErrorEventName: ji
}, If = d.createContext(!1), bC = ({ children: n }) => /* @__PURE__ */ x.jsx(If.Provider, {
  value: !0,
  children: n
}), fp = ({ children: n }) => /* @__PURE__ */ x.jsx(If.Provider, {
  value: !1,
  children: n
}), wC = () => {
  if (!pe.useContext(If))
    throw new Error("This component must be inside a <Series /> component.");
}, Gc = null, SC = (n) => {
  Gc = n;
}, dp = (n) => (Gc == null ? void 0 : Gc(n)) ?? n, mp = (n) => {
  const a = pe.Children.toArray(n);
  if (a.length !== 1)
    return null;
  const i = a[0];
  return pe.isValidElement(i) ? i.type === fp ? mp(i.props.children) : typeof i.type != "function" && typeof i.type != "object" ? null : i : null;
}, Nw = (n) => {
  const a = mp(n);
  return a === null ? null : dp(a.type);
}, EC = (n) => {
  var a;
  return ((a = mp(n)) == null ? void 0 : a.props) ?? null;
}, Ow = d.createContext(null), Qb = typeof window > "u" ? d.useEffect : d.useLayoutEffect, xC = (n, a) => {
  if (n !== null)
    return () => {
      n.entries.delete(a), n.notifyCommit();
    };
}, _w = (n) => {
  const a = d.useContext(Ow), i = d.useRef({});
  Qb(() => {
    a !== null && (n === null ? a.entries.delete(i.current) : a.entries.set(i.current, n), a.notifyCommit());
  }, [n, a]), Qb(xC.bind(null, a, i.current), [a]);
}, Dw = d.createContext({
  setError: () => {
  },
  clearError: () => {
  }
}), Zb = () => {
  try {
    return typeof __webpack_module__ > "u" ? null : __webpack_module__.hot ?? null;
  } catch {
    return null;
  }
};
class CC extends pe.Component {
  constructor() {
    super(...arguments);
    Ke(this, "state", { hasError: !1 });
    Ke(this, "hmrStatusHandler", null);
  }
  static getDerivedStateFromError() {
    return { hasError: !0 };
  }
  componentDidCatch(i) {
    this.props.onError(i), this.subscribeToHmrReset();
  }
  componentDidMount() {
    this.state.hasError || this.props.onClear();
  }
  componentDidUpdate(i, l) {
    l.hasError && !this.state.hasError && this.props.onClear();
  }
  componentWillUnmount() {
    this.unsubscribeFromHmrReset();
  }
  subscribeToHmrReset() {
    if (this.hmrStatusHandler)
      return;
    const i = Zb();
    if (!i)
      return;
    const l = (u) => {
      u === "idle" && (this.unsubscribeFromHmrReset(), this.setState({ hasError: !1 }));
    };
    this.hmrStatusHandler = l, i.addStatusHandler(l);
  }
  unsubscribeFromHmrReset() {
    const i = this.hmrStatusHandler;
    if (!i)
      return;
    this.hmrStatusHandler = null;
    const l = Zb();
    l && l.removeStatusHandler(i);
  }
  render() {
    return this.state.hasError ? null : this.props.children;
  }
}
var Iw = (n) => `asset:${n}`, zw = {
  compositions: [],
  folders: [],
  currentCompositionMetadata: null,
  currentAssetMetadata: null,
  canvasContent: null
}, Hi = d.createContext(zw), zf = d.createContext({ current: zw }), hp = d.createContext({
  setCanvasContent: () => {
  },
  setCurrentAssetMetadata: () => {
  },
  onlyRenderComposition: null
}), Lw = () => /^([a-zA-Z0-9-\u4E00-\u9FFF])+$/g, jw = (n) => n.match(Lw()), TC = (n) => {
  if (n == null)
    throw new TypeError("You must pass a name to a <Folder />.");
  if (typeof n != "string")
    throw new TypeError(`The "name" you pass into <Folder /> must be a string. Got: ${typeof n}`);
  if (!jw(n))
    throw new Error(`Folder name can only contain a-z, A-Z, 0-9 and -. You passed ${n}`);
}, RC = `Folder name must match ${String(Lw())}`, pp = d.createContext({
  folderName: null,
  parentName: null
}), MC = Vi(pp.Provider), AC = (n) => {
  const { name: a, children: i } = n, l = d.useContext(pp), u = n._remotionInternalStack ?? null;
  TC(a);
  const s = [l.parentName, l.folderName].filter(Pi), m = s.length === 0 ? null : s.join("/"), p = d.useMemo(() => ({
    folderName: a,
    parentName: m
  }), [a, m]), h = d.useMemo(() => ({ name: a, parent: m, order: null, stack: u }), [a, m, u]), y = d.useMemo(() => ({
    type: "folder",
    id: cf({ name: a, parent: m }),
    value: h
  }), [a, m, h]);
  return _w(y), /* @__PURE__ */ x.jsx(MC, {
    value: p,
    _remotionCommitMetadata: y,
    children: i
  });
}, Fw = d.createContext(!1), NC = ({
  children: n
}) => /* @__PURE__ */ x.jsx(Fw.Provider, {
  value: !0,
  children: n
}), vp = () => d.useContext(Fw), Ka = ({
  className: n,
  classPrefix: a,
  type: i
}) => {
  if (!n)
    return !1;
  if (i === "exact") {
    const l = n.split(" ");
    return a.some((u) => l.some((s) => s.trim() === u || s.trim().endsWith(`:${u}`) || s.trim().endsWith(`!${u}`)));
  }
  return a.some((l) => n.startsWith(l) || n.includes(` ${l}`) || n.includes(`!${l}`) || n.includes(`:${l}`));
}, OC = (n, a) => {
  const { style: i, ...l } = n, u = d.useMemo(() => ({
    position: "absolute",
    top: Ka({
      className: l.className,
      classPrefix: ["top-", "inset-"],
      type: "prefix"
    }) ? void 0 : 0,
    left: Ka({
      className: l.className,
      classPrefix: ["left-", "inset-"],
      type: "prefix"
    }) ? void 0 : 0,
    right: Ka({
      className: l.className,
      classPrefix: ["right-", "inset-"],
      type: "prefix"
    }) ? void 0 : 0,
    bottom: Ka({
      className: l.className,
      classPrefix: ["bottom-", "inset-"],
      type: "prefix"
    }) ? void 0 : 0,
    width: Ka({
      className: l.className,
      classPrefix: ["w-"],
      type: "prefix"
    }) ? void 0 : "100%",
    height: Ka({
      className: l.className,
      classPrefix: ["h-"],
      type: "prefix"
    }) ? void 0 : "100%",
    display: Ka({
      className: l.className,
      classPrefix: [
        "block",
        "inline-block",
        "inline",
        "flex",
        "inline-flex",
        "flow-root",
        "grid",
        "inline-grid",
        "contents",
        "list-item",
        "hidden"
      ],
      type: "exact"
    }) ? void 0 : "flex",
    flexDirection: Ka({
      className: l.className,
      classPrefix: [
        "flex-row",
        "flex-col",
        "flex-row-reverse",
        "flex-col-reverse"
      ],
      type: "exact"
    }) ? void 0 : "column"
  }), [l.className]), s = d.useMemo(() => ({
    ...u,
    ...i
  }), [u, i]);
  return /* @__PURE__ */ x.jsx("div", {
    ref: a,
    style: s,
    ...l
  });
}, Gu = pe.memo(d.forwardRef(OC)), Pn = null, w0 = 1, Yc = [], Wb = () => w0, _C = (n) => (Yc.push(n), () => {
  Yc = Yc.filter((a) => a !== n);
}), DC = (n) => {
  if (w0 !== n) {
    w0 = n;
    for (const a of Yc)
      a();
  }
}, S0 = () => {
  if (!Pn) {
    if (typeof document > "u")
      throw new Error("Tried to call an API that only works in the browser from outside the browser");
    Pn = document.createElement("div"), Pn.style.position = "absolute", Pn.style.top = "0px", Pn.style.left = "0px", Pn.style.right = "0px", Pn.style.bottom = "0px", Pn.style.width = "100%", Pn.style.height = "100%", Pn.style.display = "flex", Pn.style.flexDirection = "column";
    const n = document.createElement("div");
    n.style.position = "fixed", n.style.top = "-999999px", n.appendChild(Pn), document.body.appendChild(n);
  }
  return Pn;
}, Lf = pe.createContext(null), Ge = () => {
  const n = d.useContext(Lf), [a] = d.useState(() => vr());
  return n ?? a;
}, at = d.createContext(null), E0 = () => "remotion_inputPropsOverride" + window.location.origin, kw = () => {
  if (typeof localStorage > "u")
    return null;
  const n = localStorage.getItem(E0());
  return n ? JSON.parse(n) : null;
}, IC = (n) => {
  if (!(typeof localStorage > "u")) {
    if (n === null) {
      localStorage.removeItem(E0());
      return;
    }
    localStorage.setItem(E0(), JSON.stringify(n));
  }
}, Jb = !1, zC = () => {
  Jb || (Jb = !0, console.warn("Called `getInputProps()` on the server. This function is not available server-side and has returned an empty object."), console.warn("To hide this warning, don't call this function on the server:"), console.warn("  typeof window === 'undefined' ? {} : getInputProps()"));
}, LC = () => {
  if (typeof window > "u")
    return zC(), {};
  if (vr().isPlayer)
    throw new Error("You cannot call `getInputProps()` from a <Player>. Instead, the props are available as React props from component that you passed as `component` prop.");
  const n = kw();
  if (n)
    return n;
  if (typeof window > "u" || typeof window.remotion_inputProps > "u")
    throw new Error("Cannot call `getInputProps()` - window.remotion_inputProps is not set. This API is only available if you are in the Studio, or while you are rendering server-side.");
  const a = window.remotion_inputProps;
  if (!a)
    return {};
  const i = W0(a);
  return J0(i, "inputProps", null), i;
}, gp = d.createContext({
  props: {},
  updateProps: () => {
    throw new Error("Not implemented");
  }
}), jC = pe.createRef(), Pw = ({ children: n }) => {
  const [a, i] = pe.useState({}), l = d.useCallback(({
    defaultProps: s,
    id: m,
    newProps: p
  }) => {
    i((h) => ({
      ...h,
      [m]: typeof p == "function" ? p(h[m] ?? s) : p
    }));
  }, []), u = d.useMemo(() => ({ props: a, updateProps: l }), [a, l]);
  return /* @__PURE__ */ x.jsx(gp.Provider, {
    value: u,
    children: n
  });
}, jf = d.createContext(null), FC = d.createRef(), kC = (n) => !!n.calculateMetadata, yp = (n) => {
  const a = d.useContext(jf), { props: i } = d.useContext(gp), {
    compositions: l,
    canvasContent: u,
    currentCompositionMetadata: s,
    currentAssetMetadata: m
  } = d.useContext(Hi), p = (u == null ? void 0 : u.type) === "composition" ? u.compositionId : null, h = n ?? p, y = l.find((b) => b.id === h), g = d.useMemo(() => y ? i[y.id] ?? {} : {}, [i, y]), v = Ge();
  return d.useMemo(() => n === null && (u == null ? void 0 : u.type) === "asset" && (m == null ? void 0 : m.asset) === u.asset ? {
    type: "success",
    metadataSource: null,
    result: {
      ...m,
      id: Iw(u.asset),
      defaultProps: {}
    }
  } : y ? s ? {
    type: "success",
    metadataSource: null,
    result: {
      ...s,
      id: y.id,
      defaultProps: y.defaultProps ?? {}
    }
  } : kC(y) ? !a || !a[y.id] ? null : a[y.id] : (ti(y.durationInFrames, {
    allowFloats: !1,
    component: `in <Composition id="${y.id}">`
  }), Vu(y.fps, `in <Composition id="${y.id}">`, !1), Li(y.width, "width", `in <Composition id="${y.id}">`), Li(y.height, "height", `in <Composition id="${y.id}">`), {
    type: "success",
    metadataSource: null,
    result: {
      width: y.width,
      height: y.height,
      fps: y.fps,
      id: y.id,
      durationInFrames: y.durationInFrames,
      defaultProps: y.defaultProps ?? {},
      props: {
        ...y.defaultProps ?? {},
        ...g ?? {},
        ...typeof window > "u" || v.isPlayer || !window.remotion_inputProps ? {} : LC() ?? {}
      },
      defaultCodec: null,
      defaultOutName: null,
      defaultVideoImageFormat: null,
      defaultPixelFormat: null,
      defaultProResProfile: null,
      defaultSampleRate: null
    }
  }) : null, [
    y,
    u,
    a,
    m,
    s,
    n,
    g,
    v.isPlayer
  ]);
}, PC = () => null, Ff = d.createContext(null), Vw = ({ children: n }) => {
  const {
    canvasContent: a,
    compositions: i,
    currentCompositionMetadata: l,
    currentAssetMetadata: u
  } = d.useContext(Hi), s = i.find((h) => (a == null ? void 0 : a.type) === "composition" && h.id === a.compositionId), m = yp((s == null ? void 0 : s.id) ?? null), p = d.useMemo(() => (a == null ? void 0 : a.type) === "asset" && (u == null ? void 0 : u.asset) === a.asset ? {
    ...u,
    id: Iw(a.asset),
    defaultProps: {},
    component: PC
  } : !m || m.type === "error" || m.type === "loading" || !s ? null : {
    ...m.result,
    defaultProps: s.defaultProps ?? {},
    id: s.id,
    ...l ?? {},
    component: s.component
  }, [
    a,
    u,
    l,
    m,
    s
  ]);
  return /* @__PURE__ */ x.jsx(Ff.Provider, {
    value: p,
    children: n
  });
}, ul = () => d.useContext(Ff), Ui = () => {
  const n = d.useContext(at), a = (n == null ? void 0 : n.width) ?? null, i = (n == null ? void 0 : n.height) ?? null, l = (n == null ? void 0 : n.durationInFrames) ?? null, u = ul();
  return d.useMemo(() => {
    if (!u)
      return null;
    const {
      id: s,
      durationInFrames: m,
      fps: p,
      height: h,
      width: y,
      defaultProps: g,
      props: v,
      defaultCodec: b,
      defaultOutName: S,
      defaultVideoImageFormat: C,
      defaultPixelFormat: E,
      defaultProResProfile: A,
      defaultSampleRate: N
    } = u;
    return {
      id: s,
      width: a ?? y,
      height: i ?? h,
      fps: p,
      durationInFrames: l ?? m,
      defaultProps: g,
      props: v,
      defaultCodec: b,
      defaultOutName: S,
      defaultVideoImageFormat: C,
      defaultPixelFormat: E,
      defaultProResProfile: A,
      defaultSampleRate: N
    };
  }, [l, i, a, u]);
}, Hw = pe.createContext(null), Uw = d.createContext({
  setSize: () => {
  },
  size: { size: "auto", translation: { x: 0, y: 0 } }
}), VC = ({
  canvasSize: n,
  compositionHeight: a,
  compositionWidth: i,
  previewSize: l
}) => {
  const u = n.height / a, s = n.width / i, m = Math.min(u, s);
  return l === "auto" ? m === 0 ? 1 : m : Number(l);
}, Bw = (n) => {
  const a = pe.useContext(Hw), i = pe.useContext(Uw), l = Ui(), u = Ge(), [s, m] = pe.useState(Wb);
  if (pe.useEffect(() => {
    const p = () => m(Wb());
    return p(), _C(p);
  }, []), a === null || l === null || i === null) {
    if (n != null && n.dontThrowIfOutsideOfRemotion || u.isRendering)
      return 1;
    throw new Error([
      "useCurrentScale() was called outside of a Remotion context.",
      "This hook can only be called in a component that is being rendered by Remotion.",
      "If you want to this hook to return 1 outside of Remotion, pass {dontThrowIfOutsideOfRemotion: true} as an option.",
      "If you think you called this hook in a Remotion component, make sure all versions of Remotion are aligned."
    ].join(`
`));
  }
  return a.type === "scale" ? a.scale : s;
}, HC = {
  transform: "rotate(90deg)"
}, e2 = 40, UC = 14, BC = {
  color: "rgba(255, 255, 255, 0.8)",
  fontFamily: "sans-serif"
}, qC = {
  justifyContent: "center",
  alignItems: "center",
  backgroundColor: "#1f2428"
}, $C = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  animation: "anim 2s",
  animationFillMode: "forwards"
}, GC = () => {
  const n = Bw({ dontThrowIfOutsideOfRemotion: !0 });
  return /* @__PURE__ */ x.jsxs(Gu, {
    style: qC,
    id: "remotion-comp-loading",
    children: [
      /* @__PURE__ */ x.jsx("style", {
        type: "text/css",
        children: `
				@keyframes anim {
					from {
						opacity: 0
					}
					to {
						opacity: 1
					}
				}
			`
      }),
      /* @__PURE__ */ x.jsxs("div", {
        id: "remotion-comp-loading-content",
        style: $C,
        children: [
          /* @__PURE__ */ x.jsx("svg", {
            width: e2 / n,
            height: e2 / n,
            viewBox: "-100 -100 400 400",
            style: HC,
            children: /* @__PURE__ */ x.jsx("path", {
              fill: "#555",
              stroke: "#555",
              strokeWidth: "100",
              strokeLinejoin: "round",
              d: "M 2 172 a 196 100 0 0 0 195 5 A 196 240 0 0 0 100 2.259 A 196 240 0 0 0 2 172 z"
            })
          }),
          /* @__PURE__ */ x.jsxs("p", {
            style: { ...BC, fontSize: UC / n },
            children: [
              "Resolving ",
              "<Suspense>",
              "..."
            ]
          })
        ]
      })
    ]
  });
}, qw = (n) => {
  const a = n.stack ?? "";
  return a.startsWith("Error:") ? a : `${n.message}
${a}`;
}, YC = (n) => n instanceof Error ? !0 : !(n === null || typeof n != "object" || !("stack" in n) || typeof n.stack != "string" || !("message" in n) || typeof n.message != "string"), bp = (n) => {
  let a;
  return YC(n) ? (a = n, a.stack || (a.stack = new Error(a.message).stack)) : typeof n == "string" ? a = Error(n) : a = Error("Rendering was cancelled"), a;
}, wp = (n, a) => {
  throw n && (n.remotion_cancelledErrorObject = a, n.remotion_cancelledError = qw(a)), a;
};
function $w(n, a, i) {
  const l = bp(a);
  if (i)
    throw i(l), l;
  return wp(n, l);
}
function KC(n, a, i) {
  const l = bp(a);
  if (i) {
    i(l);
    return;
  }
  wp(n, l);
}
function XC(n) {
  return wp(typeof window < "u" ? window : void 0, bp(n));
}
var QC = ["trace", "verbose", "info", "warn", "error"], t2 = (n) => QC.indexOf(n), kf = (n, a) => t2(n) <= t2(a), Yu = ({
  args: n,
  logLevel: a,
  tag: i
}) => {
  const l = [...n];
  return vr().isRendering && !vr().isClientSideRendering && l.unshift(Symbol.for(`__remotion_level_${a}`)), i && vr().isRendering && !vr().isClientSideRendering && l.unshift(Symbol.for(`__remotion_tag_${i}`)), l;
}, ZC = (n, ...a) => {
  if (kf(n.logLevel, "verbose"))
    return console.debug(...Yu({ args: a, logLevel: "verbose", tag: n.tag }));
}, WC = (n, ...a) => {
  if (kf(n.logLevel, "trace"))
    return console.debug(...Yu({ args: a, logLevel: "trace", tag: n.tag }));
}, JC = (n, ...a) => {
  if (kf(n.logLevel, "info"))
    return console.log(...Yu({ args: a, logLevel: "info", tag: n.tag }));
}, e6 = (n, ...a) => {
  if (kf(n.logLevel, "warn"))
    return console.warn(...Yu({ args: a, logLevel: "warn", tag: n.tag }));
}, t6 = (n, ...a) => console.error(...Yu({ args: a, logLevel: "error", tag: n.tag })), dt = {
  trace: WC,
  verbose: ZC,
  info: JC,
  warn: e6,
  error: t6
};
typeof window < "u" && (window.remotion_renderReady = !1, window.remotion_delayRenderTimeouts || (window.remotion_delayRenderTimeouts = {}), window.remotion_delayRenderHandles = []);
var Nu = /* @__PURE__ */ new WeakMap(), n6 = (n) => {
  const a = Nu.get(n);
  return a ? a.elapsed + (a.active > 0 ? Date.now() - a.startedAt : 0) : 0;
}, r6 = (n, a) => {
  var i, l;
  return ((l = (i = Nu.get(n)) == null ? void 0 : i.handles.get(a)) == null ? void 0 : l.suspend()) ?? (() => {
  });
}, a6 = 3e4, i6 = ({
  scope: n,
  environment: a,
  label: i,
  options: l
}) => {
  var m;
  if (typeof i != "string" && i !== null)
    throw new Error("The label parameter of delayRender() must be a string or undefined, got: " + JSON.stringify(i));
  const u = Math.random();
  n.remotion_delayRenderHandles.push(u);
  const s = ((m = Error().stack) == null ? void 0 : m.replace(/^Error/g, "")) ?? "";
  if (a.isRendering) {
    const p = Math.max(0, ((l == null ? void 0 : l.timeoutInMilliseconds) ?? n.remotion_puppeteerTimeout ?? a6) - 2e3), h = ((l == null ? void 0 : l.retries) ?? 0) - (n.remotion_attempt - 1);
    let y = p, g = Date.now(), v = 0, b = !0;
    const S = Nu.get(n) ?? {
      active: 0,
      startedAt: 0,
      elapsed: 0,
      handles: /* @__PURE__ */ new Map()
    };
    Nu.set(n, S);
    const C = () => {
      S.active--, S.active === 0 && (S.elapsed += Date.now() - S.startedAt);
    }, E = () => {
      b && (b = !1, v > 0 && C(), S.handles.delete(u));
    }, A = () => {
      E();
      const N = [
        "A delayRender()",
        i ? `"${i}"` : null,
        `was called but not cleared after ${p}ms. See https://remotion.dev/docs/timeout for help.`,
        h > 0 ? W2 + h : null,
        h > 0 ? J2 : null,
        Z2,
        s
      ].filter(Pi).join(" ");
      if (a.isClientSideRendering) {
        const M = Error(N);
        n.remotion_cancelledErrorObject = M, n.remotion_cancelledError = qw(M);
      } else
        $w(n, Error(N), null);
    };
    n.remotion_delayRenderTimeouts[u] = {
      label: i ?? null,
      startTime: Date.now(),
      timeout: setTimeout(A, y)
    }, S.handles.set(u, {
      cancel: E,
      suspend: () => {
        v++ === 0 && (clearTimeout(n.remotion_delayRenderTimeouts[u].timeout), y = Math.max(0, y - (Date.now() - g)), S.active++ === 0 && (S.startedAt = Date.now()));
        let N = !1;
        return () => {
          N || !b || (N = !0, --v === 0 && (C(), g = Date.now(), n.remotion_delayRenderTimeouts[u].timeout = setTimeout(A, y)));
        };
      }
    });
  }
  return n.remotion_renderReady = !1, u;
}, o6 = ({
  scope: n,
  handle: a,
  environment: i,
  logLevel: l
}) => {
  var m, p;
  if (typeof a > "u")
    throw new TypeError("The continueRender() method must be called with a parameter that is the return value of delayRender(). No value was passed.");
  if (typeof a != "number")
    throw new TypeError("The parameter passed into continueRender() must be the return value of delayRender() which is a number. Got: " + JSON.stringify(a));
  const u = n.remotion_delayRenderHandles.includes(a), s = n.remotion_delayRenderTimeouts[a];
  if (u && i.isRendering && s) {
    const { label: h, startTime: y, timeout: g } = s;
    (p = (m = Nu.get(n)) == null ? void 0 : m.handles.get(a)) == null || p.cancel(), clearTimeout(g);
    const v = [
      h ? `"${h}"` : "A handle",
      ew,
      `${Date.now() - y}ms`
    ].filter(Pi).join(" ");
    dt.verbose({ logLevel: l, tag: "delayRender()" }, v), delete n.remotion_delayRenderTimeouts[a];
  }
  n.remotion_delayRenderHandles = n.remotion_delayRenderHandles.filter((h) => h !== a), n.remotion_delayRenderHandles.length === 0 && n.remotion_cancelledError === void 0 && (n.remotion_renderReady = !0);
}, Bi = d.createContext({
  logLevel: "info",
  mountTime: 0
}), gr = () => {
  const { logLevel: n } = d.useContext(Bi);
  if (n === null)
    throw new Error("useLogLevel must be used within a LogLevelProvider");
  return n;
}, Ku = () => {
  const { mountTime: n } = d.useContext(Bi);
  if (n === null)
    throw new Error("useMountTime must be used within a LogLevelProvider");
  return n;
}, Xu = d.createContext(null), Qu = d.createContext(null), nr = () => {
  const n = Ge(), a = d.useContext(Xu), i = d.useContext(Qu) ?? (typeof window < "u" ? window : void 0), l = gr(), u = d.useCallback((p, h) => i ? i6({
    scope: i,
    environment: n,
    label: p ?? null,
    options: h ?? {}
  }) : Math.random(), [n, i]), s = d.useCallback((p) => {
    i && o6({
      scope: i,
      handle: p,
      environment: n,
      logLevel: l
    });
  }, [n, l, i]), m = d.useCallback((p) => $w(i ?? (typeof window < "u" ? window : void 0), p, a), [i, a]);
  return { delayRender: u, continueRender: s, cancelRender: m };
}, sl = () => {
  const n = d.useContext(Xu), a = d.useContext(Qu) ?? (typeof window < "u" ? window : void 0);
  return d.useCallback((i) => {
    KC(a, i, n);
  }, [a, n]);
}, Sp = (n, a) => {
  const i = Object.keys(n);
  return i.length === Object.keys(a).length && i.every((l) => Object.prototype.hasOwnProperty.call(a, l) && Object.is(Reflect.get(n, l), Reflect.get(a, l)));
}, x0 = ({
  current: n,
  entries: a,
  previousDescriptors: i,
  previousKeys: l,
  nextKeys: u,
  getKey: s,
  order: m,
  orderProperty: p
}) => {
  const h = new Map(n.map((g) => [s(g), g])), y = a.map((g) => {
    const v = s(g), b = h.get(v), S = m.get(v) ?? null;
    if (b && i.get(v) === g && b[p] === S)
      return b;
    const C = { ...g, [p]: S };
    return b && Sp(b, C) ? b : C;
  });
  for (const g of n) {
    const v = s(g);
    if (!l.has(v) && !u.has(v)) {
      const b = m.get(v) ?? g[p];
      y.push(g[p] === b ? g : { ...g, [p]: b });
    }
  }
  return y.length === n.length && y.every((g, v) => g === n[v]) ? n : y;
}, Pf = (n) => {
  let a = n;
  const i = /* @__PURE__ */ new Set();
  return {
    getSnapshot: () => a,
    subscribe: (l) => (i.add(l), () => {
      i.delete(l);
    }),
    setSnapshot: (l) => {
      const u = l(a);
      if (u !== a) {
        a = u;
        for (const s of [...i])
          s();
      }
    }
  };
}, l6 = typeof Object.is == "function" ? Object.is : (n, a) => n === a && (n !== 0 || 1 / n === 1 / a) || Number.isNaN(n) && Number.isNaN(a), $h = (n) => {
  try {
    return !l6(n.value, n.getSnapshot());
  } catch {
    return !0;
  }
}, u6 = (n, a) => {
  const i = a(), [{ instance: l }, u] = d.useState({
    instance: { value: i, getSnapshot: a }
  });
  return d.useLayoutEffect(() => {
    l.value = i, l.getSnapshot = a, $h(l) && u({ instance: l });
  }, [a, l, n, i]), d.useEffect(() => ($h(l) && u({ instance: l }), n(() => {
    $h(l) && u({ instance: l });
  })), [l, n]), d.useDebugValue(i), i;
}, s6 = (n, a) => a(), c6 = typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u" ? s6 : u6, rr = d.useSyncExternalStore ?? c6, f6 = typeof window > "u" ? d.useEffect : d.useLayoutEffect, d6 = (n) => (i) => {
  const l = rr(n.subscribe, n.getSnapshot, n.getSnapshot);
  return pe.createElement(l, i);
}, Gw = ({
  compProps: n,
  componentName: a,
  noSuspense: i
}) => {
  const l = "component" in n ? n.component : null;
  if (l === void 0 && typeof document < "u" && !i)
    throw new Error(`A value of \`undefined\` was passed to the \`component\` prop. Check the value you are passing to the <${a}/> component.`);
  const u = "lazyComponent" in n ? n.lazyComponent : null, s = d.useMemo(() => Pf(l ?? null), [u]);
  f6(() => {
    l != null && s.setSnapshot(() => l);
  }, [l, s]);
  const m = d6, p = d.useMemo(m.bind(null, s), [
    s
  ]), h = d.useMemo(() => {
    if ("component" in n)
      return p;
    if ("lazyComponent" in n && typeof n.lazyComponent < "u") {
      if (typeof n.lazyComponent > "u")
        throw new Error(`A value of \`undefined\` was passed to the \`lazyComponent\` prop. Check the value you are passing to the <${a}/> component.`);
      return pe.lazy(n.lazyComponent);
    }
    throw new Error("You must pass either 'component' or 'lazyComponent'");
  }, [u, s, p]);
  return "component" in n && (typeof document > "u" || i) ? {
    component: n.component,
    componentStore: s,
    usesCommittedComponent: !1,
    renderingOwner: n.component ?? null
  } : {
    component: h,
    componentStore: s,
    usesCommittedComponent: "component" in n,
    renderingOwner: u ?? null
  };
}, Yw = (n) => Gw(n).component, m6 = (n) => {
  const a = Gw(n), i = rr(a.componentStore.subscribe, a.componentStore.getSnapshot, a.componentStore.getSnapshot), l = a.usesCommittedComponent ? i : a.renderingOwner;
  return {
    component: a.component,
    renderingOwner: l,
    isReplacingComponent: a.usesCommittedComponent && "component" in n.compProps && !Object.is(i, n.compProps.component)
  };
}, Kw = () => /^([a-zA-Z0-9-\u4E00-\u9FFF])+$/g, Xw = (n) => n.match(Kw()), h6 = (n) => {
  if (!Xw(n))
    throw new Error(`Composition id can only contain a-z, A-Z, 0-9, CJK characters and -. You passed ${n}`);
}, p6 = `Composition ID must match ${String(Kw())}`, v6 = () => {
  const { continueRender: n, delayRender: a } = nr();
  return d.useEffect(() => {
    const i = a("Waiting for Root component to unsuspend");
    return () => n(i);
  }, [n, a]), null;
}, g6 = ({
  width: n,
  height: a,
  fps: i,
  durationInFrames: l,
  id: u,
  defaultProps: s,
  schema: m,
  ...p
}) => {
  const h = ul(), y = Yw({
    compProps: p,
    componentName: "Composition",
    noSuspense: !1
  }), g = vp(), v = Ge(), b = d.useContext(ri);
  if (typeof window < "u" && (window.remotion_seenCompositionIds = Array.from(/* @__PURE__ */ new Set([...window.remotion_seenCompositionIds ?? [], u]))), b)
    throw g ? new Error("<Composition> was mounted inside the `component` that was passed to the <Player>. See https://remotion.dev/docs/wrong-composition-mount for help.") : new Error("<Composition> mounted inside another composition. See https://remotion.dev/docs/wrong-composition-mount for help.");
  const { folderName: S, parentName: C } = d.useContext(pp), E = p._remotionInternalStack ?? null, A = "component" in p ? dp(p.component) : null, N = d.useMemo(() => {
    if (!u)
      throw new Error("No id for composition passed.");
    return h6(u), J0(s, "defaultProps", u), {
      durationInFrames: l ?? void 0,
      fps: i ?? void 0,
      height: a ?? void 0,
      width: n ?? void 0,
      id: u,
      folderName: S,
      component: y,
      defaultProps: c0(s ?? {}),
      order: null,
      parentFolderName: C,
      componentFromProps: A,
      schema: m ?? null,
      calculateMetadata: p.calculateMetadata ?? null,
      stack: E
    };
  }, [
    l,
    i,
    a,
    y,
    u,
    S,
    s,
    n,
    C,
    A,
    m,
    p.calculateMetadata,
    E
  ]), M = d.useMemo(() => ({ type: "composition", id: u, value: N }), [u, N]);
  _w(M);
  const T = yp(u), { setError: I, clearError: L } = d.useContext(Dw), O = (k) => /* @__PURE__ */ x.jsx(Df, {
    value: null,
    _remotionCommitMetadata: M,
    children: k
  });
  if (v.isStudio && h && h.component === y && h.id === u) {
    const k = y;
    return T === null || T.type !== "success" && T.type !== "success-and-refreshing" ? O(null) : O(v0.createPortal(/* @__PURE__ */ x.jsx(y0, {
      children: /* @__PURE__ */ x.jsx(CC, {
        onError: I,
        onClear: L,
        children: /* @__PURE__ */ x.jsx(d.Suspense, {
          fallback: /* @__PURE__ */ x.jsx(GC, {}),
          children: /* @__PURE__ */ x.jsx(k, {
            ...T.result.props ?? {}
          })
        })
      })
    }), S0()));
  }
  if (v.isRendering && h && h.component === y && h.id === u) {
    const k = y;
    return T === null || T.type !== "success" && T.type !== "success-and-refreshing" ? O(null) : O(v0.createPortal(/* @__PURE__ */ x.jsx(y0, {
      children: /* @__PURE__ */ x.jsx(d.Suspense, {
        fallback: /* @__PURE__ */ x.jsx(v6, {}),
        children: /* @__PURE__ */ x.jsx(k, {
          ...T.result.props ?? {}
        })
      })
    }), S0()));
  }
  return O(null);
}, ff = (n) => {
  const { onlyRenderComposition: a } = d.useContext(hp);
  return a && a !== n.id ? null : /* @__PURE__ */ x.jsx(g6, {
    ...n
  });
}, Qw = [], Zw = null, y6 = (n) => {
  Zw = n;
}, b6 = () => Zw, C0 = /* @__PURE__ */ new WeakMap(), Ww = "_remotionInternalStack", w6 = "studio-original://", S6 = /\(studio-original:\/\/([^\r\n]+):(\d+):(\d+)\)/, Jw = ({
  fileName: n,
  lineNumber: a,
  columnNumber: i
}, l = null) => {
  const u = `Error
    at remotionOriginalSource (${w6}${encodeURIComponent(n)}:${a}:${i})`;
  return l === null ? u : `${u}
    at remotionCompiledSource (remotion-source-sha256:${l})`;
}, E6 = (n) => {
  if (!n)
    return null;
  const a = n.match(S6);
  return a ? {
    fileName: decodeURIComponent(a[1]),
    line: Number(a[2]),
    column: Number(a[3])
  } : null;
}, e3 = () => Qw, Kt = (n) => {
  Qw.push(n);
}, n2 = (n, a) => {
  if (a === void 0) {
    C0.delete(n);
    return;
  }
  C0.set(n, a);
}, Zu = (n) => C0.get(n) ?? null, Su = "4.0.548", x6 = () => {
  if (typeof globalThis > "u")
    return;
  const n = () => {
    globalThis.remotion_imported = Su, typeof window < "u" && (window.remotion_imported = Su);
  }, a = globalThis.remotion_imported || typeof window < "u" && window.remotion_imported;
  if (a) {
    if (a === Su)
      return;
    if (typeof a == "string" && a.includes("webcodecs")) {
      n();
      return;
    }
    throw new TypeError(`🚨 Multiple versions of Remotion detected: ${[
      Su,
      typeof a == "string" ? a : "an older version"
    ].filter(Pi).join(" and ")}. This will cause things to break in an unexpected way.
Check that all your Remotion packages are on the same version. If your dependencies depend on Remotion, make them peer dependencies. You can also run \`npx remotion versions\` from your terminal to see which versions are mismatching.`);
  }
  n();
}, ua = d.createContext(nw), qi = d.createContext(!1), Jn = d.createContext(!1), Vf = d.createContext(!1), Hf = d.createContext(null), Ou = d.createContext(null), T0 = d.createContext(null), $i = ({ children: n }) => d.useContext(Jn) ? null : n, _u = (n) => {
  let a = n;
  const i = /* @__PURE__ */ new Set();
  return {
    store: {
      getSnapshot: () => a,
      subscribe: (u) => (i.add(u), () => {
        i.delete(u);
      })
    },
    setSnapshot: (u) => {
      if (a !== u) {
        a = u;
        for (const s of i)
          s(a);
      }
    }
  };
}, t3 = (n) => {
  const a = d.useRef(0), i = d.useRef(/* @__PURE__ */ new Set());
  return d.useMemo(() => ({
    revision: a,
    seekFrame: (l) => {
      a.current++;
      for (const u of i.current)
        u();
      n(l);
    },
    subscribe: (l) => (i.current.add(l), () => {
      i.current.delete(l);
    })
  }), [n]);
}, jc = () => {
  throw new Error("SetTimelineContext is missing. This is likely caused by a Remotion version mismatch.");
}, Rn = d.createContext({
  seek: null,
  setFrameWithoutSeek: jc,
  setPlaying: jc,
  setBuffering: jc,
  subscribePlaying: () => () => {
  },
  subscribeBuffering: () => () => {
  },
  isPlaying: () => !1,
  isBuffering: jc,
  frameRef: { current: {} },
  audioAndVideoTags: { current: [] }
}), kr = d.createContext(null), Ep = d.createContext(null), Du = d.createContext(null), C6 = ({ children: n, frameState: a }) => {
  const i = d.useMemo(() => _u({ playing: !1 }), []), l = d.useMemo(() => _u({ buffering: !1 }), []), [u, s] = d.useState(1), m = d.useRef([]), [p, h] = d.useState(() => r3()), y = t3(h), { isStudio: g } = Ge(), v = g ? y : null, b = a ?? p, S = d.useRef(b);
  S.current = b;
  const C = d.useCallback(() => i.store.getSnapshot().playing, [i]), E = d.useCallback(() => l.store.getSnapshot().buffering, [l]), { delayRender: A, continueRender: N } = nr();
  typeof window < "u" && d.useLayoutEffect(() => {
    window.remotion_setFrame = (L, O, k) => {
      window.remotion_attempt = k;
      const V = A(`Setting the current frame to ${L}`);
      let q = !0;
      h((X) => (X[O] ?? window.remotion_initialFrame) === L ? (q = !1, X) : {
        ...X,
        [O]: L
      }), q ? requestAnimationFrame(() => N(V)) : N(V);
    }, window.remotion_isPlayer = !1;
  }, [N, A]);
  const M = d.useMemo(() => ({
    frame: b,
    isPlaying: C,
    isInsideFreeze: !1,
    audioAndVideoTags: m
  }), [b, C]), T = d.useMemo(() => ({
    playbackRate: u,
    setPlaybackRate: s
  }), [u]), I = d.useMemo(() => ({
    setFrameWithoutSeek: h,
    seek: v,
    setPlaying: (L) => {
      const O = i.store.getSnapshot().playing, k = typeof L == "function" ? L(O) : L;
      O !== k && i.setSnapshot({ playing: k });
    },
    setBuffering: (L) => {
      E() !== L && l.setSnapshot({ buffering: L });
    },
    subscribePlaying: i.store.subscribe,
    subscribeBuffering: l.store.subscribe,
    isPlaying: C,
    isBuffering: E,
    frameRef: S,
    audioAndVideoTags: m
  }), [l, i, E, C, v]);
  return /* @__PURE__ */ x.jsx(Du.Provider, {
    value: M,
    children: /* @__PURE__ */ x.jsx(Ep.Provider, {
      value: T,
      children: /* @__PURE__ */ x.jsx(kr.Provider, {
        value: M,
        children: /* @__PURE__ */ x.jsx(Rn.Provider, {
          value: I,
          children: n
        })
      })
    })
  });
}, xp = () => {
  const { isPlaying: n } = Gi(), { subscribePlaying: a } = d.useContext(Rn);
  return rr(a, n, n);
}, Cp = () => {
  const { isBuffering: n, subscribeBuffering: a } = d.useContext(Rn);
  return rr(a, n, n);
}, T6 = d.createContext(null), Tp = () => "remotion.time-all", n3 = (n) => {
  localStorage.setItem(Tp(), JSON.stringify(n));
}, r3 = () => {
  const n = localStorage.getItem(Tp()) ?? "{}";
  return JSON.parse(n);
}, a3 = (n) => {
  const a = localStorage.getItem(Tp()) ?? "{}", i = JSON.parse(a);
  return i[n] !== void 0 ? Number(i[n]) : typeof window > "u" ? 0 : window.remotion_initialFrame ?? 0;
}, i3 = (n, a) => Math.max(0, Math.min(Math.max(0, a - 1), n)), Rp = (n) => {
  const a = ul(), i = Ge(), l = d.useContext(Jn);
  if (n === null)
    return 0;
  if (!a)
    return typeof window > "u" ? 0 : window.remotion_initialFrame ?? 0;
  const u = n.frame[a.id] ?? (i.isPlayer ? 0 : a3(a.id));
  return l ? u : i3(u, a.durationInFrames);
}, Gi = () => {
  const n = d.useContext(Jn), a = d.useContext(n ? Ou : kr);
  if (a === null)
    throw new Error("TimelineContext is not available. This hook must be used inside a <Player> or the Remotion Studio.");
  return a;
}, Mp = () => {
  const n = d.useContext(Ep);
  if (n === null)
    throw new Error("PlaybackRateContext is not available. This hook must be used inside a <Player> or the Remotion Studio.");
  return n;
}, Yi = () => {
  const n = Gi();
  return Rp(n);
}, Ap = (n) => {
  const a = d.useContext(Jn), i = d.useContext(n ? a ? Ou : kr : T6), l = Rp(i);
  if (n && i === null)
    throw new Error("TimelineContext is not available. This hook must be used inside a <Player> or the Remotion Studio.");
  return l;
}, Np = () => Gi().isInsideFreeze, o3 = () => {
  const n = d.useContext(Jn), a = d.useContext(n ? T0 : Du);
  if (a === null)
    throw new Error("AbsoluteTimeContext is not available. This hook must be used inside a <Player> or the Remotion Studio.");
  return Rp(a);
}, l3 = () => {
  const { setFrameWithoutSeek: n } = d.useContext(Rn);
  return n;
}, R6 = () => {
  const { seek: n, setFrameWithoutSeek: a } = d.useContext(Rn);
  return (n == null ? void 0 : n.seekFrame) ?? a;
}, Uf = (n) => {
  const a = d.useContext(ri), i = Ge();
  if (!a)
    throw i.isPlayer ? new Error("useCurrentFrame can only be called inside a component that was passed to <Player>. See: https://www.remotion.dev/docs/player/examples") : new Error("useCurrentFrame() can only be called inside a component that was registered as a composition. See https://www.remotion.dev/docs/the-fundamentals#defining-compositions");
  const l = Ap(n), u = d.useContext(at);
  if (!n)
    return 0;
  const s = u ? u.cumulatedFrom + u.relativeFrom : 0;
  return (l - s) * ((u == null ? void 0 : u.playbackRate) ?? 1);
}, Mn = () => Uf(!0), An = () => {
  const n = Ui(), a = d.useContext(ri), i = vp();
  if (!n)
    throw typeof window < "u" && window.remotion_isPlayer || i ? new Error([
      "No video config found. Likely reasons:",
      "- You are probably calling useVideoConfig() from outside the component passed to <Player />. See https://www.remotion.dev/docs/player/examples for how to set up the Player correctly.",
      "- You have multiple versions of Remotion installed which causes the React context to get lost."
    ].join("-")) : new Error("No video config found. You are probably calling useVideoConfig() from a component which has not been registered as a <Composition />. See https://www.remotion.dev/docs/the-fundamentals#defining-compositions for more information.");
  if (!a)
    throw new Error("Called useVideoConfig() outside a Remotion composition.");
  return n;
}, u3 = d.createContext(!1), Op = () => d.useContext(u3), Pr = ({
  frame: n,
  children: a,
  active: i = !0,
  _remotionInternalIsPremounting: l = !1
}) => {
  const u = Mn(), s = An();
  if (typeof n > "u")
    throw new Error("The <Freeze /> component requires a 'frame' prop, but none was passed.");
  if (typeof n != "number")
    throw new Error(`The 'frame' prop of <Freeze /> must be a number, but is of type ${typeof n}`);
  if (Number.isNaN(n))
    throw new Error("The 'frame' prop of <Freeze /> must be a real number, but it is NaN.");
  if (!Number.isFinite(n))
    throw new Error(`The 'frame' prop of <Freeze /> must be a finite number, but it is ${n}.`);
  const m = d.useMemo(() => {
    if (typeof i == "boolean")
      return i;
    if (typeof i == "function")
      return i(u);
  }, [i, u]), p = Gi(), h = d.useContext(Jn), y = d.useContext(at), g = Op(), v = (y == null ? void 0 : y.relativeFrom) ?? 0, b = (y == null ? void 0 : y.playbackRate) ?? 1, { audioAndVideoTags: S } = p, C = d.useMemo(() => ({
    audioAndVideoTags: S,
    isPlaying: () => !1,
    isInsideFreeze: !0,
    frame: {
      [s.id]: n / b + v
    }
  }), [
    S,
    s.id,
    n,
    v,
    b
  ]), E = d.useMemo(() => y ? m ? {
    ...y,
    cumulatedFrom: 0
  } : y : null, [y, m]), A = m ? C : p;
  return /* @__PURE__ */ x.jsx(u3.Provider, {
    value: g || !!m && !l,
    children: /* @__PURE__ */ x.jsx(kr.Provider, {
      value: A,
      children: /* @__PURE__ */ x.jsx(Ou.Provider, {
        value: h ? A : null,
        children: /* @__PURE__ */ x.jsx(at.Provider, {
          value: E,
          children: a
        })
      })
    })
  });
}, s3 = ({
  absoluteFrame: n,
  cumulatedFrom: a,
  from: i,
  parentPlaybackRate: l,
  durationInFrames: u
}) => Math.min(u / 2, Number.EPSILON * Math.max(Math.abs(n * l), Math.abs(a * l), Math.abs(i)) * 4), df = d.createContext(null), M6 = ({
  durationInFrames: n
}) => n ?? 1 / 0, yr = ({
  durationInFrames: n,
  playbackRate: a,
  loop: i
}) => i ? 1 / 0 : M6({
  durationInFrames: n
}) / (a ?? 1), r2 = (n) => Math.min(1, Math.max(0, n ?? 0)), a2 = (n, a) => {
  const i = r2(n), l = r2(a);
  return i + l > 1 ? [0.5, 0.5] : [i, l];
}, _p = ({
  cropLeft: n,
  cropRight: a,
  cropTop: i,
  cropBottom: l
}) => {
  const [u, s] = a2(n, a), [m, p] = a2(i, l);
  return { left: u, right: s, top: m, bottom: p };
}, c3 = ({
  left: n,
  right: a,
  top: i,
  bottom: l,
  style: u
}) => {
  if (n === 0 && a === 0 && i === 0 && l === 0)
    return null;
  const s = (g) => typeof g == "number" ? `${g}px` : g, m = s(u == null ? void 0 : u.borderRadius), p = [
    u == null ? void 0 : u.borderTopLeftRadius,
    u == null ? void 0 : u.borderTopRightRadius,
    u == null ? void 0 : u.borderBottomRightRadius,
    u == null ? void 0 : u.borderBottomLeftRadius
  ], h = m || (p.some((g) => g !== void 0) ? p.map((g) => s(g) ?? "0px").join(" ") : void 0), y = h ? ` round ${h}` : "";
  return `inset(${i * 100}% ${a * 100}% ${l * 100}% ${n * 100}%${y})`;
}, f3 = (n, a = "<Sequence />") => {
  for (const [i, l] of Object.entries(n))
    if (l !== void 0) {
      if (typeof l != "number" || !Number.isFinite(l))
        throw new TypeError(`The "${i}" prop of ${a} must be a finite number, but got ${String(l)}.`);
      if (l > 100)
        throw new RangeError(`The "${i}" prop of ${a} must be between 0 and 1, but got ${l}. The crop range is 0 to 1, not 0 to 100.`);
    }
}, Dp = pe.createContext(!1), Fc = /* @__PURE__ */ new WeakMap(), Ip = {
  createRef: () => {
    const n = { current: null };
    return Fc.set(n, []), n;
  },
  getNodes: (n) => Fc.get(n) ?? null,
  setNodes: (n, a) => {
    const i = Fc.get(n);
    (i == null ? void 0 : i.length) === a.length && i.every((l, u) => l === a[u]) || (n.current = a.length === 1 && a[0].nodeType === 1 ? a[0] : null, Fc.set(n, a));
  }
}, A6 = { then: () => {
} }, N6 = ({ children: n, dormant: a }) => {
  const i = d.useContext(Vf);
  if (a && i)
    throw A6;
  return n;
}, R0 = (n, a) => {
  if (Object.is(n, a))
    return !0;
  if (Array.isArray(n) && Array.isArray(a))
    return n.length === a.length && n.every((l, u) => R0(l, a[u]));
  if (!pe.isValidElement(n) || !pe.isValidElement(a) || n.type !== a.type || n.key !== a.key)
    return !1;
  const i = Object.keys(n.props);
  return i.length === Object.keys(a.props).length && i.every((l) => Object.prototype.hasOwnProperty.call(a.props, l) && (l === "children" ? R0(n.props.children, a.props.children) : Object.is(n.props[l], a.props[l])));
}, O6 = pe.memo(({ children: n }) => n, (n, a) => n.dormant && a.dormant && R0(n.children, a.children)), _6 = ({ children: n, dormant: a, frame: i }) => {
  const l = d.useContext(Jn), u = d.useContext(l ? Ou : kr), s = d.useContext(l ? T0 : Du), { id: m } = An();
  if (u === null)
    throw new Error("TimelineContext is missing");
  const { audioAndVideoTags: p } = u, h = d.useMemo(() => ({
    frame: { [m]: i },
    isPlaying: () => !1,
    isInsideFreeze: !0,
    audioAndVideoTags: p
  }), [p, i, m]);
  return /* @__PURE__ */ x.jsx(Jn.Provider, {
    value: a,
    children: /* @__PURE__ */ x.jsx(Ou.Provider, {
      value: a ? h : null,
      children: /* @__PURE__ */ x.jsx(T0.Provider, {
        value: a ? h : null,
        children: /* @__PURE__ */ x.jsx(kr.Provider, {
          value: a ? h : u,
          children: /* @__PURE__ */ x.jsx(Du.Provider, {
            value: a ? h : s,
            children: /* @__PURE__ */ x.jsx(pe.Activity, {
              mode: a && !l ? "hidden" : "visible",
              children: /* @__PURE__ */ x.jsx(N6, {
                dormant: a,
                children: n
              })
            })
          })
        })
      })
    })
  });
}, d3 = pe.useInsertionEffect ?? pe.useLayoutEffect, D6 = () => {
  const n = Pf(/* @__PURE__ */ new Set()), a = /* @__PURE__ */ new Map();
  let i = {}, l = ll, u = !1, s = !1;
  const m = () => {
    u || s || (u = !0, queueMicrotask(() => {
      if (u = !1, s)
        return;
      const p = [...a.values()].filter((y) => y.end > y.from).map((y) => {
        const g = i[y.compositionId] ?? 0;
        return {
          candidate: y,
          distance: Math.max(0, y.from - g, g - y.end)
        };
      }).sort((y, g) => y.distance - g.distance), h = /* @__PURE__ */ new Set();
      for (const { candidate: y } of p) {
        const g = [];
        let v = y;
        for (; v && !h.has(v.id) && (g.push(v.id), !(h.size + g.length > l)); )
          v = v.parent === null ? void 0 : a.get(v.parent);
        if (!(h.size + g.length > l)) {
          for (const b of g)
            h.add(b);
          if (h.size === l)
            break;
        }
      }
      n.setSnapshot((y) => y.size === h.size && [...y].every((g) => h.has(g)) ? y : h);
    }));
  };
  return {
    ...n,
    setSuspended: (p) => {
      s !== p && (s = p, m());
    },
    setLimit: (p) => {
      l !== p && (l = p, m());
    },
    setFrame: (p) => {
      i = p, m();
    },
    register: (p) => (a.set(p.id, p), m(), () => {
      a.delete(p.id), m();
    })
  };
}, m3 = d.createContext(null), I6 = d.createContext(null), h3 = /* @__PURE__ */ new Set(), p3 = d.createContext(h3), z6 = ({ children: n }) => {
  const a = d.useContext(qi), i = d.useContext(Hf), l = d.useContext(Vf), u = (i == null ? void 0 : i.limit) ?? ll, s = a && u > 0 && u !== 1 / 0, [m] = d.useState(D6), p = d.useContext(s && !l ? kr : I6), h = rr(m.subscribe, m.getSnapshot, m.getSnapshot), y = d.useMemo(() => s ? h.size > u ? new Set([...h].slice(0, u)) : h : h3, [s, u, h]);
  return d3(() => {
    m.setSuspended(l), m.setLimit(s ? u : 0), s && p !== null && m.setFrame(p.frame);
  }, [s, m, u, l, p]), /* @__PURE__ */ x.jsx(m3.Provider, {
    value: s ? m : null,
    children: /* @__PURE__ */ x.jsx(p3.Provider, {
      value: y,
      children: n
    })
  });
}, L6 = (n) => {
  const a = d.useContext(m3), i = d.useContext(qi), l = d.useContext(Hf), u = i && ((l == null ? void 0 : l.limit) ?? ll) === 1 / 0, s = d.useContext(p3), m = (n == null ? void 0 : n.id) ?? null, p = (n == null ? void 0 : n.parent) ?? null, h = (n == null ? void 0 : n.compositionId) ?? null, y = (n == null ? void 0 : n.from) ?? null, g = (n == null ? void 0 : n.end) ?? null, v = d.useMemo(() => m !== null && h !== null && y !== null && g !== null ? { id: m, parent: p, compositionId: h, from: y, end: g } : null, [m, p, h, y, g]);
  return d3(() => {
    if (a !== null && v !== null)
      return a.register(v);
  }, [a, v]), m !== null && (u || s.has(m));
}, j6 = {
  registerSequence: () => {
    throw new Error("SequenceManagerActionsContext not initialized");
  },
  updateSequence: () => {
    throw new Error("SequenceManagerActionsContext not initialized");
  },
  unregisterSequence: () => {
    throw new Error("SequenceManagerActionsContext not initialized");
  }
}, ai = pe.createContext(j6), Wu = pe.createContext(null), F6 = () => () => {
}, k6 = [], i2 = () => k6, Bf = pe.createContext(!1), zp = pe.createContext(null), P6 = () => {
  const n = d.useContext(Wu);
  return rr((n == null ? void 0 : n.subscribe) ?? F6, (n == null ? void 0 : n.getSnapshot) ?? i2, (n == null ? void 0 : n.getSnapshot) ?? i2);
}, Ju = pe.createContext({
  current: []
}), cl = pe.createContext(!1), Iu = pe.createContext(!1), V6 = ({ children: n, disabled: a }) => {
  const i = d.useContext(Iu);
  return pe.createElement(Iu.Provider, { value: i || a }, n);
}, fl = pe.createContext({
  setPreview: () => {
  },
  subscribe: () => () => {
  },
  getSnapshot: () => null
}), H6 = ({ children: n }) => {
  const [a] = d.useState(() => {
    let i = null;
    const l = /* @__PURE__ */ new Map();
    return {
      setPreview: (u) => {
        if ((i == null ? void 0 : i.runtimeValues) === (u == null ? void 0 : u.runtimeValues) && (i == null ? void 0 : i.effect) === (u == null ? void 0 : u.effect))
          return;
        const s = i == null ? void 0 : i.runtimeValues;
        i = u;
        const m = /* @__PURE__ */ new Set([s, u == null ? void 0 : u.runtimeValues]);
        for (const p of m)
          if (p !== void 0)
            for (const h of l.get(p) ?? [])
              h();
      },
      subscribe: (u, s) => {
        if (u === null)
          return () => {
          };
        let m = l.get(u);
        return m === void 0 && (m = /* @__PURE__ */ new Set(), l.set(u, m)), m.add(s), () => {
          m.delete(s), m.size === 0 && l.delete(u);
        };
      },
      getSnapshot: (u) => (i == null ? void 0 : i.runtimeValues) === u ? i.effect : null
    };
  });
  return /* @__PURE__ */ x.jsx(fl.Provider, {
    value: a,
    children: n
  });
}, v3 = (n) => {
  const a = d.useContext(fl), i = d.useCallback((u) => a.subscribe(n, u), [n, a]), l = d.useCallback(() => a.getSnapshot(n), [n, a]);
  return rr(i, l, l);
}, U6 = ({ children: n }) => {
  const a = d.useContext(qi), { isPlaying: i, subscribePlaying: l, seek: u } = d.useContext(Rn), [s, m] = d.useState(!1);
  return d.useEffect(() => {
    if (!a) {
      m(!1);
      return;
    }
    let p = null;
    const h = () => {
      m(i() || p !== null);
    }, y = l(h), g = u == null ? void 0 : u.subscribe(() => {
      m(!0), p !== null && clearTimeout(p), p = setTimeout(() => {
        p = null, h();
      }, 150);
    });
    return h(), () => {
      y(), g == null || g(), p !== null && clearTimeout(p);
    };
  }, [a, i, u, l]), /* @__PURE__ */ x.jsx(Vf.Provider, {
    value: s,
    children: n
  });
}, B6 = typeof window > "u" ? pe.useEffect : pe.useLayoutEffect, q6 = Vi(Ju.Provider), $6 = ({ children: n }) => {
  const { isStudio: a } = Ge(), i = gr(), l = d.useContext(cl), u = a || l, [s] = d.useState(() => String(Math.random())), [m, p] = d.useState(() => u && cp()), h = d.useRef(!1), y = d.useRef(!1), g = d.useRef(/* @__PURE__ */ new Set()), v = d.useRef(/* @__PURE__ */ new Map()), b = d.useRef(/* @__PURE__ */ new Map()), S = d.useRef(/* @__PURE__ */ new Map([
    [s, { sequences: [], sequenceIds: [] }]
  ])), C = d.useRef(!1), E = d.useRef(!1), A = d.useRef(null), N = d.useRef(null), [M] = d.useState(() => Pf([])), T = M.setSnapshot, I = d.useMemo(() => ({
    get current() {
      return M.getSnapshot();
    }
  }), [M]), L = d.useCallback((Y, W, re) => {
    if (C.current || E.current)
      return;
    const $ = b.current.get(Y) ?? S.current.get(Y);
    if (($ == null ? void 0 : $.sequences) === W && $.sequenceIds === re)
      return;
    const D = b.current.size > 0;
    b.current.set(Y, {
      sequences: W,
      sequenceIds: re
    }), !D && queueMicrotask(() => {
      const z = b.current;
      if (b.current = /* @__PURE__ */ new Map(), z.size === 0 || C.current || E.current)
        return;
      const U = g.current, ee = v.current;
      for (const [H, P] of z)
        H !== s && P.sequenceIds.length === 0 ? S.current.delete(H) : S.current.set(H, P);
      const oe = [...S.current.values()], fe = oe.flatMap((H) => H.sequences), ue = oe.flatMap((H) => H.sequenceIds);
      v.current = new Map(fe.map((H) => [H.id, H]));
      const _ = new Set(fe.map((H) => H.id)), j = new Map(ue.map((H, P) => [H, P]));
      if (N.current = ue, A.current = j, g.current = _, a && i === "trace")
        for (const H of fe)
          U.has(H.id) || dt.trace({ logLevel: i, tag: null }, `[Sequence registration] Registered "${H.displayName}" (${H.id}) after commit`, H);
      T((H) => x0({
        current: H,
        entries: fe,
        previousDescriptors: ee,
        previousKeys: U,
        nextKeys: _,
        getKey: (P) => P.id,
        order: j,
        orderProperty: "timelineOrder"
      }));
    });
  }, [a, i, s, T]), O = d.useCallback((Y, W) => {
    y.current || (h.current = !0, L(s, Y, W));
  }, [L, s]), k = d.useMemo(() => ({
    onCommitSequences: L,
    commitRegistrationRequested: u
  }), [L, u]);
  B6(() => {
    if (!u)
      return;
    let Y = !1;
    E.current = !1;
    const W = () => {
      C.current || (C.current = !0, b.current.clear(), queueMicrotask(() => {
        if (E.current)
          return;
        const $ = g.current;
        g.current = /* @__PURE__ */ new Set(), S.current.clear(), T((D) => D.filter((z) => !$.has(z.id))), p(!1);
      }));
    }, re = ($) => {
      const { detail: D } = $, z = D.sequenceManagers.find((oe) => oe.managerId === s);
      if (!z || m)
        return;
      const U = N.current;
      if (U === z.sequenceIds || U !== null && U.length === z.sequenceIds.length && U.every((oe, fe) => oe === z.sequenceIds[fe]))
        return;
      const ee = new Map(z.sequenceIds.map((oe, fe) => [
        oe,
        fe
      ]));
      N.current = z.sequenceIds, A.current = ee, queueMicrotask(() => {
        Y || T((oe) => {
          let fe = !1;
          const ue = oe.map((_) => {
            const j = ee.get(_.id) ?? null;
            return _.timelineOrder === j ? _ : (fe = !0, { ..._, timelineOrder: j });
          });
          return fe ? ue : oe;
        });
      });
    };
    return window.addEventListener(b0, re), window.addEventListener(ji, W), m && queueMicrotask(() => {
      Y || h.current || C.current || (y.current = !0, L(s, [], []), p(!1));
    }), () => {
      Y = !0, E.current = !0, window.removeEventListener(b0, re), window.removeEventListener(ji, W);
    };
  }, [
    u,
    s,
    T,
    m,
    L
  ]);
  const V = d.useCallback((Y) => {
    a && dt.trace({ logLevel: i, tag: null }, `[Sequence registration] Registered "${Y.displayName}" (${Y.id}) after commit`, Y), T((W) => {
      var re;
      return [
        ...W,
        {
          ...Y,
          timelineOrder: ((re = A.current) == null ? void 0 : re.get(Y.id)) ?? null
        }
      ];
    });
  }, [a, i, T]), q = d.useCallback((Y) => {
    T((W) => {
      var z;
      const re = W.findIndex((U) => U.id === Y.id);
      if (re === -1)
        return W;
      const $ = {
        ...Y,
        timelineOrder: ((z = A.current) == null ? void 0 : z.get(Y.id)) ?? null
      };
      if (Sp(W[re], $))
        return W;
      const D = [...W];
      return D[re] = $, D;
    });
  }, [T]), X = d.useCallback((Y) => {
    T((W) => W.filter((re) => re.id !== Y));
  }, [T]), G = d.useMemo(() => ({
    registerSequence: V,
    updateSequence: q,
    unregisterSequence: X
  }), [V, X, q]), J = d.useMemo(() => u ? {
    type: "sequence-manager",
    id: s,
    onCommit: m ? O : null
  } : null, [
    m,
    O,
    s,
    u
  ]);
  return /* @__PURE__ */ x.jsx(q6, {
    value: I,
    _remotionCommitMetadata: J,
    children: /* @__PURE__ */ x.jsx(zp.Provider, {
      value: k,
      children: /* @__PURE__ */ x.jsx(ai.Provider, {
        value: G,
        children: /* @__PURE__ */ x.jsx(Wu.Provider, {
          value: M,
          children: /* @__PURE__ */ x.jsx(Bf.Provider, {
            value: m,
            children: n
          })
        })
      })
    })
  });
}, Eu = typeof window > "u" ? pe.useEffect : pe.useLayoutEffect, G6 = pe.useInsertionEffect ?? Eu, Lp = pe.createContext(null), g3 = pe.createContext(null), Y6 = ({ children: n, dragOverridesSubscription: a, fromKeys: i }) => {
  const { isStudio: l } = Ge(), u = d.useContext(Hf), s = d.useContext(Bf), m = d.useContext(ai), p = d.useMemo(() => ({ ...a, manager: m }), [a, m]), h = d.useMemo(() => ({ manager: m, keys: i }), [i, m]);
  return /* @__PURE__ */ x.jsx(g3.Provider, {
    value: h,
    children: /* @__PURE__ */ x.jsx(Lp.Provider, {
      value: p,
      children: /* @__PURE__ */ x.jsx(qi.Provider, {
        value: ((u == null ? void 0 : u.limit) ?? ll) > 0 && l && s && typeof pe.Activity < "u",
        children: /* @__PURE__ */ x.jsx(U6, {
          children: /* @__PURE__ */ x.jsx(z6, {
            children: n
          })
        })
      })
    })
  });
}, xu = {}, K6 = /* @__PURE__ */ new Set(), M0 = {}, rn = (n) => `${n.absolutePath}\0${n.nodePath.join(".")}\0${n.sequenceKeys.join(".")}\0${n.effectKeys.map((a) => a.join(".")).join(".")}`, y3 = pe.createContext({
  propStatuses: {}
}), qf = pe.createContext({
  current: {}
}), jp = pe.createContext({
  subscribe: () => () => {
  },
  getSnapshot: () => null
}), b3 = {
  getDragOverrides: () => {
    throw new Error("VisualModeDragOverridesContext not initialized");
  },
  getEffectDragOverrides: () => {
    throw new Error("VisualModeDragOverridesContext not initialized");
  }
}, w3 = pe.createContext(b3), S3 = pe.createContext({ current: b3 }), Fp = (n, a) => {
  const i = d.useContext(Jn), [, l] = d.useState(0), u = rr(n, a, a);
  return G6(() => {
    if (i)
      return n(() => l((s) => s + 1));
  }, [i, n]), u;
}, E3 = (n) => {
  const a = d.useContext(Lp), i = d.useContext(ai), l = (a == null ? void 0 : a.manager) === i ? a : null, u = n === null ? null : rn(n), s = d.useCallback((p) => (l == null ? void 0 : l.subscribe(u, p)) ?? (() => {
  }), [u, l]), m = d.useCallback(() => (l == null ? void 0 : l.getSnapshot(u)) ?? xu, [u, l]);
  return Fp(s, m);
}, x3 = (n) => {
  const a = d.useContext(jp), i = n === null ? null : rn(n), l = d.useCallback((s) => a.subscribe(i, s), [i, a]), u = d.useCallback(() => a.getSnapshot(i), [i, a]);
  return Fp(l, u);
}, X6 = () => {
  const n = d.useContext(g3), a = d.useContext(ai);
  return (n == null ? void 0 : n.manager) === a ? n.keys : K6;
}, Q6 = (n) => {
  const a = d.useContext(Lp), i = d.useContext(ai), l = (a == null ? void 0 : a.manager) === i ? a : null, u = n === null ? null : rn(n), s = d.useCallback((p) => (l == null ? void 0 : l.subscribeEffects(u, p)) ?? (() => {
  }), [u, l]), m = d.useCallback(() => (l == null ? void 0 : l.getEffectSnapshot(u)) ?? M0, [u, l]);
  return Fp(s, m);
}, C3 = pe.createContext({
  setDragOverrides: () => {
    throw new Error("VisualModeSettersContext not initialized");
  },
  updateDragOverrides: () => {
    throw new Error("VisualModeSettersContext not initialized");
  },
  updateDragOverridesBatch: () => {
    throw new Error("VisualModeSettersContext not initialized");
  },
  remapDragOverrideFields: () => {
    throw new Error("VisualModeSettersContext not initialized");
  },
  clearDragOverrides: () => {
    throw new Error("VisualModeSettersContext not initialized");
  },
  setEffectDragOverrides: () => {
    throw new Error("VisualModeSettersContext not initialized");
  },
  updateEffectDragOverridesBatch: () => {
    throw new Error("VisualModeSettersContext not initialized");
  },
  remapEffectDragOverrideFields: () => {
    throw new Error("VisualModeSettersContext not initialized");
  },
  clearEffectDragOverrides: () => {
    throw new Error("VisualModeSettersContext not initialized");
  },
  setPropStatuses: () => {
    throw new Error("VisualModeSettersContext not initialized");
  },
  setPropStatusesBatch: () => {
    throw new Error("VisualModeSettersContext not initialized");
  },
  remapPropStatuses: () => {
    throw new Error("VisualModeSettersContext not initialized");
  }
}), T3 = pe.createContext(null), qo = (n, a) => `${rn(n)}.effects.${a}`, R3 = ({ children: n }) => {
  const [a, i] = d.useState(() => ({
    overrides: {},
    fromKeys: /* @__PURE__ */ new Set()
  })), l = a.overrides, u = d.useRef({
    snapshot: l,
    listeners: /* @__PURE__ */ new Map()
  }), [s, m] = d.useState({}), p = d.useRef({
    snapshot: s,
    byNode: /* @__PURE__ */ new Map(),
    listeners: /* @__PURE__ */ new Map()
  }), [h, y] = d.useState({}), g = d.useRef(h), v = d.useRef(h), b = d.useRef(/* @__PURE__ */ new Map());
  Eu(() => {
    const j = g.current;
    g.current = h;
    for (const [H, P] of b.current)
      if (j[H] !== h[H])
        for (const ne of P)
          ne();
  }, [h]);
  const S = d.useCallback((j) => {
    i((H) => {
      var se;
      const P = H.overrides;
      let ne = null, de = H.fromKeys;
      for (const { nodePath: ae, key: ce, value: ve } of j) {
        const we = rn(ae), xe = (se = (ne ?? P)[we]) == null ? void 0 : se[ce];
        xe === ve || (xe == null ? void 0 : xe.type) === "static" && ve.type === "static" && Object.is(xe.value, ve.value) || (ne === null && (ne = { ...P }), ne[we] === P[we] && (ne[we] = { ...P[we] }), ne[we][ce] = ve, ce === "from" && !de.has(we) && (de = new Set(de), de.add(we)));
      }
      return ne === null ? H : { overrides: ne, fromKeys: de };
    });
  }, []), C = d.useCallback((j, H, P) => S([{ nodePath: j, key: H, value: P }]), [S]), E = d.useCallback((j) => {
    j.length !== 0 && i((H) => {
      let { overrides: P, fromKeys: ne } = H;
      for (const { nodePath: de, update: se } of j) {
        const ae = rn(de), ce = P[ae] ?? xu, ve = se(ce);
        if (ve === ce)
          continue;
        const we = Object.keys(ve).length > 0;
        if (!we && P[ae] === void 0)
          continue;
        P === H.overrides && (P = { ...P }), we ? P[ae] = ve : delete P[ae];
        const xe = ve.from !== void 0;
        ne.has(ae) !== xe && (ne === H.fromKeys && (ne = new Set(ne)), xe ? ne.add(ae) : ne.delete(ae));
      }
      return P === H.overrides ? H : { overrides: P, fromKeys: ne };
    });
  }, []), A = d.useCallback((j, H) => E([{ nodePath: j, update: H }]), [E]), N = d.useCallback((j) => {
    i((H) => {
      var ce;
      const P = j.flatMap((ve) => {
        const we = rn(ve.previousNodePath), xe = ve.nodePath ? rn(ve.nodePath) : null;
        if (we === xe)
          return [];
        const je = Object.entries(ve.fields).filter(([Ce, Re]) => {
          var Pe;
          return ((Pe = H.overrides[we]) == null ? void 0 : Pe[Ce]) === Re;
        });
        return je.length > 0 ? [{ previousKey: we, key: xe, fields: je }] : [];
      });
      if (P.length === 0)
        return H;
      const ne = { ...H.overrides }, de = /* @__PURE__ */ new Set(), se = (ve) => (de.has(ve) || (de.add(ve), ne[ve] = { ...ne[ve] }), ne[ve]);
      for (const { previousKey: ve, fields: we } of P) {
        const xe = se(ve);
        for (const [je] of we)
          delete xe[je];
      }
      for (const { key: ve, fields: we } of P)
        if (ve !== null)
          for (const [xe, je] of we)
            ((ce = ne[ve]) == null ? void 0 : ce[xe]) === void 0 && (se(ve)[xe] = je);
      let { fromKeys: ae } = H;
      for (const ve of de) {
        const we = ne[ve].from !== void 0;
        Object.keys(ne[ve]).length === 0 && delete ne[ve], ae.has(ve) !== we && (ae === H.fromKeys && (ae = new Set(ae)), we ? ae.add(ve) : ae.delete(ve));
      }
      return { overrides: ne, fromKeys: ae };
    });
  }, []), M = d.useCallback((j, H) => {
    if (j === null)
      return () => {
      };
    let P = u.current.listeners.get(j);
    return P || (P = /* @__PURE__ */ new Set(), u.current.listeners.set(j, P)), P.add(H), () => {
      P.delete(H), P.size === 0 && u.current.listeners.delete(j);
    };
  }, []), T = d.useCallback((j) => j === null ? xu : u.current.snapshot[j] ?? xu, []);
  Eu(() => {
    const j = u.current.snapshot;
    u.current.snapshot = l;
    for (const H of /* @__PURE__ */ new Set([
      ...Object.keys(j),
      ...Object.keys(l)
    ]))
      if (j[H] !== l[H])
        for (const P of u.current.listeners.get(H) ?? [])
          P();
  }, [l]);
  const I = d.useCallback((j, H) => {
    if (j === null)
      return () => {
      };
    let P = p.current.listeners.get(j);
    return P || (P = /* @__PURE__ */ new Set(), p.current.listeners.set(j, P)), P.add(H), () => {
      P.delete(H), P.size === 0 && p.current.listeners.delete(j);
    };
  }, []), L = d.useCallback((j) => j === null ? M0 : p.current.byNode.get(j) ?? M0, []);
  Eu(() => {
    const j = p.current.snapshot, H = new Map(p.current.byNode), P = /* @__PURE__ */ new Set();
    for (const ne of /* @__PURE__ */ new Set([
      ...Object.keys(j),
      ...Object.keys(s)
    ])) {
      if (j[ne] === s[ne])
        continue;
      const de = ne.lastIndexOf(".effects.");
      if (de === -1)
        throw new Error("Invalid effect drag override key");
      const se = ne.slice(0, de), ae = ne.slice(de + 9);
      P.has(se) || (H.set(se, { ...H.get(se) }), P.add(se));
      const ce = H.get(se);
      s[ne] === void 0 ? delete ce[ae] : ce[ae] = s[ne];
    }
    for (const ne of P)
      Object.keys(H.get(ne)).length === 0 && H.delete(ne);
    p.current.snapshot = s, p.current.byNode = H;
    for (const ne of P)
      for (const de of p.current.listeners.get(ne) ?? [])
        de();
  }, [s]);
  const O = d.useCallback((j) => {
    i((H) => {
      const P = H.overrides, ne = rn(j);
      if (!P[ne])
        return H;
      const de = { ...P };
      delete de[ne];
      const se = H.fromKeys.has(ne) ? new Set(H.fromKeys) : H.fromKeys;
      return se.delete(ne), { overrides: de, fromKeys: se };
    });
  }, []), k = d.useCallback((j) => {
    m((H) => {
      var ne;
      let P = null;
      for (const { nodePath: de, effectIndex: se, key: ae, value: ce } of j) {
        const ve = qo(de, se), we = (ne = (P ?? H)[ve]) == null ? void 0 : ne[ae];
        we === ce || (we == null ? void 0 : we.type) === "static" && ce.type === "static" && Object.is(we.value, ce.value) || (P === null && (P = { ...H }), P[ve] === H[ve] && (P[ve] = { ...H[ve] }), P[ve][ae] = ce);
      }
      return P ?? H;
    });
  }, []), V = d.useCallback((j, H, P, ne) => k([{ nodePath: j, effectIndex: H, key: P, value: ne }]), [k]), q = d.useCallback((j) => {
    j.length !== 0 && m((H) => {
      let P = H;
      for (const { nodePath: ne, effectIndex: de, update: se } of j) {
        const ae = qo(ne, de), ce = P[ae] ?? xu, ve = se(ce);
        if (ve === ce)
          continue;
        const we = Object.keys(ve).length > 0;
        !we && P[ae] === void 0 || (P === H && (P = { ...H }), we ? P[ae] = ve : delete P[ae]);
      }
      return P;
    });
  }, []), X = d.useCallback((j) => {
    m((H) => {
      var ae;
      const P = j.flatMap((ce) => {
        const ve = qo(ce.previousNodePath, ce.effectIndex), we = ce.nodePath ? qo(ce.nodePath, ce.effectIndex) : null;
        if (ve === we)
          return [];
        const xe = Object.entries(ce.fields).filter(([je, Ce]) => {
          var Re;
          return ((Re = H[ve]) == null ? void 0 : Re[je]) === Ce;
        });
        return xe.length > 0 ? [{ previousKey: ve, key: we, fields: xe }] : [];
      });
      if (P.length === 0)
        return H;
      const ne = { ...H }, de = /* @__PURE__ */ new Set(), se = (ce) => (de.has(ce) || (de.add(ce), ne[ce] = { ...ne[ce] }), ne[ce]);
      for (const { previousKey: ce, fields: ve } of P) {
        const we = se(ce);
        for (const [xe] of ve)
          delete we[xe];
      }
      for (const { key: ce, fields: ve } of P)
        if (ce !== null)
          for (const [we, xe] of ve)
            ((ae = ne[ce]) == null ? void 0 : ae[we]) === void 0 && (se(ce)[we] = xe);
      for (const ce of de)
        Object.keys(ne[ce]).length === 0 && delete ne[ce];
      return ne;
    });
  }, []), G = d.useCallback((j, H) => {
    m((P) => {
      const ne = qo(j, H);
      if (!P[ne])
        return P;
      const de = { ...P };
      return delete de[ne], de;
    });
  }, []), J = d.useCallback((j) => {
    const H = v.current, P = j(H);
    P !== H && (v.current = P, y(P));
  }, []), Y = d.useCallback((j) => {
    j.length !== 0 && J((H) => {
      let P = H;
      for (const { nodePath: ne, update: de } of j) {
        const se = rn(ne), ae = P[se], ce = de(ae);
        ce !== ae && (P === H && (P = { ...H }), P[se] = ce);
      }
      return P;
    });
  }, [J]), W = d.useCallback((j, H) => Y([{ nodePath: j, update: H }]), [Y]), re = d.useCallback((j) => {
    J((H) => {
      const P = { ...H };
      for (const ne of j)
        delete P[rn(ne.previousNodePath)];
      for (const ne of j)
        ne.nodePath !== null && ne.result !== null && (P[rn(ne.nodePath)] = ne.result);
      return P;
    });
  }, [J]), $ = d.useMemo(() => ({
    subscribe: M,
    getSnapshot: T,
    subscribeEffects: I,
    getEffectSnapshot: L
  }), [
    T,
    L,
    M,
    I
  ]), D = d.useCallback((j) => l[rn(j)] ?? {}, [l]), z = d.useCallback((j, H) => s[qo(j, H)] ?? {}, [s]), U = d.useMemo(() => ({
    propStatuses: h
  }), [h]), ee = d.useMemo(() => ({
    subscribe: (j, H) => {
      if (j === null)
        return () => {
        };
      let P = b.current.get(j);
      return P || (P = /* @__PURE__ */ new Set(), b.current.set(j, P)), P.add(H), () => {
        P.delete(H), P.size === 0 && b.current.delete(j);
      };
    },
    getSnapshot: (j) => j === null ? null : v.current[j] ?? null
  }), []), oe = d.useMemo(() => ({
    getDragOverrides: D,
    getEffectDragOverrides: z
  }), [D, z]), fe = d.useRef(oe);
  Eu(() => {
    fe.current = oe;
  }, [oe]);
  const ue = d.useMemo(() => ({
    setDragOverrides: C,
    updateDragOverrides: A,
    updateDragOverridesBatch: E,
    remapDragOverrideFields: N,
    clearDragOverrides: O,
    setEffectDragOverrides: V,
    updateEffectDragOverridesBatch: q,
    remapEffectDragOverrideFields: X,
    clearEffectDragOverrides: G,
    setPropStatuses: W,
    setPropStatusesBatch: Y,
    remapPropStatuses: re
  }), [
    C,
    A,
    E,
    N,
    O,
    V,
    q,
    X,
    G,
    W,
    Y,
    re
  ]), _ = d.useMemo(() => ({ setDragOverridesBatch: S, setEffectDragOverridesBatch: k }), [S, k]);
  return /* @__PURE__ */ x.jsx($6, {
    children: /* @__PURE__ */ x.jsx(H6, {
      children: /* @__PURE__ */ x.jsx(qf.Provider, {
        value: g,
        children: /* @__PURE__ */ x.jsx(jp.Provider, {
          value: ee,
          children: /* @__PURE__ */ x.jsx(y3.Provider, {
            value: U,
            children: /* @__PURE__ */ x.jsx(Y6, {
              dragOverridesSubscription: $,
              fromKeys: a.fromKeys,
              children: /* @__PURE__ */ x.jsx(w3.Provider, {
                value: oe,
                children: /* @__PURE__ */ x.jsx(S3.Provider, {
                  value: fe,
                  children: /* @__PURE__ */ x.jsx(C3.Provider, {
                    value: ue,
                    children: /* @__PURE__ */ x.jsx(T3.Provider, {
                      value: _,
                      children: n
                    })
                  })
                })
              })
            })
          })
        })
      })
    })
  });
}, Fi = d.createContext(null), M3 = d.createContext({
  premountFramesRemaining: 0
}), Vr = ({
  from: n,
  durationInFrames: a,
  premountFor: i,
  postmountFor: l,
  style: u,
  styleWhilePremounted: s,
  styleWhilePostmounted: m,
  hideWhilePremounted: p
}) => {
  const h = d.useContext(M3), y = Ge(), { fps: g } = An(), v = d.useContext(ua), b = i ?? Math.round(v * g), S = l ?? 0, C = !y.isRendering && (b !== 0 || S !== 0), E = Uf(C) - h.premountFramesRemaining, A = n + a, N = d.useContext(at), M = s3({
    absoluteFrame: Ap(C),
    cumulatedFrom: N ? N.cumulatedFrom + N.relativeFrom : 0,
    from: n,
    parentPlaybackRate: (N == null ? void 0 : N.playbackRate) ?? 1,
    durationInFrames: a
  }), T = !y.isRendering && E - n < -M && E - (n - b) >= -M, I = !y.isRendering && E - A >= -M && E - (A + S) < -M, L = T || I, O = T ? n : I ? n + a - 1 : 0, k = d.useMemo(() => L ? {
    ...u,
    ...p === "opacity" ? { opacity: 0 } : { display: "none" },
    pointerEvents: "none",
    ...T ? s : {},
    ...I ? m : {}
  } : u, [
    L,
    p,
    I,
    T,
    u,
    m,
    s
  ]);
  return {
    effectivePremountFor: b,
    effectivePostmountFor: S,
    premountingActive: T,
    postmountingActive: I,
    isPremountingOrPostmounting: L,
    freezeFrame: O,
    premountingStyle: k
  };
}, o2 = typeof window > "u" ? d.useEffect : d.useLayoutEffect, A3 = ({
  getSequence: n,
  id: a
}) => {
  const { registerSequence: i, unregisterSequence: l, updateSequence: u } = d.useContext(ai), s = d.useContext(Iu), m = d.useContext(Bf), p = d.useRef(n);
  o2(() => {
    p.current = n;
  }, [n]);
  const h = d.useRef(null), y = n !== null && !s && !m, g = d.useMemo(() => m && !s && n !== null ? n() : null, [m, n, s]);
  return d.useEffect(() => {
    if (!y)
      return;
    const v = p.current;
    if (v === null)
      throw new Error("Expected a sequence registration getter");
    return i(v()), h.current = v, () => {
      h.current = null, l(a);
    };
  }, [a, i, y, l]), o2(() => {
    m || s || n === null || h.current === null || h.current === n || (u(n()), h.current = n);
  }, [
    m,
    n,
    s,
    u
  ]), g;
}, Z6 = (n, a) => {
  for (const i of a) {
    const l = i.split("."), u = [n];
    let s = n;
    for (let m = 0; m < l.length - 1; m++) {
      const p = l[m], h = s[p];
      if (h == null) {
        s = null;
        break;
      }
      s = h, u.push(s);
    }
    if (s !== null) {
      delete s[l[l.length - 1]];
      for (let m = u.length - 1; m > 0; m--) {
        const p = u[m];
        if (Object.keys(p).length === 0) {
          const h = l[m - 1];
          delete u[m - 1][h];
        } else
          break;
      }
    }
  }
  return n;
}, A0 = null, W6 = (n) => {
  A0 = n;
}, Cu = ({
  easing: n,
  forceSpringAllowTail: a
}) => {
  switch (n.type) {
    case "linear":
      return tl.linear;
    case "step1":
      return tl.step1;
    case "spring":
      return tl.spring({
        allowTail: a ?? n.allowTail ?? void 0,
        damping: n.damping,
        durationRestThreshold: n.durationRestThreshold ?? void 0,
        mass: n.mass,
        overshootClamping: n.overshootClamping,
        stiffness: n.stiffness
      });
    case "bezier":
      return fw(n.x1, n.y1, n.x2, n.y2);
    default:
      throw new TypeError(`Unsupported easing: ${JSON.stringify(n)}`);
  }
}, J6 = ({
  forceSpringAllowTail: n,
  status: a
}) => {
  if (a.interpolationFunction !== "interpolate" || a.keyframes.length === 0)
    return null;
  const i = [...a.keyframes].sort((s, m) => s.frame - m.frame), l = i.map((s) => s.frame), u = i.map((s) => s.value);
  if (!u.every((s) => typeof s == "number"))
    return null;
  try {
    const s = Bx({
      inputRange: l,
      outputRange: u,
      options: {
        easing: a.easing.map((m) => Cu({ easing: m, forceSpringAllowTail: n })),
        extrapolateLeft: a.clamping.left,
        extrapolateRight: a.clamping.right,
        output: a.output,
        posterize: a.posterize
      }
    });
    return (m) => {
      try {
        return s(m);
      } catch {
        return null;
      }
    };
  } catch {
    return null;
  }
}, es = ({
  frame: n,
  forceSpringAllowTail: a,
  status: i
}) => {
  const { keyframes: l, easing: u, clamping: s, interpolationFunction: m } = i;
  if (l.length === 0)
    return null;
  const p = [...l].sort((g, v) => g.frame - v.frame), h = p.map((g) => g.frame), y = p.map((g) => g.value);
  if (m === "interpolatePaths") {
    if (!y.every((g) => typeof g == "string"))
      return null;
    if (l.length === 1)
      return y[0];
    if (!A0 || s.left === "identity" || s.right === "identity")
      return null;
    try {
      return A0(n, h, y, {
        easing: u.map((g) => Cu({ easing: g, forceSpringAllowTail: a })),
        extrapolateLeft: s.left,
        extrapolateRight: s.right,
        posterize: i.posterize
      });
    } catch {
      return null;
    }
  }
  if (m === "interpolateColors") {
    if (!y.every((g) => typeof g == "string"))
      return null;
    if (l.length === 1)
      return y[0];
    try {
      return Jx(n, h, y, {
        easing: u.map((g) => Cu({ easing: g, forceSpringAllowTail: a })),
        posterize: i.posterize
      });
    } catch {
      return null;
    }
  }
  if (m !== "interpolate")
    return null;
  try {
    return ni(n, h, y, {
      easing: u.map((g) => Cu({ easing: g, forceSpringAllowTail: a })),
      extrapolateLeft: s.left,
      extrapolateRight: s.right,
      output: i.output,
      posterize: i.posterize
    });
  } catch {
    return null;
  }
}, $f = ({
  frame: n,
  status: a
}) => n * (a.keyframePlaybackRateAdjustment ?? 1) - (a.keyframeDisplayOffsetAdjustment ?? 0), zu = ({
  dragOverrideValue: n,
  frame: a
}) => {
  if (n === void 0)
    return { type: "none" };
  if (n.type === "static")
    return { type: "resolved", value: n.value };
  if (a === null)
    return { type: "none" };
  const i = es({
    forceSpringAllowTail: null,
    frame: $f({
      frame: a,
      status: n.status
    }),
    status: n.status
  });
  return i === null ? { type: "none" } : { type: "resolved", value: i };
}, N3 = ({
  propStatus: n,
  dragOverrideValue: a,
  defaultValue: i,
  frame: l = null,
  shouldResortToDefaultValueIfUndefined: u = !1
}) => {
  const s = zu({
    dragOverrideValue: a,
    frame: l
  });
  return s.type === "resolved" && s.value !== void 0 ? s.value : n.status === "keyframed" ? l !== null ? es({
    forceSpringAllowTail: null,
    frame: $f({ frame: l, status: n }),
    status: n
  }) : u ? i : void 0 : n.codeValue === void 0 && u ? i : n.codeValue;
}, ia = /* @__PURE__ */ new Map(), $o = /* @__PURE__ */ new Set(), Go = (n) => JSON.stringify([n.absolutePath, n.nodePath]), Lr = {
  get: (n, a) => {
    var i;
    return ((i = ia.get(Go(n))) == null ? void 0 : i.get(a)) ?? null;
  },
  set: (n, a, i) => {
    const l = Go(n), u = ia.get(l);
    if (((u == null ? void 0 : u.get(a)) ?? null) !== i) {
      if (i === null)
        u == null || u.delete(a), (u == null ? void 0 : u.size) === 0 && ia.delete(l);
      else {
        const s = u ?? /* @__PURE__ */ new Map();
        s.set(a, i), ia.set(l, s);
      }
      for (const s of $o)
        s(n);
    }
  },
  copy: (n, a, i) => {
    const l = Lr.get(n, a);
    l !== null && Lr.set(n, i, l);
  },
  removeNode: (n) => {
    if (ia.delete(Go(n)))
      for (const a of $o)
        a(n);
  },
  remap: (n) => {
    const a = n.map(({ oldNodePath: i, nodePath: l }) => ({
      oldNodePath: i,
      nodePath: l,
      props: ia.get(Go(i))
    }));
    for (const { oldNodePath: i } of a)
      ia.delete(Go(i));
    for (const { nodePath: i, props: l } of a)
      i !== null && l && ia.set(Go(i), l);
    for (const { oldNodePath: i, nodePath: l } of a) {
      for (const u of $o)
        u(i);
      if (l !== null)
        for (const u of $o)
          u(l);
    }
  },
  clear: () => ia.clear(),
  subscribe: (n) => ($o.add(n), () => {
    $o.delete(n);
  })
}, rt = /* @__PURE__ */ new Map(), N0 = /* @__PURE__ */ new Set(), Kc = /* @__PURE__ */ new Map(), O0 = /* @__PURE__ */ new Set(), mf = /* @__PURE__ */ new Set(), Zo = null, Xc = 0, e8 = 0, kp = [], t8 = [], xt = (n) => JSON.stringify([n.absolutePath, n.nodePath]), hf = (n, a, i) => {
  const { action: l } = i;
  if (l.type === "restore") {
    const p = new Set(l.fromItems.map((v) => v.id)), h = new Set(l.items.map((v) => v.id)), y = new Map(a.filter((v) => l.movedIds.includes(v.id)).map((v) => [v.id, v])), g = a.filter((v) => (!p.has(v.id) || h.has(v.id)) && !y.has(v.id));
    for (let v = 0; v < l.items.length; v++) {
      const b = l.items[v], S = g.findIndex((T) => T.id === b.id);
      if (!y.has(b.id) && (p.has(b.id) || S !== -1))
        continue;
      const E = y.get(b.id) ?? n.recipes.get(b.id) ?? b, A = l.items.slice(v + 1).find((T) => g.some((I) => I.id === T.id)), N = l.items.slice(0, v).reverse().find((T) => g.some((I) => I.id === T.id)), M = A ? g.findIndex((T) => T.id === A.id) : N ? g.findIndex((T) => T.id === N.id) + 1 : g.length;
      g.splice(M, 0, E);
    }
    return g;
  }
  if (l.type === "delete")
    return l.ids.some((p) => !a.some((h) => h.id === p)) ? null : a.filter((p) => !l.ids.includes(p.id));
  if (l.type === "duplicate")
    return l.ids.some((p) => !a.some((h) => h.id === p)) ? null : a.flatMap((p) => {
      const h = l.ids.indexOf(p.id);
      return h === -1 ? [p] : [p, n.recipes.get(i.addedIds[h])];
    });
  if (l.beforeId !== null && !a.some((p) => p.id === l.beforeId))
    return null;
  if (l.type === "add") {
    const p = l.beforeId === null ? a.length : a.findIndex((h) => h.id === l.beforeId);
    return [
      ...a.slice(0, p),
      n.recipes.get(i.addedIds[0]),
      ...a.slice(p)
    ];
  }
  const u = a.filter((p) => l.ids.includes(p.id));
  if (u.length !== l.ids.length)
    return null;
  if (l.beforeId !== null && l.ids.includes(l.beforeId))
    return a;
  const s = a.filter((p) => !l.ids.includes(p.id)), m = l.beforeId === null ? s.length : s.findIndex((p) => p.id === l.beforeId);
  return [
    ...s.slice(0, m),
    ...u,
    ...s.slice(m)
  ];
}, jr = (n) => {
  let a = n.compiled, i = n.compiled;
  for (const m of n.operations) {
    if (m.status !== "queued" && m.status !== "acknowledged")
      continue;
    const p = hf(n, a, m);
    if (p === null) {
      m.status = "cancelled";
      continue;
    }
    m.beforeItems = a, m.afterItems = p, a = p, m.status === "acknowledged" && (i = hf(n, i, m) ?? i);
  }
  n.operations.some((m) => m.status === "queued" || m.status === "acknowledged") || (n.frozenRuntime = !1, n.refreshMutationIds.clear());
  const l = new Map(n.compiled.map((m, p) => [m.id, p])), u = new Map(i.map((m, p) => [m.id, p])), s = (m) => {
    let p = m;
    const h = /* @__PURE__ */ new Set();
    for (; !l.has(p.id) && p.originId !== null && !h.has(p.id); ) {
      h.add(p.id);
      const g = n.recipes.get(p.originId);
      if (!g)
        break;
      p = g;
    }
    const y = l.get(p.id) ?? null;
    return {
      ...m,
      descriptor: y === null ? p.descriptor : null,
      sourceIndex: y,
      runtimeSourceIndex: y,
      persistedIndex: u.get(m.id) ?? null,
      propStatuses: Lr.get(n.nodePath, m.id)
    };
  };
  n.snapshot = {
    nodePath: n.nodePath,
    compiledItems: n.compiled.map(s),
    persistedItems: i.map(s),
    items: a.map(s),
    operations: [...n.operations]
  };
}, Wn = (n) => {
  kp = [...rt.values()].map((a) => a.snapshot);
  for (const a of new Set(n))
    for (const i of Kc.get(a) ?? [])
      i();
  for (const a of N0)
    a();
}, O3 = (n) => {
  let a = -1;
  for (let l = 0; l < n.operations.length; l++) {
    const u = n.operations[l];
    if (u.status === "queued")
      break;
    u.status === "acknowledged" && u.mutationId !== null && O0.has(u.mutationId) && (a = l);
  }
  if (a === -1)
    return !1;
  let { compiled: i } = n;
  for (const l of n.operations.splice(0, a + 1))
    l.status === "acknowledged" && (i = hf(n, i, l) ?? i, l.status = "settled");
  n.compiled = i.map((l) => ({
    ...l,
    originId: l.id,
    descriptor: null
  }));
  for (const l of n.compiled)
    n.recipes.set(l.id, l);
  return jr(n), !0;
}, _3 = (n, a) => {
  if (n === null)
    return () => {
    };
  const i = Kc.get(n) ?? /* @__PURE__ */ new Set();
  return i.add(a), Kc.set(n, i), () => {
    i.delete(a), i.size === 0 && Kc.delete(n);
  };
}, l2 = (n, a) => {
  const i = xt(n), l = rt.get(i);
  if (l)
    return l;
  const u = a.map((m) => {
    const p = `effect-${++Xc}`;
    return { id: p, definition: m, originId: p, descriptor: null };
  }), s = {
    nodePath: n,
    compiled: u,
    operations: [],
    recipes: new Map(u.map((m) => [m.id, m])),
    frozenRuntime: !1,
    refreshPending: !1,
    refreshMutationIds: /* @__PURE__ */ new Set(),
    refreshSourceRevision: null,
    snapshot: {
      nodePath: n,
      compiledItems: [],
      persistedItems: [],
      items: [],
      operations: []
    }
  };
  return jr(s), rt.set(i, s), kp = [...rt.values()].map((m) => m.snapshot), s;
};
Lr.subscribe((n) => {
  const a = rt.get(xt(n));
  a && (jr(a), Wn([xt(n)]));
});
var u2 = (n, a) => {
  const i = rt.get(xt(n));
  return i != null && i.recipes.has(a) ? i : [...rt.values()].find((l) => l.recipes.has(a));
}, Qc = () => {
  const n = [];
  for (const [a, i] of rt)
    !i.frozenRuntime || i.refreshPending || i.refreshSourceRevision !== null && i.refreshSourceRevision === Zo && [...i.refreshMutationIds].some((l) => !mf.has(l)) || (i.frozenRuntime = !1, i.refreshMutationIds.clear(), jr(i), n.push(a));
  return n;
}, s2 = (n, a) => {
  const i = /* @__PURE__ */ new Set();
  for (const u of n) {
    const s = rt.get(xt(u.nodePath));
    !s || u.status !== "queued" || (u.status = "acknowledged", u.mutationId = a, i.add(s));
  }
  mf.add(a);
  const l = [];
  for (const u of i)
    jr(u), O3(u), l.push(xt(u.nodePath));
  l.push(...Qc()), l.length > 0 && Wn(l);
}, Zc = {
  get: (n) => {
    var a;
    return ((a = rt.get(xt(n))) == null ? void 0 : a.snapshot) ?? null;
  },
  getItems: (n, a) => {
    const i = a === null ? rt.get(xt(n)) : l2(n, a);
    return (i == null ? void 0 : i.snapshot.items) ?? t8;
  },
  getSnapshot: () => kp,
  startSourceMutation: (n) => {
    Zo = n;
  },
  finishSourceMutation: (n) => {
    Zo === n && (Zo = null);
    const a = Qc();
    a.length > 0 && Wn(a);
  },
  startRefresh: () => {
    for (const n of rt.values())
      n.operations.some((a) => a.status === "queued" || a.status === "acknowledged") && (n.frozenRuntime = !0, n.refreshPending = !0, n.refreshSourceRevision = Zo);
  },
  acknowledgeMutation: (n) => {
    mf.add(n);
    const a = Qc();
    a.length > 0 && Wn(a);
  },
  getPropStatuses: (n, a) => {
    const i = u2(n, a);
    return i ? Lr.get(i.nodePath, a) : null;
  },
  setPropStatuses: (n, a, i) => {
    const l = u2(n, a);
    l && Lr.set(l.nodePath, a, i);
  },
  subscribe: (n) => (N0.add(n), () => {
    N0.delete(n);
  }),
  subscribeToNode: (n, a) => _3(xt(n), a),
  begin: ({
    nodePath: n,
    definitions: a,
    action: i
  }) => {
    var m;
    const l = l2(n, a);
    if (i.type === "restore")
      for (const p of i.items)
        l.recipes.has(p.id) || l.recipes.set(p.id, p);
    const u = i.type === "add" ? [
      {
        id: `effect-${++Xc}`,
        definition: i.definition,
        originId: null,
        descriptor: i.descriptor
      }
    ] : i.type === "duplicate" ? i.ids.map((p) => {
      const h = l.snapshot.items.find((y) => y.id === p);
      if (!h)
        throw new Error("The effect is no longer available.");
      return {
        id: `effect-${++Xc}`,
        definition: h.definition,
        originId: p,
        descriptor: null
      };
    }) : [];
    for (const p of u)
      l.recipes.set(p.id, p);
    const s = {
      id: ++e8,
      get nodePath() {
        return l.nodePath;
      },
      addedIds: u.map((p) => p.id),
      action: i.type === "add" ? {
        type: "add",
        beforeId: i.index === null ? null : ((m = l.snapshot.items[i.index]) == null ? void 0 : m.id) ?? null
      } : i,
      status: "queued",
      mutationId: null,
      beforeItems: l.snapshot.items,
      afterItems: l.snapshot.items
    };
    return l.operations.push(s), i.type === "duplicate" && i.ids.forEach((p, h) => Lr.copy(l.nodePath, p, u[h].id)), jr(l), Wn([xt(l.nodePath)]), s;
  },
  resolveIndex: (n, a) => {
    var l;
    const i = ((l = rt.get(xt(n))) == null ? void 0 : l.snapshot.persistedItems.findIndex((u) => u.id === a)) ?? -1;
    return i < 0 ? null : i;
  },
  getItemsAfterOperation: (n) => {
    const a = rt.get(xt(n.nodePath));
    if (!a)
      return null;
    let i = a.compiled;
    for (const l of a.operations) {
      if (l.status === "queued" || l.status === "acknowledged") {
        const u = hf(a, i, l);
        if (u === null)
          return null;
        i = u;
      }
      if (l === n)
        return i;
    }
    return null;
  },
  getOperationStatus: (n) => n.status,
  setAddedDescriptor: (n, a) => {
    const i = rt.get(xt(n.nodePath));
    if (!i || n.action.type !== "add" || n.status === "failed" || n.status === "cancelled" || n.status === "settled")
      return;
    const l = n.addedIds[0];
    if (i.recipes.get(l)) {
      for (const s of i.recipes.values()) {
        let m = s;
        const p = /* @__PURE__ */ new Set();
        for (; m.id !== l && m.originId !== null && !p.has(m.id); ) {
          p.add(m.id);
          const h = i.recipes.get(m.originId);
          if (!h)
            break;
          m = h;
        }
        m.id === l && i.recipes.set(s.id, {
          ...s,
          definition: a.definition,
          descriptor: s.id === l ? a : s.descriptor
        });
      }
      jr(i), Wn([xt(i.nodePath)]);
    }
  },
  acknowledge: (n, a) => s2([n], a),
  acknowledgeOperations: s2,
  settle: (n) => {
    for (const i of n)
      O0.add(i);
    const a = [];
    for (const [i, l] of rt) {
      if (l.frozenRuntime) {
        l.refreshPending = !1;
        for (const u of n)
          l.refreshMutationIds.add(u);
      }
      O3(l) && a.push(i);
    }
    a.push(...Qc()), a.length > 0 && Wn(a);
  },
  rollback: (n) => {
    const a = rt.get(xt(n.nodePath));
    !a || n.status === "settled" || n.status === "failed" || n.status === "cancelled" || (n.status = "failed", jr(a), Wn([xt(a.nodePath)]));
  },
  remap: (n) => {
    const a = n.map(({ oldNodePath: l, nodePath: u }) => ({
      oldKey: xt(l),
      nodePath: u,
      entry: rt.get(xt(l))
    }));
    for (const { oldKey: l } of a)
      rt.delete(l);
    Lr.remap(n);
    const i = [];
    for (const { oldKey: l, nodePath: u, entry: s } of a) {
      if (!s)
        continue;
      if (i.push(l), u === null) {
        for (const p of s.operations)
          p.status === "queued" && (p.status = "cancelled");
        continue;
      }
      s.nodePath = u;
      const m = xt(u);
      rt.set(m, s), i.push(m), jr(s);
    }
    Wn(i);
  },
  clear: () => {
    const n = [...rt.keys()];
    for (const a of rt.values())
      for (const i of a.operations)
        i.status === "queued" && (i.status = "cancelled");
    rt.clear(), Lr.clear(), O0.clear(), mf.clear(), Zo = null, Wn(n);
  },
  invalidateFile: (n) => {
    const a = [];
    for (const [i, l] of rt)
      if (l.nodePath.absolutePath === n) {
        for (const u of l.operations)
          (u.status === "queued" || u.status === "acknowledged") && (u.status = "cancelled");
        rt.delete(i), Lr.removeNode(l.nodePath), a.push(i);
      }
    a.length > 0 && Wn(a);
  },
  reconcile: (n, a) => {
    const i = rt.get(xt(n));
    if (!i || i.operations.some((s) => s.status === "queued" || s.status === "acknowledged") || i.compiled.length === a.length && i.compiled.every((s, m) => s.definition === a[m]))
      return;
    const l = [...i.compiled], u = i.compiled.length === a.length && i.compiled.every((s, m) => s.definition.type === a[m].type);
    i.compiled = a.map((s, m) => {
      if (u)
        return { ...i.compiled[m], definition: s };
      const p = l.findIndex((g) => g.definition === s);
      if (p !== -1)
        return l.splice(p, 1)[0];
      const h = l.findIndex((g) => g.definition.type === s.type);
      if (h !== -1)
        return { ...l.splice(h, 1)[0], definition: s };
      const y = `effect-${++Xc}`;
      return { id: y, definition: s, originId: y, descriptor: null };
    }), i.operations = [], i.recipes = new Map(i.compiled.map((s) => [s.id, s])), jr(i), Wn([xt(i.nodePath)]);
  },
  projectEffects: (n, a, i) => {
    var p;
    const l = n === null ? null : rt.get(xt(n));
    if (l && i && !l.frozenRuntime && l.compiled.length === a.length && l.compiled.every((h, y) => h.definition === a[y].definition) && l.compiled.forEach((h, y) => i.set(h.id, a[y])), !l || !l.operations.some((h) => h.status === "queued" || h.status === "acknowledged"))
      return {
        effects: a,
        sourceIndices: null,
        itemIds: (l == null ? void 0 : l.snapshot.items.map((h) => h.id)) ?? null
      };
    const u = [], s = [], m = [];
    for (const h of l.snapshot.items) {
      const y = h.sourceIndex === null ? null : (p = l.compiled[h.sourceIndex]) == null ? void 0 : p.id, g = y !== null && l.frozenRuntime ? i == null ? void 0 : i.get(y) : h.sourceIndex === null ? h.descriptor ?? (i == null ? void 0 : i.get(h.originId ?? h.id)) ?? null : a[h.sourceIndex];
      g && (i == null || i.set(h.id, g), u.push(g), s.push(h.sourceIndex), m.push(h.id));
    }
    return { effects: u, sourceIndices: s, itemIds: m };
  }
}, D3 = (n) => {
  const a = n === null ? null : xt(n), i = d.useMemo(() => ({
    subscribe: (l) => _3(a, l),
    getSnapshot: () => {
      var l;
      return a === null ? null : ((l = rt.get(a)) == null ? void 0 : l.snapshot) ?? null;
    }
  }), [a]);
  return rr(i.subscribe, i.getSnapshot, () => null);
}, Pp = d.createContext({
  overrideIdToNodePathMappings: {}
}), n8 = d.createContext({
  setOverrideIdToNodePath: () => {
    throw new Error("OverrideIdsToNodePathsSettersContext not initialized");
  }
}), Wa = /* @__PURE__ */ new Map(), Wc = /* @__PURE__ */ new Map(), _0 = /* @__PURE__ */ new WeakMap(), pf = /* @__PURE__ */ new WeakMap(), D0 = /* @__PURE__ */ new Map(), r8 = pe.useInsertionEffect ?? d.useLayoutEffect, a8 = ({
  sequenceKey: n,
  effectIndex: a,
  onSource: i
}) => {
  var s;
  let l = Wa.get(n);
  l || (l = /* @__PURE__ */ new Map(), Wa.set(n, l));
  let u = l.get(a);
  return u || (u = /* @__PURE__ */ new Set(), l.set(a, u)), u.add(i), (s = Wc.get(n)) == null || s.forEach((m) => m()), () => {
    u.delete(i), u.size === 0 && l.delete(a), l.size === 0 && Wa.delete(n);
  };
}, i8 = (n, a, i) => {
  var p;
  if (Wa.size === 0)
    return;
  const l = _0.get(n);
  if (!l)
    return;
  const u = (p = Wa.get(l.sequenceKey)) == null ? void 0 : p.get(l.effectIndex);
  if (!u || u.size === 0)
    return;
  let s = pf.get(i);
  s || (s = /* @__PURE__ */ new Map(), pf.set(i, s));
  const m = `${l.sequenceKey}\0${l.effectIndex}`;
  s.set(m, l), D0.set(m, i), u.forEach((h) => {
    try {
      h(a);
    } catch {
    }
  });
}, o8 = (n) => {
  const a = pf.get(n);
  pf.delete(n), a == null || a.forEach((i, l) => {
    var u, s;
    D0.get(l) === n && (D0.delete(l), (s = (u = Wa.get(i.sequenceKey)) == null ? void 0 : u.get(i.effectIndex)) == null || s.forEach((m) => {
      try {
        m(null);
      } catch {
      }
    }));
  });
}, l8 = (n, a) => {
  const [i, l] = d.useState(0);
  return d.useLayoutEffect(() => {
    if (a === null)
      return;
    let u = Wc.get(a);
    u || (u = /* @__PURE__ */ new Set(), Wc.set(a, u));
    const s = () => l((m) => m + 1);
    return u.add(s), Wa.has(a) && s(), () => {
      var m;
      u.delete(s), u.size === 0 && (Wc.delete(a), (m = Wa.get(a)) == null || m.forEach((p) => {
        p.forEach((h) => {
          try {
            h(null);
          } catch {
          }
        });
      }));
    };
  }, [a]), r8(() => {
    if (a !== null)
      return n.forEach((u, s) => {
        _0.set(u, { sequenceKey: a, effectIndex: s });
      }), () => {
        n.forEach((u) => _0.delete(u));
      };
  }, [n, a]), d.useMemo(() => a === null || i === 0 ? n : n.slice(), [n, i, a]);
}, Gh = {}, I3 = pe.useInsertionEffect ?? d.useLayoutEffect, Jc = (n, a) => Object.is(n, a) ? !0 : n === null || a === null || typeof n != "object" || typeof a != "object" || Object.getPrototypeOf(n) !== Object.prototype || Object.getPrototypeOf(a) !== Object.prototype ? !1 : Sp(n, a), u8 = ({
  descriptor: n,
  propStatusOverrides: a,
  dragOverrides: i,
  frame: l
}) => {
  if (!a && !i)
    return { params: n.params, effectKey: n.effectKey };
  const u = {
    ...n.params
  };
  if (a)
    for (const [s, m] of Object.entries(a))
      m !== void 0 && (u[s] = m);
  if (i)
    for (const [s, m] of Object.entries(i)) {
      const p = zu({
        dragOverrideValue: m,
        frame: l
      });
      p.type === "resolved" && (u[s] = p.value);
    }
  return {
    params: u,
    effectKey: n.definition.calculateKey(u)
  };
}, s8 = (n, a) => {
  if (!n)
    return null;
  const i = {};
  let l = !1;
  for (const [u, s] of Object.entries(n)) {
    if (s.status === "static") {
      i[u] = s.codeValue, l = !0;
      continue;
    }
    if (s.status === "keyframed") {
      const m = es({
        forceSpringAllowTail: null,
        frame: $f({ frame: a, status: s }),
        status: s
      });
      m !== null && (i[u] = m, l = !0);
    }
  }
  return l ? i : null;
}, ts = (n) => {
  const a = d.useContext(Jn), i = d.useRef(null), l = i.current, u = l !== null && l.definitions.length === n.length && l.definitions.every((p, h) => p === n[h].definition), s = u ? l.controllers : n.map((p) => _u(p.params)), m = u ? l.definitions : Object.assign(n.map((p) => p.definition), {
    runtimeValues: s.map((p) => p.store)
  });
  return I3(() => {
    if (i.current = { definitions: m, controllers: s }, !a || s.length === 0 || s.every((h, y) => {
      var g;
      return Jc(h.store.getSnapshot(), (g = n[y]) == null ? void 0 : g.params);
    }))
      return;
    let p = !1;
    return queueMicrotask(() => {
      p || s.forEach((h, y) => {
        var b;
        const g = (b = n[y]) == null ? void 0 : b.params, v = h.store.getSnapshot();
        Jc(g, v) || h.setSnapshot(g);
      });
    }), () => {
      p = !0;
    };
  }, [a, s, n, m]), d.useLayoutEffect(() => {
    m.forEach((p, h) => {
      var g;
      const y = (g = n[h]) == null ? void 0 : g.params;
      Jc(s[h].store.getSnapshot(), y) || s[h].setSnapshot(y);
    });
  }, [s, n, m]), m;
}, z3 = ({
  status: n,
  effectIndex: a,
  videoConfigValues: i
}) => {
  if (!n)
    return { type: "cannot-update-sequence", reason: "not-found" };
  if (!n.canUpdate)
    return { type: "cannot-update-sequence", reason: n.reason };
  const l = n.effects.find((u) => u.effectIndex === a);
  return l ? l.canUpdate ? {
    type: "can-update-effect",
    props: qu(l.props, i)
  } : { type: "cannot-update-effect", reason: l.reason } : { type: "cannot-update-effect", reason: "not-found" };
}, c8 = ({
  propStatuses: n,
  nodePath: a,
  effectIndex: i
}) => z3({
  status: n[rn(a)] ?? null,
  effectIndex: i,
  videoConfigValues: a.videoConfigValues
}), L3 = (n, a) => {
  if (n && n.canUpdate)
    return qu(n.props, a);
}, f8 = (n, a) => L3(n[rn(a)] ?? null, a.videoConfigValues), ns = ({
  effects: n,
  runtimeValues: a,
  overrideId: i,
  videoConfigValues: l
}) => {
  const u = d.useRef(null), s = v3(a), { isStudio: m, isRendering: p } = Ge(), { overrideIdToNodePathMappings: h } = d.useContext(Pp), y = u.current, g = i ? h[i] ?? null : null, v = m && !p ? g : null, b = D3(v), S = d.useRef(/* @__PURE__ */ new Map()), C = d.useMemo(() => Zc.projectEffects((b == null ? void 0 : b.nodePath) ?? v, n, S.current), [b, v, n]), { effects: E } = C;
  d.useLayoutEffect(() => {
    v !== null && Zc.reconcile(v, n.map((X) => X.definition));
  }, [v, b, n]);
  const A = Q6(g), N = x3(g), M = d.useMemo(() => Array.from({ length: E.length }, (X, G) => {
    var D;
    if (g === null)
      return null;
    const J = C.sourceIndices === null ? G : C.sourceIndices[G], Y = J == null ? null : z3({
      status: N,
      effectIndex: J,
      videoConfigValues: l
    }), W = (Y == null ? void 0 : Y.type) === "can-update-effect" ? Y.props : null, re = (D = C.itemIds) == null ? void 0 : D[G], $ = re ? Zc.getPropStatuses(g, re) : null;
    return $ === null ? W : {
      ...W,
      ...qu($, l)
    };
  }), [
    E.length,
    g,
    N,
    l,
    C.sourceIndices,
    C.itemIds
  ]), T = d.useMemo(() => M.map((X, G) => Object.values(X ?? {}).some((J) => J.status === "keyframed") || Object.values(A[G] ?? Gh).some((J) => J.type === "keyframed")), [A, M]), I = Uf(T.some(Boolean)), O = (s === null ? E : [...E, s]).map((X, G) => {
    const J = M[G] ?? null, Y = G < E.length ? A[G] ?? Gh : Gh, W = Object.keys(Y).length === 0 ? null : Y, re = T[G] ? I : null, $ = y == null ? void 0 : y.prepared[G];
    if ($ && $.definition === X.definition && $.sourceKey === X.effectKey && Jc($.params, X.params) && $.propStatus === J && $.dragOverrides === W && $.frame === re)
      return $;
    const D = s8(J ?? void 0, I), z = u8({
      descriptor: X,
      propStatusOverrides: D,
      dragOverrides: W,
      frame: I
    }), { params: U, effectKey: ee } = z;
    return {
      definition: X.definition,
      sourceKey: X.effectKey,
      params: X.params !== null && typeof X.params == "object" && Object.getPrototypeOf(X.params) === Object.prototype ? { ...X.params } : X.params,
      propStatus: J,
      dragOverrides: W,
      frame: re,
      value: $ && $.value.definition === X.definition && $.value.effectKey === ee ? $.value : {
        definition: X.definition,
        effectKey: ee,
        params: U,
        memoized: !0
      }
    };
  }), V = y !== null && y.effects.length === O.length && y.effects.every((X, G) => X === O[G].value) ? y.effects : O.map((X) => X.value);
  I3(() => {
    u.current = { prepared: O, effects: V };
  }, [V, O]);
  const q = d.useMemo(() => m && g !== null ? rn(g) : null, [m, g]);
  return l8(V, q);
}, Vp = (n, a) => {
  const i = {};
  for (const l of Object.keys(n)) {
    const u = n[l];
    if (u.type !== "hidden")
      if (u.type === "enum") {
        i[l] = u;
        const s = a(l) ?? u.default, m = u.variants[s];
        m && Object.assign(i, Vp(m, a));
      } else
        i[l] = u;
  }
  return i;
}, Hp = (n) => {
  const a = {}, i = (l, u) => {
    l in a || (a[l] = u);
  };
  for (const l of Object.keys(n)) {
    const u = n[l];
    if (i(l, u), u.type === "enum")
      for (const s of Object.values(u.variants)) {
        const m = Hp(s);
        for (const p of Object.keys(m))
          i(p, m[p]);
      }
  }
  return a;
}, yn = /* @__PURE__ */ new Map(), Yh = /* @__PURE__ */ new Map(), I0 = /* @__PURE__ */ new Set(), vf = /* @__PURE__ */ new Set(), Tu = vf, Xa = (n) => JSON.stringify([n.absolutePath, n.nodePath]), Oi = (n = !1) => {
  const a = new Set([...yn].filter(([, i]) => i.deleted).map(([i]) => i));
  if (!(!n && a.size === Tu.size && [...a].every((i) => Tu.has(i)))) {
    Tu = a.size === 0 ? vf : a;
    for (const i of I0)
      i();
  }
}, d8 = (n) => (I0.add(n), () => {
  I0.delete(n);
}), Up = () => {
  const n = Ge(), a = rr(d8, () => Tu, () => vf);
  return n.isStudio && !n.isRendering ? a : vf;
}, gf = {
  register: (n, a) => {
    if (n === null || a === null)
      return;
    const i = Xa(a);
    Yh.get(n) !== i && (Yh.set(n, i), Tu.size > 0 && Oi(!0));
  },
  isDeleted: (n, a) => n !== null && a.has(Xa(n)),
  isElementDeleted: (n, a) => {
    if (!d.isValidElement(n))
      return !1;
    const i = n.props._remotionInternalStack, l = i === void 0 ? void 0 : Yh.get(i);
    return l !== void 0 && a.has(l);
  },
  set: (n, a, i) => {
    for (const l of n) {
      const u = Xa(l), s = yn.get(u);
      s && s.revision > a || yn.set(u, { id: a, revision: a, deleted: i });
    }
    Oi();
  },
  rollback: (n, a) => {
    var i;
    for (const l of n) {
      const u = Xa(l);
      ((i = yn.get(u)) == null ? void 0 : i.revision) === a && yn.delete(u);
    }
    Oi();
  },
  rollbackRevision: (n) => {
    for (const [a, i] of yn)
      i.revision === n && yn.delete(a);
    Oi();
  },
  remap: (n) => {
    const a = n.flatMap((i) => {
      const l = Xa(i.previousNodePath), u = yn.get(l);
      if ((u == null ? void 0 : u.id) !== i.revision)
        return [];
      const s = i.nodePath === null ? null : Xa(i.nodePath);
      return l === s ? [] : [{ oldKey: l, newKey: s, deletion: u }];
    });
    if (a.length !== 0) {
      for (const { oldKey: i } of a)
        yn.delete(i);
      for (const { newKey: i, deletion: l } of a) {
        if (i === null)
          continue;
        const u = yn.get(i);
        u && u.revision > l.revision || yn.set(i, l);
      }
      Oi();
    }
  },
  restore: (n, a, i) => {
    for (const l of n) {
      const u = Xa(l), s = yn.get(u);
      s && s.revision <= a && yn.set(u, { ...s, revision: a, deleted: i });
    }
    Oi();
  },
  prepareRetirement: (n, a) => {
    const i = n.map(Xa);
    return () => {
      let l = !1;
      for (const u of i) {
        const s = yn.get(u);
        s !== void 0 && s.id <= a && (l = yn.delete(u) || l);
      }
      l && Oi();
    };
  }
}, j3 = "remotion-react-refresh-started", m8 = "remotion-react-refresh-finished", h8 = {
  type: "linear"
}, p8 = ({
  insertedKeyframeIndex: n,
  easingLength: a,
  keyframeCount: i
}) => !(n > 0 && n < i - 1) || a === 0 ? null : Math.min(n - 1, a - 1), v8 = (n) => ({ type: "static", value: n }), g8 = ({
  status: n,
  frame: a,
  value: i,
  defaultEasing: l = h8
}) => {
  const u = n.keyframes.findIndex((p) => p.frame === a), s = u === -1 ? [...n.keyframes, { frame: a, value: i }].sort((p, h) => p.frame - h.frame) : n.keyframes.map((p, h) => h === u ? { frame: a, value: i } : p), m = [...n.easing];
  if (u === -1) {
    const p = s.findIndex((g) => g.frame === a), h = p8({
      insertedKeyframeIndex: p,
      easingLength: m.length,
      keyframeCount: s.length
    }), y = h === null ? l : m[h];
    m.splice(p, 0, y);
  }
  for (; m.length < s.length - 1; )
    m.push(l);
  return m.length > s.length - 1 && (m.length = s.length - 1), {
    type: "keyframed",
    status: {
      ...n,
      keyframes: s,
      easing: m
    }
  };
}, y8 = (n) => {
  if ((n == null ? void 0 : n.type) === "static")
    return n.value;
}, b8 = (n) => n !== null && n.status === "keyframed", F3 = (n, a) => {
  if (a in n)
    return n[a];
  for (const i of Object.values(n))
    if (i.type === "enum")
      for (const l of Object.values(i.variants)) {
        const u = F3(l, a);
        if (u)
          return u;
      }
}, k3 = ({
  schema: n,
  currentValue: a,
  overrideValues: i,
  propStatus: l,
  frame: u
}) => {
  var p;
  const s = {}, m = /* @__PURE__ */ new Set();
  for (const h of Object.keys(a)) {
    const y = (l == null ? void 0 : l[h]) ?? null, g = F3(n, h);
    if ((g == null ? void 0 : g.type) === "hidden")
      continue;
    let v;
    if (y === null) {
      const b = zu({
        dragOverrideValue: i[h],
        frame: u
      });
      v = b.type === "resolved" ? b.value : a[h];
    } else if (b8(y))
      if ((g == null ? void 0 : g.type) === "array")
        v = a[h];
      else {
        const b = zu({
          dragOverrideValue: i[h],
          frame: u
        });
        b.type === "resolved" ? v = b.value : u !== null ? v = es({
          forceSpringAllowTail: null,
          frame: $f({ frame: u, status: y }),
          status: y
        }) ?? a[h] : v = a[h];
      }
    else y.status === "computed" ? v = a[h] : v = N3({
      propStatus: y,
      dragOverrideValue: i[h],
      defaultValue: g == null ? void 0 : g.default,
      frame: u,
      shouldResortToDefaultValueIfUndefined: !1
    });
    (g == null ? void 0 : g.type) === "asset" && typeof v == "string" && v.startsWith(Pu) && (v = Q2(v)), v === void 0 && m.add(h), s[h] = v;
  }
  for (const h of Object.keys(i))
    if (((p = n[h]) == null ? void 0 : p.type) === "enum") {
      const y = lp({
        schema: n,
        key: h,
        value: s[h]
      });
      for (const g of y)
        m.add(g);
    }
  return { merged: s, propsToDelete: m };
}, ef = 0;
typeof window < "u" && window.addEventListener(j3, () => {
  ef++;
});
var P3 = (n, a) => {
  const i = a.split(".");
  let l = n;
  for (const u of i) {
    if (l == null || typeof l != "object")
      return;
    l = l[u];
  }
  return l;
}, V3 = ({
  flatSchema: n,
  key: a,
  props: i
}) => {
  var u, s;
  const l = P3(i, a);
  if (!((((u = n[a]) == null ? void 0 : u.type) === "string" || ((s = n[a]) == null ? void 0 : s.type) === "text-content") && typeof l != "string"))
    return l;
}, w8 = (n, a, i) => {
  const l = {};
  for (const u of a)
    l[u] = i ? V3({ flatSchema: i, key: u, props: n }) : P3(n, u);
  return l;
}, S8 = (n, a) => Object.keys(Vp(n, (i) => a[i])), E8 = ({
  flatSchema: n,
  props: a,
  valuesDotNotation: i,
  schemaKeys: l,
  propsToDelete: u
}) => {
  var p, h;
  const s = { ...a };
  for (const y of l) {
    const g = i[y];
    if ((((p = n[y]) == null ? void 0 : p.type) === "string" || ((h = n[y]) == null ? void 0 : h.type) === "text-content") && g === void 0)
      continue;
    const v = y.split(".");
    if (v.length === 1) {
      s[y] = g;
      continue;
    }
    let b = s;
    for (let S = 0; S < v.length - 1; S++) {
      const C = v[S];
      typeof b[C] == "object" && b[C] !== null ? b[C] = { ...b[C] } : b[C] = {}, b = b[C];
    }
    b[v[v.length - 1]] = g;
  }
  const m = new Set([...u].filter((y) => {
    var g, v;
    return !((((g = n[y]) == null ? void 0 : g.type) === "string" || ((v = n[y]) == null ? void 0 : v.type) === "text-content") && i[y] === void 0);
  }));
  return Z6(s, m), s;
}, H3 = d.createContext(!1), x8 = ({ children: n }) => pe.createElement(H3.Provider, { value: !0 }, n), U3 = d.createContext(!1), C8 = ({ children: n }) => pe.createElement(U3.Provider, { value: !0 }, n), er = ({
  Component: n,
  componentName: a,
  componentIdentity: i = null,
  schema: l,
  supportsEffects: u
}) => {
  const s = dx(l), m = Hp(s), p = Object.keys(m);
  let h = {}, y = ef;
  const g = d.forwardRef((v, b) => {
    var se;
    const {
      _remotionInternalStack: S,
      ...C
    } = v, E = C, A = Ge(), N = Up(), M = d.useContext(ri), T = d.useContext(H3), I = d.useContext(U3);
    if (!A.isStudio && !I || A.isRendering || !M || T)
      return pe.createElement(n, {
        ...E,
        controls: null,
        ref: b
      });
    const L = d.useContext(Pp), O = Ui(), k = O == null ? void 0 : O.durationInFrames, V = O == null ? void 0 : O.fps, q = O == null ? void 0 : O.height, X = O == null ? void 0 : O.width, G = d.useMemo(() => k === void 0 || V === void 0 || q === void 0 || X === void 0 ? null : {
      durationInFrames: k,
      fps: V,
      height: q,
      width: X
    }, [k, V, q, X]), J = E.controls, Y = d.useMemo(() => {
      if (!J || Zu(J) !== null || S === void 0)
        return J;
      const ae = { ...J };
      return n2(ae, S), ae;
    }, [S, J]);
    if (Y)
      return pe.createElement(n, {
        ...E,
        controls: Y,
        ref: b
      });
    const [W] = d.useState(() => {
      if (!S)
        return String(Math.random());
      y !== ef && (h = {}, y = ef);
      const ae = h[S];
      if (ae)
        return ae;
      const ce = String(Math.random());
      return h[S] = ce, ce;
    }), re = A.isReadOnlyStudio ? null : L.overrideIdToNodePathMappings[W] ?? null, $ = E3(re), D = x3(re), z = d.useMemo(() => L3(D, G), [D, G]), U = p.some((ae) => {
      var ce, ve;
      return ((ce = z == null ? void 0 : z[ae]) == null ? void 0 : ce.status) === "keyframed" || ((ve = $[ae]) == null ? void 0 : ve.type) === "keyframed";
    }), ee = Uf(U), oe = p.map((ae) => V3({
      flatSchema: m,
      key: ae,
      props: E
    })), fe = d.useMemo(() => w8(E, p, m), oe), [ue] = d.useState(() => _u(fe));
    d.useLayoutEffect(() => {
      ue.setSnapshot(fe);
    }, [fe, ue]);
    const _ = d.useMemo(() => {
      const ae = {
        schema: s,
        currentRuntimeValueDotNotation: fe,
        runtimeValues: ue.store,
        videoConfigValues: G,
        overrideId: W,
        supportsEffects: u,
        componentIdentity: i,
        componentName: a
      };
      return n2(ae, S), ae;
    }, [
      fe,
      S,
      W,
      ue.store,
      G
    ]);
    d.useLayoutEffect(() => {
      gf.register(S ?? null, re);
    }, [S, re]);
    const { merged: j, propsToDelete: H } = d.useMemo(() => k3({
      schema: s,
      currentValue: fe,
      overrideValues: $,
      propStatus: z,
      frame: ee
    }), [fe, $, z, ee]), P = S8(s, j), ne = E8({
      flatSchema: m,
      props: E,
      valuesDotNotation: j,
      schemaKeys: P,
      propsToDelete: H
    }), de = z == null ? void 0 : z.name;
    return ((se = m.name) == null ? void 0 : se.type) === "hidden" && (de == null ? void 0 : de.status) === "static" && (ne.name = typeof de.codeValue == "string" ? de.codeValue : void 0), gf.isDeleted(re, N) ? null : pe.createElement(n, {
      ...ne,
      controls: _,
      ref: b
    });
  });
  return g.displayName = `withInteractivitySchema(${n.displayName || n.name || "Component"})`, g;
}, B3 = d.createContext(!0), c2 = Vi(at.Provider), Kh = [], T8 = (n) => n, R8 = (n) => n, M8 = (n) => n.current, A8 = (n, a, i) => {
  a.current = i, typeof n == "function" ? n(i) : n && (n.current = i);
}, N8 = (n) => EC(n.current), O8 = ({
  timing: n,
  from: a = 0,
  trimBefore: i = 0,
  playbackRate: l = 1,
  loop: u = !1,
  freeze: s,
  durationInFrames: m,
  children: p,
  name: h,
  height: y,
  width: g,
  showInTimeline: v = !0,
  hidden: b = !1,
  controls: S,
  refForOutline: C = null,
  _remotionInternalEffects: E,
  _remotionInternalTimelineTrack: A,
  _remotionInternalLoopDisplay: N,
  _remotionInternalStack: M,
  _remotionInternalSingleChildComponent: T,
  _remotionInternalSingleChildren: I,
  _remotionInternalDocumentationLink: L,
  _remotionInternalPremountDisplay: O,
  _remotionInternalPostmountDisplay: k,
  _remotionInternalIsMedia: V,
  cropLeft: q,
  cropRight: X,
  cropTop: G,
  cropBottom: J,
  ...Y
}, W) => {
  const { layout: re = "absolute-fill" } = Y, [$] = d.useState(() => String(Math.random())), D = d.useContext(at), z = d.useContext(df), U = d.useContext(qi), ee = d.useContext(Jn), oe = d.useContext(Vf), fe = d.useRef(!1), ue = Ge(), _ = U && ue.isStudio && !ue.isRendering, j = d.useContext(Fi), H = (A == null ? void 0 : A.role) ?? "clip", P = (A == null ? void 0 : A.seriesOffset) ?? null, ne = (D == null ? void 0 : D.playbackRate) ?? 1, de = ne * l, se = D ? D.cumulatedFrom + D.relativeFrom : 0;
  if (re !== "absolute-fill" && re !== "none")
    throw new TypeError(`The layout prop of <Sequence /> expects either "absolute-fill" or "none", but you passed: ${re}`);
  const ae = { cropLeft: q, cropRight: X, cropTop: G, cropBottom: J }, ce = Object.values(ae).some((Sa) => Sa !== void 0);
  if (re === "none" && ce)
    throw new TypeError('The cropLeft, cropRight, cropTop and cropBottom props of <Sequence /> are only supported with layout="absolute-fill".');
  f3(ae);
  const {
    left: ve,
    right: we,
    top: xe,
    bottom: je
  } = _p(ae);
  if (re === "none" && typeof Y.style < "u")
    throw new TypeError('If layout="none", you may not pass a style. Passed: ' + JSON.stringify(Y.style));
  const {
    contentDurationInFrames: Ce,
    effectiveDurationInFrames: Re,
    actualDurationInFrames: Pe,
    loopPeriod: Ne,
    loopIteration: Qe,
    contentVisible: mt,
    inheritedFrozenFrame: ge,
    currentFrameRef: Oe
  } = n;
  if (typeof Ce != "number")
    throw new TypeError(`You passed to durationInFrames an argument of type ${typeof Ce}, but it must be a number.`);
  if (Ce <= 0)
    throw new TypeError(`durationInFrames must be positive, but got ${Ce}`);
  if (typeof a != "number")
    throw new TypeError(`You passed to the "from" props of your <Sequence> an argument of type ${typeof a}, but it must be a number.`);
  if (!Number.isFinite(a))
    throw new TypeError(`The "from" prop of a sequence must be finite, but got ${a}.`);
  if (typeof i != "number")
    throw new TypeError(`You passed to the "trimBefore" prop of your <Sequence> an argument of type ${typeof i}, but it must be a number.`);
  if (i < 0)
    throw new TypeError(`The "trimBefore" prop of <Sequence /> must be greater than or equal to 0, but got ${i}.`);
  if (Number.isNaN(i))
    throw new TypeError('The "trimBefore" prop of <Sequence /> must be a real number, but it is NaN.');
  if (!Number.isFinite(i))
    throw new TypeError(`The "trimBefore" prop of <Sequence /> must be finite, but it is ${i}.`);
  if (typeof u != "boolean")
    throw new TypeError(`The "loop" prop of <Sequence /> must be a boolean, but is of type ${typeof u}.`);
  if (u && !Number.isFinite(m))
    throw new Error('The "loop" prop of <Sequence /> requires a finite "durationInFrames" prop, because a <Sequence /> has no intrinsic duration.');
  if (typeof s < "u" && s !== null) {
    if (typeof s != "number")
      throw new TypeError(`The "freeze" prop of <Sequence /> must be a number, but is of type ${typeof s}.`);
    if (Number.isNaN(s))
      throw new TypeError('The "freeze" prop of <Sequence /> must be a real number, but it is NaN.');
    if (!Number.isFinite(s))
      throw new TypeError(`The "freeze" prop of <Sequence /> must be finite, but it is ${s}.`);
  }
  const Le = An(), Ae = Ne === null ? 0 : Qe * Ne, Me = a + Ae, ht = (Me - i / l) / ne, Ct = ((D == null ? void 0 : D.absoluteFrom) ?? 0) + ht, Mt = d.useContext(cl), Bt = d.useContext(Dp), it = ue.isStudio || Bt, ot = d.useMemo(() => it && re === "none" && C === null ? Ip.createRef() : null, [it, re, C]), pt = d.useRef(null), Ze = C ?? (re === "none" ? ot : pt), ln = d.useMemo(() => (D == null ? void 0 : D.premounting) || !!Y._remotionInternalIsPremounting, [Y._remotionInternalIsPremounting, D == null ? void 0 : D.premounting]), At = d.useMemo(() => (D == null ? void 0 : D.postmounting) || !!Y._remotionInternalIsPostmounting, [Y._remotionInternalIsPostmounting, D == null ? void 0 : D.postmounting]), wt = se + ht, bn = D ? D.cumulatedFrom + D.relativeFrom : 0, ar = D ? bn - D.cumulatedNegativeFrom / ne : 0, vt = Math.max(0, ar, se + Me / ne), gt = (wt - vt) * de, st = d.useMemo(() => ({
    playbackRate: de,
    absoluteFrom: Ct,
    cumulatedFrom: se,
    relativeFrom: ht,
    cumulatedNegativeFrom: gt,
    durationInFrames: Ce,
    trimBefore: i,
    parentFrom: (D == null ? void 0 : D.relativeFrom) ?? 0,
    id: $,
    height: y ?? (D == null ? void 0 : D.height) ?? null,
    width: g ?? (D == null ? void 0 : D.width) ?? null,
    premounting: ln,
    postmounting: At,
    premountDisplay: O ?? null,
    postmountDisplay: k ?? null
  }), [
    se,
    Ct,
    ht,
    de,
    Ce,
    i,
    D,
    $,
    y,
    g,
    ln,
    At,
    O,
    k,
    gt
  ]), Dt = d.useMemo(() => Ne === null ? null : {
    iteration: Qe,
    durationInFrames: Ce
  }, [Ce, Qe, Ne]), St = d.useMemo(() => N || Ne === null ? N : {
    numberOfTimes: Pe / Ne,
    startOffset: 0,
    durationInFrames: Ne
  }, [Pe, N, Ne]), fn = d.useMemo(() => h ?? "", [h]), It = L ?? "https://www.remotion.dev/docs/sequence", Nt = d.useContext(If), un = I === void 0 ? p : I, zt = d.useMemo(() => T === void 0 ? Nw(un) : T, [un, T]), Zi = d.useRef(un);
  d.useLayoutEffect(() => {
    Zi.current = un;
  }, [un]);
  const ha = d.useMemo(() => T === void 0 ? N8.bind(null, Zi) : null, [T]), Wi = S ? Zu(S) ?? M ?? null : M ?? null, ir = d.useMemo(() => R8.bind(null, Wi), [Wi]), On = typeof s == "number" ? s : null, wn = d.useMemo(() => M8.bind(null, Oe), [Oe]), Xt = i === 0 ? null : i, Hr = (D == null ? void 0 : D.cumulatedNegativeFrom) ?? 0, br = V && V.type !== "image" ? V.data.startMediaFrom + Hr - gt : null, Vn = V && V.type !== "image" ? V.data.startMediaFrom + Hr : null, pa = On ?? (mt && !ee && !ln && !At ? ge : null), Ji = V && V.type !== "image" && Vn !== null && pa !== null ? Vn + (St ? pa % St.durationInFrames : pa) * V.data.playbackRate : null, va = S == null ? void 0 : S.schema, wr = S == null ? void 0 : S.runtimeValues, eo = S == null ? void 0 : S.overrideId, ga = S == null ? void 0 : S.supportsEffects, dn = S == null ? void 0 : S.componentIdentity, Ve = S == null ? void 0 : S.componentName, Fe = S == null ? void 0 : S.videoConfigValues, Ot = (dn === "dev.remotion.remotion.Series" || dn === "dev.remotion.transitions.TransitionSeries") && !u && On === null && ge === null && !b, or = Ot && m === void 0, Sr = dn === "dev.remotion.remotion.Series.Sequence" || dn === "dev.remotion.transitions.TransitionSeries.Sequence" || dn === "dev.remotion.transitions.TransitionSeries.Transition" || dn === "dev.remotion.transitions.TransitionSeries.Overlay", qt = d.useMemo(() => (E == null ? void 0 : E.runtimeValues) ?? null, [E]), yt = d.useMemo(() => va === void 0 || wr === void 0 || eo === void 0 || ga === void 0 || dn === void 0 || Ve === void 0 || Fe === void 0 ? null : {
    schema: va,
    runtimeValues: wr,
    overrideId: eo,
    supportsEffects: ga,
    componentIdentity: dn,
    componentName: Ve,
    videoConfigValues: Fe
  }, [
    dn,
    Ve,
    Fe,
    eo,
    wr,
    va,
    ga
  ]), Qt = d.useMemo(() => {
    const Sa = j ? {
      timelineTrack: {
        ...j,
        role: H,
        seriesOffset: P
      }
    } : {};
    return V ? V.type === "image" ? {
      ...Sa,
      sequencePlaybackRate: l,
      type: "image",
      controls: yt,
      effects: E ?? Kh,
      effectRuntimeValues: qt,
      displayName: fn,
      documentationLink: It,
      duration: Pe,
      from: a,
      trimBefore: Xt,
      id: $,
      loopDisplay: St,
      parent: (D == null ? void 0 : D.id) ?? null,
      postmountDisplay: k ?? null,
      premountDisplay: O ?? null,
      showInTimeline: v,
      timelineOrder: null,
      src: V.src,
      animated: V.animated,
      getStack: ir,
      getCurrentFrame: wn,
      refForOutline: Ze ?? null,
      isInsideSeries: Nt,
      frozenFrame: On,
      singleChildComponent: zt ?? null,
      getSingleChildProps: ha
    } : {
      ...Sa,
      type: V.type,
      sequencePlaybackRate: l,
      controls: yt,
      effects: E ?? Kh,
      effectRuntimeValues: qt,
      displayName: fn,
      documentationLink: It,
      duration: Pe,
      from: a,
      trimBefore: Xt,
      id: $,
      loopDisplay: St,
      parent: (D == null ? void 0 : D.id) ?? null,
      playbackRate: V.data.playbackRate,
      postmountDisplay: k ?? null,
      premountDisplay: O ?? null,
      showInTimeline: v,
      timelineOrder: null,
      src: V.data.src,
      getStack: ir,
      getCurrentFrame: wn,
      startMediaFrom: br ?? V.data.startMediaFrom,
      mediaFrameAtSequenceZero: Vn,
      muted: V.data.muted,
      refForOutline: Ze ?? null,
      isInsideSeries: Nt,
      frozenFrame: On,
      frozenMediaFrame: Ji,
      singleChildComponent: zt ?? null,
      getSingleChildProps: ha
    } : {
      ...Sa,
      from: a,
      sequencePlaybackRate: l,
      trimBefore: Xt,
      duration: Pe,
      ...or ? { autoDuration: !0 } : {},
      ...Ot ? { canInferDuration: !0 } : {},
      ...Sr ? { unclippedDuration: Re } : {},
      id: $,
      displayName: fn,
      documentationLink: It,
      parent: (D == null ? void 0 : D.id) ?? null,
      type: "sequence",
      showInTimeline: v,
      timelineOrder: null,
      loopDisplay: St,
      getStack: ir,
      getCurrentFrame: wn,
      premountDisplay: O ?? null,
      postmountDisplay: k ?? null,
      controls: yt,
      effects: E ?? Kh,
      effectRuntimeValues: qt,
      refForOutline: Ze ?? null,
      isInsideSeries: Nt,
      frozenFrame: On,
      singleChildComponent: zt ?? null,
      getSingleChildProps: ha
    };
  }, [
    $,
    j,
    H,
    P,
    wn,
    ir,
    fn,
    l,
    D == null ? void 0 : D.id,
    Pe,
    or,
    Ot,
    Sr,
    Re,
    a,
    Xt,
    v,
    St,
    O,
    k,
    yt,
    E,
    qt,
    V,
    It,
    Ze,
    Nt,
    On,
    br,
    Vn,
    Ji,
    zt,
    ha
  ]), ya = d.useMemo(() => T8.bind(null, Qt), [Qt]), ui = A3({
    getSequence: ue.isStudio || Mt ? ya : null,
    id: $
  }), gl = ee || !mt, ld = L6(_ && !b ? {
    id: $,
    parent: (D == null ? void 0 : D.id) ?? null,
    compositionId: Le.id,
    from: vt,
    end: se + (a + Pe) / ne
  } : null), Ur = _ && (!gl || ld || oe && fe.current);
  (pe.useInsertionEffect ?? d.useLayoutEffect)(() => {
    fe.current = Ur;
  }, [Ur]);
  const ba = (_ ? Ur : mt) ? p : null, si = ba === null || typeof s > "u" || s === null ? ba : /* @__PURE__ */ x.jsx(Pr, {
    frame: s,
    children: ba
  }), lr = si === null ? null : /* @__PURE__ */ x.jsx(df.Provider, {
    value: Dt ?? z,
    children: si
  }), Er = Y.layout === "none" ? void 0 : Y.style, Br = c3({
    left: ve,
    right: we,
    top: xe,
    bottom: je,
    style: Er
  }), wa = d.useMemo(() => A8.bind(null, W, pt), [W, pt]), Lt = d.useMemo(() => ({
    flexDirection: void 0,
    ...g ? { width: g } : {},
    ...y ? { height: y } : {},
    ...Er ?? {},
    ...Br ? {
      clipPath: Br
    } : {}
  }), [Br, y, Er, g]);
  if (W !== null && re === "none")
    throw new TypeError('It is not supported to pass both a `ref` and `layout="none"` to <Sequence />.');
  const yl = d.useMemo(() => it || ui !== null ? {
    type: "sequence",
    id: $,
    value: ui,
    outlineChildrenRef: ot
  } : null, [ot, $, ui, it]);
  if (b)
    return it || ui !== null ? /* @__PURE__ */ x.jsx(c2, {
      value: st,
      _remotionCommitMetadata: yl,
      children: null
    }) : null;
  const bl = ue.isStudio && Ot, wl = Ur ? /* @__PURE__ */ x.jsx(O6, {
    dormant: gl,
    children: lr
  }) : lr, xr = lr === null ? bl ? p : null : Y.layout === "none" ? wl : /* @__PURE__ */ x.jsx(Gu, {
    ref: wa,
    style: Lt,
    className: Y.className,
    children: wl
  }), qr = Ur ? /* @__PURE__ */ x.jsx(_6, {
    dormant: gl,
    frame: vt,
    children: xr
  }) : xr, ud = /* @__PURE__ */ x.jsx(c2, {
    value: st,
    _remotionCommitMetadata: yl,
    children: bl ? /* @__PURE__ */ x.jsx(B3.Provider, {
      value: Ur || mt,
      children: qr
    }) : qr
  });
  return /* @__PURE__ */ x.jsx(Fi.Provider, {
    value: H === "track" || H === "clip" && !v ? j : null,
    children: ud
  });
}, _8 = pe.memo(d.forwardRef(O8)), D8 = ({ currentFrame: n, currentFrameRef: a }) => (d.useLayoutEffect(() => {
  a.current = n;
}, [n, a]), null), I8 = (n, a) => {
  var U;
  const {
    from: i = 0,
    trimBefore: l = 0,
    playbackRate: u = 1,
    loop: s = !1,
    durationInFrames: m,
    freeze: p
  } = n, h = d.useContext(at), y = (h == null ? void 0 : h.playbackRate) ?? 1, g = h ? h.cumulatedFrom + h.relativeFrom : 0, v = d.useContext(qi), b = d.useContext(Jn), S = Ge(), C = v && S.isStudio && !S.isRendering, E = d.useContext(B3), A = An(), N = ((U = ul()) == null ? void 0 : U.durationInFrames) ?? A.durationInFrames, M = m === 1 / 0 ? N : m ?? N, T = Yi(), I = d.useRef({ playbackRate: u, frame: T });
  if (typeof u != "number" || !Number.isFinite(u) || u <= 0)
    throw new TypeError(`The "playbackRate" prop of <Sequence /> must be a positive finite number, but got ${u}.`);
  if (I.current.frame !== T && I.current.playbackRate !== u)
    throw new Error('The "playbackRate" prop of <Sequence /> must be constant. Animating playbackRate is not supported.');
  d.useLayoutEffect(() => {
    I.current = { playbackRate: u, frame: T };
  }, [T, u]);
  const L = yr({
    durationInFrames: m,
    playbackRate: u,
    loop: s
  }), O = (T - g) * y, k = s && Number.isFinite(m) ? M / u : null, V = Number.isFinite(L) ? L : Math.max(0, (N - g) * y - i);
  let q = 0;
  if (k !== null && (!C || !b && O >= i && O < i + V)) {
    const ee = (O - i) / k, oe = Math.round(ee), fe = Math.abs(ee - oe) <= Number.EPSILON * Math.max(1, Math.abs(ee)) * 4, ue = Math.ceil(V / k) - 1;
    q = Math.max(0, Math.min(ue, fe ? oe : Math.floor(ee)));
  }
  const X = i + L, G = s3({
    absoluteFrame: T,
    cumulatedFrom: g,
    from: i,
    parentPlaybackRate: y,
    durationInFrames: L
  }), J = E && O - i >= -G && O - X < -G, Y = k === null ? 0 : q * k, W = g + (i + Y - l / u) / y, re = typeof p == "number" ? p : (T - W) * (y * u), $ = Op() ? re : null, D = d.useRef(re), z = d.useMemo(() => ({
    contentDurationInFrames: M,
    effectiveDurationInFrames: L,
    actualDurationInFrames: V,
    loopPeriod: k,
    loopIteration: q,
    contentVisible: J,
    inheritedFrozenFrame: $,
    currentFrameRef: D
  }), [
    M,
    L,
    V,
    k,
    q,
    J,
    $
  ]);
  return /* @__PURE__ */ x.jsxs(pe.Fragment, {
    children: [
      /* @__PURE__ */ x.jsx(D8, {
        currentFrame: re,
        currentFrameRef: D
      }),
      /* @__PURE__ */ x.jsx(_8, {
        ...n,
        ref: a,
        timing: z
      })
    ]
  });
}, q3 = d.forwardRef(I8), z8 = ({
  freezeFrame: n,
  isPremountingOrPostmounting: a,
  premountingActive: i,
  postmountingActive: l,
  premountingStyle: u,
  from: s = 0,
  durationInFrames: m,
  premountFor: p = 0,
  postmountFor: h = 0,
  style: y,
  styleWhilePremounted: g,
  styleWhilePostmounted: v,
  ...b
}, S) => /* @__PURE__ */ x.jsx(Pr, {
  frame: n,
  active: a,
  _remotionInternalIsPremounting: i,
  children: /* @__PURE__ */ x.jsx(q3, {
    ref: S,
    from: s,
    durationInFrames: m,
    style: u ?? void 0,
    _remotionInternalPremountDisplay: p,
    _remotionInternalPostmountDisplay: h,
    _remotionInternalIsPremounting: i,
    _remotionInternalIsPostmounting: l,
    ...b
  })
}), L8 = pe.memo(d.forwardRef(z8)), j8 = (n, a) => {
  if (n.layout === "none")
    throw new Error('`<Sequence>` with `premountFor` and `postmountFor` props does not support layout="none"');
  const {
    style: i,
    from: l = 0,
    durationInFrames: u,
    premountFor: s = 0,
    postmountFor: m = 0,
    styleWhilePremounted: p,
    styleWhilePostmounted: h,
    ...y
  } = n, {
    freezeFrame: g,
    isPremountingOrPostmounting: v,
    postmountingActive: b,
    premountingActive: S,
    premountingStyle: C
  } = Vr({
    from: l,
    durationInFrames: yr({
      durationInFrames: u,
      playbackRate: y.playbackRate,
      loop: y.loop
    }),
    premountFor: s,
    postmountFor: m,
    style: i ?? null,
    styleWhilePremounted: p ?? null,
    styleWhilePostmounted: h ?? null,
    hideWhilePremounted: "opacity"
  });
  return /* @__PURE__ */ x.jsx(L8, {
    ...n,
    ref: a,
    freezeFrame: g,
    isPremountingOrPostmounting: v,
    postmountingActive: b,
    premountingActive: S,
    premountingStyle: C
  });
}, F8 = d.forwardRef(j8), k8 = (n, a) => {
  const i = Ge(), { fps: l } = An(), u = d.useContext(ua);
  if (n.layout !== "none" && !i.isRendering) {
    const s = n.premountFor ?? Math.round(u * l);
    if (s || n.postmountFor)
      return /* @__PURE__ */ x.jsx(F8, {
        ref: a,
        ...n,
        premountFor: s
      });
  }
  return /* @__PURE__ */ x.jsx(q3, {
    ...n,
    ref: a
  });
}, Bp = d.forwardRef(k8), Gf = Bp, Nn = er({
  Component: Bp,
  componentName: "<Sequence>",
  componentIdentity: "dev.remotion.remotion.Sequence",
  schema: Ja,
  supportsEffects: !1
});
er({
  Component: Bp,
  componentName: "<Sequence>",
  componentIdentity: null,
  schema: vx,
  supportsEffects: !1
});
var P8 = {
  ...ma,
  ...tr,
  ...fa,
  ...sa,
  ...ca,
  ...Uu,
  ...Cf
}, V8 = ({
  elementRef: n,
  from: a,
  premountFor: i,
  postmountFor: l,
  styleWhilePremounted: u,
  styleWhilePostmounted: s,
  trimBefore: m,
  playbackRate: p,
  loop: h,
  freeze: y,
  durationInFrames: g,
  hidden: v,
  name: b,
  showInTimeline: S,
  stack: C,
  controls: E,
  children: A,
  ...N
}) => {
  const {
    effectivePremountFor: M,
    effectivePostmountFor: T,
    freezeFrame: I,
    isPremountingOrPostmounting: L,
    premountingActive: O,
    postmountingActive: k,
    premountingStyle: V
  } = Vr({
    from: a ?? 0,
    durationInFrames: yr({
      durationInFrames: g,
      playbackRate: p,
      loop: h
    }),
    premountFor: i ?? null,
    postmountFor: l ?? null,
    style: N.style ?? null,
    styleWhilePremounted: u ?? null,
    styleWhilePostmounted: s ?? null,
    hideWhilePremounted: "opacity"
  });
  return /* @__PURE__ */ x.jsx(Pr, {
    frame: I,
    active: L,
    _remotionInternalIsPremounting: O,
    children: /* @__PURE__ */ x.jsx(Nn, {
      layout: "none",
      from: a ?? 0,
      trimBefore: m,
      playbackRate: p,
      loop: h,
      freeze: y,
      durationInFrames: g,
      hidden: v,
      name: b ?? "<AbsoluteFill>",
      showInTimeline: S ?? !0,
      controls: E,
      _remotionInternalStack: C,
      _remotionInternalDocumentationLink: "https://www.remotion.dev/docs/absolute-fill",
      _remotionInternalPremountDisplay: M || null,
      _remotionInternalPostmountDisplay: T || null,
      _remotionInternalIsPremounting: O,
      _remotionInternalIsPostmounting: k,
      children: /* @__PURE__ */ x.jsx(Gu, {
        ref: n,
        ...N,
        style: V ?? void 0,
        children: A
      })
    })
  });
}, $3 = d.forwardRef((n, a) => {
  if (Ui() !== null)
    return /* @__PURE__ */ x.jsx(V8, {
      ...n,
      elementRef: a
    });
  const {
    from: l,
    premountFor: u,
    postmountFor: s,
    styleWhilePremounted: m,
    styleWhilePostmounted: p,
    trimBefore: h,
    playbackRate: y,
    loop: g,
    freeze: v,
    durationInFrames: b,
    hidden: S,
    name: C,
    showInTimeline: E,
    stack: A,
    controls: N,
    ...M
  } = n;
  return S ? null : /* @__PURE__ */ x.jsx(Gu, {
    ...M,
    ref: a
  });
});
$3.displayName = "AbsoluteFillInner";
var dl = er({
  Component: $3,
  componentName: "<AbsoluteFill>",
  componentIdentity: "dev.remotion.remotion.AbsoluteFill",
  schema: P8,
  supportsEffects: !1
});
Kt(dl);
var G3 = (n) => {
  const a = {}, i = a;
  for (const l in n)
    Object.prototype.hasOwnProperty.call(n, l) && (l.startsWith("data-") || l.startsWith("aria-")) && (i[l] = n[l]);
  return a;
}, ii = ({
  cropLeft: n,
  cropRight: a,
  cropTop: i,
  cropBottom: l,
  style: u,
  componentName: s
}) => (f3({ cropLeft: n, cropRight: a, cropTop: i, cropBottom: l }, s), d.useMemo(() => {
  const m = c3({
    ..._p({ cropLeft: n, cropRight: a, cropTop: i, cropBottom: l }),
    style: u
  });
  return m === null ? u : { ...u, clipPath: m };
}, [l, n, a, i, u])), rs = d.createContext(null), oi = () => {
  const n = d.useContext(rs);
  return n && n.videoEnabled !== null ? n.videoEnabled : typeof window > "u" ? !0 : window.remotion_videoEnabled !== !1;
}, Yf = () => {
  const n = d.useContext(rs);
  return !n || n.audioEnabled === null ? typeof window > "u" ? !0 : window.remotion_audioEnabled : n.audioEnabled;
}, H8 = ({
  children: n,
  videoEnabled: a,
  audioEnabled: i
}) => {
  const l = d.useMemo(() => ({ videoEnabled: a, audioEnabled: i }), [a, i]);
  return /* @__PURE__ */ x.jsx(rs.Provider, {
    value: l,
    children: n
  });
}, Y3 = d.createContext(null), f2 = (n, a, i) => {
  if (!(n.ref === a && n.canvas === i) && (n.canvas !== null && (n.cleanup ? n.cleanup() : typeof n.ref == "function" ? n.ref(null) : n.ref && (n.ref.current = null)), n.ref = a, n.canvas = i, n.cleanup = null, i !== null))
    if (typeof a == "function") {
      const l = a(i);
      n.cleanup = typeof l == "function" ? l : null;
    } else a && (a.current = i);
}, K3 = ({
  sourceKey: n,
  contentKey: a,
  forwardedRef: i,
  onVideoFrame: l
}) => {
  const u = d.useContext(Y3), s = d.useRef(null), m = d.useRef({
    ref: i,
    canvas: null,
    cleanup: null
  }), [p, h] = d.useState(!1), y = l !== null, [g, v] = d.useState(y), b = d.useRef(l);
  b.current = l;
  const S = d.useRef(null), C = d.useRef(null), E = d.useRef(null), A = d.useRef(null), N = d.useRef(null);
  d.useLayoutEffect(() => {
    f2(m.current, i, s.current);
  }, [i]), d.useLayoutEffect(() => {
    var W, re, $, D;
    if (u === null)
      return;
    const { sampleIndex: L, isPrimarySample: O, registry: k } = u, { canvases: V } = k, q = V.get(n) ?? [];
    V.set(n, q);
    let X = q.find((z) => !z.registrations.has(L));
    X || (X = {
      registrations: /* @__PURE__ */ new Map(),
      primary: null,
      canvas: null,
      frame: null
    }, q.push(X));
    const G = {
      isPrimarySample: O,
      setPrimary: h,
      setHasFrameCallbacks: v,
      onVideoFrame: y ? (z) => {
        var U;
        return (U = b.current) == null ? void 0 : U.call(b, z);
      } : null,
      draw: (z) => {
        const U = s.current, ee = U == null ? void 0 : U.getContext("2d");
        !U || !ee || (z && (U.width !== z.width && (U.width = z.width), U.height !== z.height && (U.height = z.height), U.style.aspectRatio = `${z.width} / ${z.height}`), ee.clearRect(0, 0, U.width, U.height), z && z.width > 0 && z.height > 0 && ee.drawImage(z, 0, 0));
      }
    };
    if (X.registrations.set(L, G), X.primary === null || O && !X.primary.isPrimarySample) {
      (W = X.primary) == null || W.setPrimary(!1), X.primary = G, X.canvas = ((re = S.current) == null ? void 0 : re.contentKey) === a ? S.current.canvas : null, X.frame = (($ = C.current) == null ? void 0 : $.contentKey) === a ? C.current.canvas : null;
      for (const z of X.registrations.values())
        z !== G && (z.draw(X.canvas), X.frame && ((D = z.onVideoFrame) == null || D.call(z, X.frame)));
    }
    const J = [...X.registrations.values()].some((z) => z.onVideoFrame !== null);
    !J && X.primary === G && (C.current = null, X.frame = null);
    for (const z of X.registrations.values())
      z.setHasFrameCallbacks(J);
    h(X.primary === G), X.primary !== G && G.draw(X.canvas);
    const Y = X;
    return Y.frame && G.onVideoFrame && queueMicrotask(() => {
      var z;
      Y.registrations.get(L) === G && Y.frame && ((z = G.onVideoFrame) == null || z.call(G, Y.frame));
    }), A.current = () => {
      Y.primary !== G && G.draw(Y.canvas);
    }, E.current = (z) => {
      if (Y.primary === G) {
        Y.canvas = z, S.current = z === null ? null : { contentKey: a, canvas: z };
        for (const U of Y.registrations.values())
          U !== G && U.draw(z);
      }
    }, N.current = (z) => {
      var oe, fe;
      if (Y.primary !== G)
        return;
      const U = "displayWidth" in z ? z.displayWidth : "videoWidth" in z ? z.videoWidth : "naturalWidth" in z ? z.naturalWidth : z.width, ee = "displayHeight" in z ? z.displayHeight : "videoHeight" in z ? z.videoHeight : "naturalHeight" in z ? z.naturalHeight : z.height;
      if (typeof U == "number" && typeof ee == "number" && U > 0 && ee > 0) {
        const ue = ((oe = C.current) == null ? void 0 : oe.canvas) ?? document.createElement("canvas");
        ue.width !== U && (ue.width = U), ue.height !== ee && (ue.height = ee);
        const _ = ue.getContext("2d");
        _ && (_.clearRect(0, 0, U, ee), _.drawImage(z, 0, 0), C.current = { contentKey: a, canvas: ue }, Y.frame = ue);
      }
      for (const ue of Y.registrations.values())
        (fe = ue.onVideoFrame) == null || fe.call(ue, z);
    }, () => {
      if (E.current = null, N.current = null, A.current = null, Y.registrations.delete(L), Y.registrations.size === 0) {
        q.splice(q.indexOf(Y), 1), q.length === 0 && V.delete(n);
        return;
      }
      if (Y.primary === G) {
        Y.canvas = null, Y.frame = null, Y.primary = Y.registrations.values().next().value;
        for (const U of Y.registrations.values())
          U.draw(null), U.setPrimary(U === Y.primary);
      }
      const z = [...Y.registrations.values()].some((U) => U.onVideoFrame !== null);
      for (const U of Y.registrations.values())
        U.setHasFrameCallbacks(z);
    };
  }, [a, y, u, n]);
  const M = d.useCallback((L) => {
    var O, k;
    s.current = L, f2(m.current, m.current.ref, L), L === null ? (O = E.current) == null || O.call(E, null) : (k = A.current) == null || k.call(A);
  }, []), T = d.useCallback((L) => {
    var O;
    (O = E.current) == null || O.call(E, L);
  }, []), I = d.useCallback((L) => {
    var O;
    (O = N.current) == null || O.call(N, L);
  }, []);
  return {
    primary: u === null || p,
    canvasRef: M,
    onCanvasUpdated: u === null ? null : T,
    onVideoFrame: u === null ? l : g ? I : null
  };
}, X3 = (n, a, i) => {
  switch (n) {
    case "fill":
      return [
        0,
        0,
        a.width,
        a.height,
        0,
        0,
        i.width,
        i.height
      ];
    case "contain": {
      const l = Math.min(i.width / a.width, i.height / a.height), u = (i.width - a.width * l) / 2, s = (i.height - a.height * l) / 2;
      return [
        0,
        0,
        a.width,
        a.height,
        u,
        s,
        a.width * l,
        a.height * l
      ];
    }
    case "cover": {
      const l = Math.max(i.width / a.width, i.height / a.height), u = (i.width - a.width * l) / 2, s = (i.height - a.height * l) / 2;
      return [
        0,
        0,
        a.width,
        a.height,
        u,
        s,
        a.width * l,
        a.height * l
      ];
    }
    default:
      throw new Error("Unknown fit: " + n);
  }
}, U8 = (n, a) => {
  const i = [n.BACK], l = [
    n.BLEND,
    n.DEPTH_TEST,
    n.STENCIL_TEST,
    n.CULL_FACE,
    n.SCISSOR_TEST,
    n.RASTERIZER_DISCARD,
    n.POLYGON_OFFSET_FILL,
    n.SAMPLE_ALPHA_TO_COVERAGE,
    n.SAMPLE_COVERAGE
  ], u = [
    n.PACK_ROW_LENGTH,
    n.PACK_SKIP_PIXELS,
    n.PACK_SKIP_ROWS,
    n.UNPACK_ROW_LENGTH,
    n.UNPACK_IMAGE_HEIGHT,
    n.UNPACK_SKIP_PIXELS,
    n.UNPACK_SKIP_ROWS,
    n.UNPACK_SKIP_IMAGES
  ];
  return (s, m, p) => {
    n.bindFramebuffer(n.FRAMEBUFFER, null), n.drawBuffers(i), n.readBuffer(n.BACK), n.viewport(0, 0, s, m), n.scissor(0, 0, s, m);
    for (const h of l)
      n.disable(h);
    n.enable(n.DITHER), n.colorMask(!0, !0, !0, !0), n.depthMask(!0), n.stencilMask(4294967295), n.clearColor(0, 0, 0, 0), n.clearDepth(1), n.clearStencil(0), n.useProgram(null), n.bindVertexArray(null), n.bindBuffer(n.ARRAY_BUFFER, null), n.bindBuffer(n.PIXEL_PACK_BUFFER, null), n.bindBuffer(n.PIXEL_UNPACK_BUFFER, null);
    for (let h = 0; h < a; h++)
      n.bindSampler(h, null);
    n.activeTexture(n.TEXTURE0), n.pixelStorei(n.PACK_ALIGNMENT, 4), n.pixelStorei(n.UNPACK_ALIGNMENT, 4);
    for (const h of u)
      n.pixelStorei(h, 0);
    n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !0), n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL, p), n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL, n.BROWSER_DEFAULT_WEBGL);
  };
};
class Ru extends Error {
  constructor(i) {
    super("WebGL context was lost while rendering effects");
    Ke(this, "canvas");
    this.name = "WebGLContextLostError", this.canvas = i;
  }
}
var B8 = "https://remotion.dev/docs/troubleshooting/webgl2-context";
class Q3 extends Error {
}
var Z3 = (n, a) => `Failed to acquire ${n} context for ${a}. Pass --gl=angle when using the CLI, set chromiumOptions: { gl: "angle" } when using SSR APIs, or set "OpenGL render backend" to "angle" in the Advanced section when rendering in the Studio. See ${B8}`, q8 = (n) => new Error(Z3("WebGL", n)), W3 = (n) => new Q3(Z3("WebGL2", n)), d2 = (n) => {
  setTimeout(() => {
    var a;
    (a = n.getExtension("WEBGL_lose_context")) == null || a.loseContext();
  }, 0);
};
class J3 {
  constructor(a, i, l) {
    Ke(this, "width");
    Ke(this, "height");
    Ke(this, "pairs", /* @__PURE__ */ new Map());
    Ke(this, "allocated", /* @__PURE__ */ new Map());
    Ke(this, "lostContexts", /* @__PURE__ */ new Set());
    Ke(this, "onContextLost");
    Ke(this, "disposed", !1);
    this.width = a, this.height = i, this.onContextLost = l;
  }
  resize(a, i) {
    this.width = a, this.height = i;
    for (const l of this.allocated.keys())
      l.width !== a && (l.width = a), l.height !== i && (l.height = i);
  }
  owns(a) {
    return this.allocated.has(a);
  }
  assertWebGLContextsNotLost() {
    for (const [a, i] of this.allocated)
      i.gl && this.getCheckedEntry(a);
  }
  getCanvas(a, i) {
    if (this.disposed)
      throw new Error("Effect chain state was used after it had been cleaned up");
    let l = this.pairs.get(a);
    return l || (l = [null, null], this.pairs.set(a, l)), l[i] ?? (l[i] = this.allocateCanvas(a)), l[i];
  }
  getPair(a) {
    return this.getCanvas(a, 0), this.getCanvas(a, 1), this.pairs.get(a);
  }
  getCheckedEntry(a) {
    var l;
    const i = this.allocated.get(a);
    if (this.lostContexts.has(a) || (l = i == null ? void 0 : i.gl) != null && l.isContextLost())
      throw new Ru(a);
    return i ?? null;
  }
  assertContextNotLost(a) {
    this.getCheckedEntry(a);
  }
  prepareWebGL(a, i) {
    const l = this.getCheckedEntry(a);
    if (!(l != null && l.reset))
      throw new Error("WebGL effect target is not owned by this pool");
    l.reset(a.width, a.height, i);
  }
  retireWebGL(a) {
    const i = this.allocated.get(a);
    if (!i)
      return;
    const { gl: l } = i;
    this.allocated.delete(a);
    const u = this.pairs.get("webgl2");
    u && (u[0] === a && (u[0] = null), u[1] === a && (u[1] = null));
    try {
      l && d2(l), this.onContextLost(a);
    } finally {
      a.width = 0, a.height = 0, this.lostContexts.delete(a);
    }
  }
  dispose() {
    if (!this.disposed) {
      this.disposed = !0;
      for (const [a, { gl: i }] of this.allocated)
        i && d2(i), a.width = 0, a.height = 0;
      this.allocated.clear(), this.pairs.clear(), this.lostContexts.clear();
    }
  }
  allocateCanvas(a) {
    const i = document.createElement("canvas");
    switch (i.width = this.width, i.height = this.height, a) {
      case "2d": {
        if (!i.getContext("2d", {
          colorSpace: "srgb"
        }))
          throw new Error("Failed to acquire 2D context for effects");
        return this.allocated.set(i, { gl: null, reset: null }), i;
      }
      case "webgl2": {
        const l = i.getContext("webgl2", {
          premultipliedAlpha: !0,
          alpha: !0,
          preserveDrawingBuffer: !0
        });
        if (!l)
          throw W3("effects");
        return i.addEventListener("webglcontextlost", () => {
          this.disposed || !this.allocated.has(i) || (this.lostContexts.add(i), this.onContextLost(i));
        }), i.addEventListener("webglcontextrestored", () => {
          this.disposed || !this.allocated.has(i) || (l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !0), this.lostContexts.delete(i));
        }), l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !0), this.allocated.set(i, {
          gl: l,
          reset: U8(l, l.getParameter(l.MAX_COMBINED_TEXTURE_IMAGE_UNITS))
        }), i;
      }
      case "webgpu": {
        if (typeof navigator > "u" || !("gpu" in navigator) || !i.getContext("webgpu"))
          throw new Error("WebGPU is not available in this environment for effects");
        return this.allocated.set(i, { gl: null, reset: null }), i;
      }
      default: {
        const l = a;
        throw new Error(`Unknown effect backend: ${l}`);
      }
    }
  }
}
var $8 = (n) => {
  const a = [];
  let i = [], l = null;
  for (const u of n) {
    const { backend: s } = u.definition;
    l === null || s === l ? (i.push(u), l = s) : (a.push({ backend: l, effects: i }), i = [u], l = s);
  }
  return l !== null && i.length > 0 && a.push({ backend: l, effects: i }), a;
}, m2 = !1, vu = null, eS = () => {
  if (m2 && typeof window < "u" && window.remotion_puppeteerTimeout !== void 0)
    throw new Error('WebGPU device was lost during rendering. Retry the render or use preferredEffectBackend: "webgl2".');
  return vu || (vu = (async () => {
    var u;
    if (typeof navigator > "u" || !("gpu" in navigator))
      return null;
    const { gpu: n } = navigator, a = await n.requestAdapter();
    if (!a)
      return null;
    const i = await a.requestDevice();
    let l = !1;
    try {
      const s = document.createElement("canvas");
      s.width = 1, s.height = 1;
      const m = s.getContext("webgpu");
      if (!m)
        return null;
      let p = null;
      try {
        i.pushErrorScope("validation");
        try {
          m.configure({
            device: i,
            format: n.getPreferredCanvasFormat(),
            alphaMode: "premultiplied"
          }), m.getCurrentTexture().createView();
        } finally {
          p = await i.popErrorScope();
        }
      } finally {
        m.unconfigure();
      }
      if (p)
        return null;
      l = !0;
    } finally {
      l || i.destroy();
    }
    return (u = i.lost) == null || u.then(() => {
      m2 = !0, vu = Promise.resolve(null);
    }), i;
  })().catch(() => null), vu);
}, Qa = [], Lu = !1, tS = [], z0 = [], tf = /* @__PURE__ */ new Set(), nf = () => {
  const n = [];
  try {
    for (; z0.length > 0; )
      try {
        z0.shift()();
      } catch (a) {
        n.push(a);
      }
  } finally {
    const a = tS.shift();
    a ? a() : Lu = !1;
  }
  if (n.length === 1)
    throw n[0];
  if (n.length > 1)
    throw new AggregateError(n, "Shared WebGL cleanup failed");
}, qp = (n) => {
  z0.push(n), Lu || (Lu = !0, nf());
}, G8 = (n) => (tf.add(n), () => {
  if (tf.delete(n), tf.size === 0) {
    for (const a of Qa)
      a.pool.dispose();
    Qa.length = 0;
  }
}), Y8 = async (n, a) => {
  await new Promise((i) => {
    Lu ? tS.push(i) : (Lu = !0, i());
  });
  try {
    const i = Qa.findIndex((m) => m.width === n && m.height === a), u = (i === -1 ? null : Qa.splice(i, 1)[0]) ?? (Qa.length === 2 ? Qa.shift() : null);
    if (u)
      return u.pool.resize(n, a), u.width = n, u.height = a, Qa.push(u), { pool: u.pool, release: nf };
    const s = new J3(n, a, (m) => {
      const p = [];
      for (const h of [...tf])
        try {
          h(m);
        } catch (y) {
          p.push(y);
        }
      if (s.owns(m) && qp(() => s.retireWebGL(m)), p.length === 1)
        throw p[0];
      if (p.length > 1)
        throw new AggregateError(p, "Shared WebGL invalidation failed");
    });
    return Qa.push({ pool: s, width: n, height: a }), { pool: s, release: nf };
  } catch (i) {
    throw nf(), i;
  }
}, Mu = (n) => {
  const a = [];
  for (const i of n)
    try {
      i.definition.cleanup(i.state);
    } catch (l) {
      a.push(l);
    }
  if (a.length === 1)
    throw a[0];
  if (a.length > 1)
    throw new AggregateError(a, "Effect cleanup failed");
}, L0 = (n) => {
  var i;
  const a = n.cleanupRegistry;
  n.cleanupRegistry = [], n.setupCache = /* @__PURE__ */ new WeakMap();
  try {
    Mu(a);
  } finally {
    try {
      (i = n.unsubscribeWebGL) == null || i.call(n), n.unsubscribeWebGL = null, n.webglPool = null, n.requestRedraw = null;
    } finally {
      n.pool.dispose();
    }
  }
}, nS = (n, a, i = null) => {
  const l = {
    width: n,
    height: a,
    contentRect: i ?? { x: 0, y: 0, width: n, height: a },
    preferredEffectBackend: typeof window > "u" ? "auto" : window.remotion_preferredEffectBackend ?? "auto",
    gpuDevice: null,
    selections: /* @__PURE__ */ new WeakMap(),
    pool: new J3(n, a, () => {
    }),
    webglPool: null,
    releaseWebGL: null,
    unsubscribeWebGL: null,
    webglGeneration: 0,
    lastLostWebGLCanvas: null,
    requestRedraw: null,
    onWebGLContextLost: (u) => {
      var m, p, h;
      const s = l.cleanupRegistry.filter((y) => y.target === u);
      if (!(s.length === 0 && !(l.releaseWebGL && ((m = l.webglPool) != null && m.owns(u))))) {
        l.webglGeneration++, l.lastLostWebGLCanvas = u, l.cleanupRegistry = l.cleanupRegistry.filter((y) => y.target !== u);
        for (const y of s)
          (p = l.setupCache.get(y.definition)) == null || p.delete(u);
        try {
          Mu(s);
        } finally {
          !l.pendingRun && !l.cleanupRequested && ((h = l.requestRedraw) == null || h.call(l));
        }
      }
    },
    setupCache: /* @__PURE__ */ new WeakMap(),
    cleanupRegistry: [],
    currentRunId: 0,
    pendingRun: null,
    cleanupRequested: !1
  };
  return l;
}, j0 = (n) => {
  n.cleanupRequested || (n.cleanupRequested = !0, n.currentRunId++, o8(n), n.pendingRun || (n.webglPool ? qp(() => L0(n)) : L0(n)));
}, K8 = (n, a, i, l) => {
  const u = a;
  let s = n.setupCache.get(u);
  if (s || (s = /* @__PURE__ */ new WeakMap(), n.setupCache.set(u, s)), s.has(i))
    return s.get(i);
  l === "webgl2" && n.webglPool.prepareWebGL(i, !1);
  let m;
  try {
    m = a.setup(i);
  } catch (p) {
    if (l === "webgl2") {
      n.webglPool.assertContextNotLost(i);
      try {
        n.webglPool.retireWebGL(i);
      } catch (h) {
        throw new AggregateError([p, h], "Effect setup and cleanup failed");
      }
    }
    throw p;
  }
  return s.set(i, m), n.cleanupRegistry.push({
    backend: l,
    definition: u,
    state: m,
    target: i
  }), m;
}, rS = /* @__PURE__ */ new WeakMap(), X8 = (n) => rS.get(n) ?? null, F0 = async (n, a, i, l) => {
  const { state: u, source: s, output: m, width: p, height: h } = n, { resolved: y, gpuDevice: g, rerunIfInvalid: v } = l, b = () => u.currentRunId !== i, { webglGeneration: S } = u, C = () => {
    if (u.releaseWebGL) {
      if (u.webglGeneration !== S && u.lastLostWebGLCanvas)
        throw new Ru(u.lastLostWebGLCanvas);
      u.webglPool.assertWebGLContextsNotLost();
    }
  }, E = $8(y);
  let A = s, N = null;
  if (E.length === 0) {
    if (s === m)
      return !0;
    const k = m.getContext("2d");
    if (!k)
      throw new Error("Failed to acquire 2D context for output canvas");
    return k.clearRect(0, 0, p, h), k.drawImage(A, 0, 0, p, h), !0;
  }
  let M = a, T = null;
  const I = [];
  let L = !0;
  try {
    for (let k = 0; k < E.length; k++) {
      const V = E[k];
      let q = 0;
      for (const G of V.effects) {
        if (b())
          return !1;
        const J = V.backend === "webgl2" ? u.webglPool : u.pool, Y = J.getCanvas(V.backend, q), W = G.implementation, re = K8(u, W, Y, V.backend);
        if (b() || (C(), i8(G.original, A, u), b()))
          return !1;
        V.backend === "webgl2" && J.prepareWebGL(Y, M);
        const $ = {
          contentRect: u.contentRect,
          final: k === E.length - 1 && G === V.effects[V.effects.length - 1],
          precise: null,
          check: null
        };
        rS.set(Y, $);
        try {
          W.apply({
            source: A,
            target: Y,
            state: re,
            params: G.params,
            width: u.width,
            height: u.height,
            contentRect: u.contentRect,
            gpuDevice: g,
            flipSourceY: V.backend === "webgl2" ? M : !1
          });
        } finally {
          $.check && I.push($.check);
        }
        if (V.backend === "webgl2" && J.assertContextNotLost(Y), b())
          return !1;
        T == null || T.close(), T = null, V.backend === "webgl2" && (M = !0), A = Y, q = q === 0 ? 1 : 0;
      }
      if (I.length > 0 && (L = (await Promise.all(I)).every(Boolean), I.length = 0, !L || b()))
        break;
      N = A ?? N;
      const X = E[k + 1];
      if (X && X.backend !== V.backend && N)
        if (V.backend === "2d" && X.backend === "webgl2")
          A = N, M = !0;
        else {
          if (T = await createImageBitmap(N, {
            imageOrientation: X.backend === "webgl2" ? "flipY" : "none"
          }), b())
            return !1;
          C(), A = T, X.backend === "webgl2" && (M = !1);
        }
    }
  } finally {
    T == null || T.close(), I.length > 0 && await Promise.all(I);
  }
  if (b())
    return !1;
  if (!L) {
    if (!v)
      throw new Error("Effect chain validation failed after retrying in 8-bit");
    return F0(n, a, i, {
      ...l,
      rerunIfInvalid: !1
    });
  }
  if (C(), !N)
    return !0;
  const O = m.getContext("2d");
  if (!O)
    throw new Error("Failed to acquire 2D context for output canvas");
  return O.clearRect(0, 0, p, h), O.drawImage(N, 0, 0, p, h), !0;
}, Q8 = async (n, a, i) => {
  var A;
  const { state: l, source: u, width: s, height: m, effects: p } = n, h = ["webgpu", "webgl2", "2d"];
  l.preferredEffectBackend !== "auto" && (h.splice(h.indexOf(l.preferredEffectBackend), 1), h.unshift(l.preferredEffectBackend));
  const y = [];
  let g = null;
  for (const N of p) {
    if (N.params.disabled)
      continue;
    const M = N.definition.implementations ?? {
      [N.definition.backend]: N.definition
    };
    let T = !1, I = null;
    const L = l.selections.get(N.definition), O = L === void 0 ? h : [
      L.backend,
      ...h.filter((k) => k !== L.backend)
    ];
    for (const k of O) {
      const V = M[k];
      if (V) {
        if (k === "webgpu") {
          if (typeof window < "u" && window.remotion_disableWebGpuEffects)
            continue;
          if (g = await eS(), l.currentRunId !== a)
            return !1;
          if (!g)
            continue;
          const { limits: q } = g;
          if (q && (l.width > q.maxTextureDimension2D || l.height > q.maxTextureDimension2D))
            continue;
        }
        if (k === "webgl2" && !l.releaseWebGL) {
          l.unsubscribeWebGL ?? (l.unsubscribeWebGL = G8(l.onWebGLContextLost));
          const q = await Y8(l.width, l.height);
          if (l.webglPool = q.pool, l.releaseWebGL = q.release, l.currentRunId !== a)
            return !1;
        }
        if (Object.keys(M).length > 1)
          try {
            (k === "webgl2" ? l.webglPool : l.pool).getCanvas(k, 0);
          } catch (q) {
            if (!i)
              throw q;
            I = q;
            continue;
          }
        l.selections.set(N.definition, { backend: k, implementation: V }), y.push({
          definition: { backend: k },
          implementation: V,
          original: N,
          params: N.params
        }), T = !0;
        break;
      }
    }
    if (!T)
      throw I ?? new Error(`No supported implementation for effect "${N.definition.type}" (preferred backend: ${l.preferredEffectBackend})`);
  }
  const v = g !== l.gpuDevice, b = new Set(y.map((N) => N.implementation));
  let S = l.cleanupRegistry.filter((N) => v || !b.has(N.definition));
  if (S.length > 0) {
    const N = new Set(S.filter((T) => T.backend === "webgpu").map((T) => T.target));
    N.size > 0 && (S = l.cleanupRegistry.filter((T) => v || !b.has(T.definition) || N.has(T.target)));
    const M = new Set(S);
    l.cleanupRegistry = l.cleanupRegistry.filter((T) => !M.has(T));
    for (const T of S)
      (A = l.setupCache.get(T.definition)) == null || A.delete(T.target);
    if (l.webglPool && !l.releaseWebGL)
      try {
        Mu(S.filter((T) => T.backend !== "webgl2"));
      } finally {
        const T = S.filter((I) => I.backend === "webgl2");
        T.length > 0 && qp(() => Mu(T));
      }
    else
      Mu(S);
  }
  if (l.gpuDevice = g, l.currentRunId !== a)
    return !1;
  if (l.width === s && l.height === m || !p.some((N) => !N.params.disabled))
    return F0(n, !0, a, {
      resolved: y,
      gpuDevice: g,
      rerunIfInvalid: !0
    });
  const C = y[0], E = await createImageBitmap(u, {
    resizeWidth: l.width,
    resizeHeight: l.height,
    imageOrientation: C.definition.backend === "webgl2" ? "flipY" : "none"
  });
  try {
    return l.currentRunId !== a ? !1 : await F0({ ...n, source: E }, !1, a, { resolved: y, gpuDevice: g, rerunIfInvalid: !0 });
  } finally {
    E.close();
  }
}, as = async (n) => {
  const { state: a } = n;
  if (a.cleanupRequested)
    throw new Error("Effect chain state was used after it had been cleaned up");
  const i = ++a.currentRunId, l = a.pendingRun;
  let u;
  const s = new Promise((m) => {
    u = m;
  });
  a.pendingRun = s;
  try {
    if (l && await l, a.currentRunId !== i)
      return !1;
    for (let m = 0; ; m++)
      try {
        return await Q8(n, i, m === 0);
      } catch (p) {
        if (a.currentRunId !== i)
          return !1;
        let h = p;
        if (a.releaseWebGL)
          try {
            a.webglPool.assertWebGLContextsNotLost();
          } catch (y) {
            h = y;
          }
        if (!(h instanceof Ru) && !(h instanceof Q3))
          throw h;
        if (m === 2)
          throw h instanceof Ru && a.webglPool.retireWebGL(h.canvas), new Error("WebGL context remained unavailable while rendering effects. Recovery failed after two retries. Try reducing rendering concurrency or GPU memory usage. " + h.message, { cause: h });
        if (h instanceof Ru && a.webglPool.retireWebGL(h.canvas), await new Promise((y) => setTimeout(y, m * 50)), a.currentRunId !== i)
          return !1;
      }
  } finally {
    try {
      a.pendingRun === s && (a.pendingRun = null, a.cleanupRequested && L0(a));
    } finally {
      try {
        const { releaseWebGL: m } = a;
        a.releaseWebGL = null, m == null || m();
      } finally {
        u();
      }
    }
  }
}, aS = d.createContext(null), is = (n = null, a = null) => {
  const i = up(d.useContext(aS) ?? (typeof window > "u" ? "auto" : window.remotion_preferredEffectBackend ?? "auto")), l = n == null ? void 0 : n.width, u = n == null ? void 0 : n.height;
  n && (Li(l, "effectsOutputSize.width", "on an effect-capable component"), Li(u, "effectsOutputSize.height", "on an effect-capable component"));
  const s = d.useRef(null), m = d.useRef(!1), [p, h] = d.useState(0);
  return d.useEffect(() => (m.current = !1, () => {
    m.current = !0, s.current && (j0(s.current), s.current = null);
  }), []), d.useMemo(() => ({
    recoveryRevision: p,
    get: (y, g) => {
      if (y = (a == null ? void 0 : a.width) ?? l ?? y, g = (a == null ? void 0 : a.height) ?? u ?? g, m.current)
        return null;
      const v = s.current, b = (a == null ? void 0 : a.contentRect) ?? null;
      return (!v || v.width !== y || v.height !== g || v.contentRect.x !== ((b == null ? void 0 : b.x) ?? 0) || v.contentRect.y !== ((b == null ? void 0 : b.y) ?? 0) || v.contentRect.width !== ((b == null ? void 0 : b.width) ?? y) || v.contentRect.height !== ((b == null ? void 0 : b.height) ?? g) || v.preferredEffectBackend !== i) && (v && j0(v), s.current = nS(y, g, b), s.current.requestRedraw = () => {
        m.current || h((S) => S + 1);
      }, s.current.preferredEffectBackend = i), s.current;
    }
  }), [
    l,
    u,
    i,
    p,
    a
  ]);
}, Z8 = ({
  width: n,
  height: a,
  fit: i,
  className: l,
  style: u,
  effects: s,
  effectsOutputSize: m,
  onCanvasUpdated: p,
  ...h
}, y) => {
  const g = d.useRef(null), v = is(m), b = d.useRef(null), S = d.useRef(0), C = d.useMemo(() => typeof document > "u" ? null : document.createElement("canvas"), []), E = d.useCallback((A) => {
    const N = g.current, M = n ?? A.displayWidth, T = a ?? A.displayHeight;
    if (!N)
      throw new Error("Canvas ref is not set");
    if (!C)
      throw new Error("Source canvas is not available");
    const I = b.current;
    if (I && I.canvas === N && I.chainState === v && I.imageData === A && I.effects === s && I.fit === i && I.canvasWidth === M && I.canvasHeight === T)
      return Promise.resolve(!0);
    b.current = null;
    const L = ++S.current;
    C.width = M, C.height = T;
    const O = C.getContext("2d");
    if (!O)
      throw new Error("Could not get 2d context for source canvas");
    return O.drawImage(A, ...X3(i, {
      height: A.displayHeight,
      width: A.displayWidth
    }, {
      width: M,
      height: T
    })), N.width = M, N.height = T, as({
      state: v.get(M, T),
      source: C,
      effects: s,
      output: N,
      width: M,
      height: T
    }).then((k) => (k && S.current === L && (b.current = {
      canvas: N,
      chainState: v,
      imageData: A,
      effects: s,
      fit: i,
      canvasWidth: M,
      canvasHeight: T
    }, p == null || p(N)), k));
  }, [v, s, i, a, p, C, n]);
  return d.useEffect(() => {
    const A = g.current;
    if (!A)
      return;
    const N = () => {
      b.current = null, S.current++;
    };
    return A.addEventListener("contextrestored", N), () => {
      A.removeEventListener("contextrestored", N);
    };
  }, []), d.useImperativeHandle(y, () => ({
    draw: E,
    getCanvas: () => {
      if (!g.current)
        throw new Error("Canvas ref is not set");
      return g.current;
    },
    clear: () => {
      var N;
      const A = (N = g.current) == null ? void 0 : N.getContext("2d");
      if (!A)
        throw new Error("Could not get 2d context");
      b.current = null, S.current++, A.clearRect(0, 0, g.current.width, g.current.height), p == null || p(g.current);
    }
  }), [E, p]), /* @__PURE__ */ x.jsx("canvas", {
    ref: g,
    className: l,
    style: u,
    ...h
  });
}, W8 = pe.forwardRef(Z8), iS = async ({
  resolvedSrc: n,
  signal: a,
  requestInit: i,
  contentType: l
}) => {
  if (typeof ImageDecoder > "u")
    throw new Error("Your browser does not support the WebCodecs ImageDecoder API.");
  const u = await fetch(n, { ...i, signal: a }), { body: s } = u;
  if (!s)
    throw new Error("Got no body");
  const m = new ImageDecoder({
    data: s,
    type: l ?? u.headers.get("Content-Type") ?? "image/gif"
  });
  await Promise.all([m.completed, m.tracks.ready]);
  const { selectedTrack: p } = m.tracks;
  if (!p)
    throw m.close(), new Error("No selected track");
  return { decoder: m, selectedTrack: p };
}, J8 = 5, h2 = ({
  loopBehavior: n,
  durationFound: a,
  timeInSec: i
}) => n === "loop" ? a ? i % a : i : Math.min(i, a || 1 / 0), e7 = async ({
  resolvedSrc: n,
  signal: a,
  requestInit: i,
  currentTime: l,
  initialLoopBehavior: u
}) => {
  const { decoder: s, selectedTrack: m } = await iS({
    resolvedSrc: n,
    signal: a,
    requestInit: i,
    contentType: null
  }), p = [];
  let h = null;
  const y = async (S) => {
    const C = p.find((A) => A.frameIndex === S);
    if (C && C.frame)
      return C;
    const E = await s.decode({
      frameIndex: S,
      completeFramesOnly: !0
    });
    return C ? C.frame = E.image : p.push({
      frame: E.image,
      frameIndex: S,
      timeInSeconds: E.image.timestamp / 1e6
    }), {
      frame: E.image,
      frameIndex: S,
      timeInSeconds: E.image.timestamp / 1e6
    };
  }, g = (S) => {
    var A;
    const E = p.filter((N) => N.frame).sort((N, M) => {
      const T = Math.abs(N.timeInSeconds - S), I = Math.abs(M.timeInSeconds - S);
      return T - I;
    });
    for (let N = 0; N < E.length; N++) {
      if (N < J8)
        continue;
      const M = E[N];
      (A = M.frame) == null || A.close(), M.frame = null;
    }
  }, v = async ({
    timeInSec: S,
    loopBehavior: C
  }) => {
    const E = h2({
      durationFound: h,
      loopBehavior: C,
      timeInSec: S
    }), N = p.filter((T) => T.timeInSeconds <= E).map((T) => T.frameIndex).reduce((T, I) => Math.max(T, I), 0);
    let M = N;
    for (; ; ) {
      const T = await y(M);
      if (M++, !T.frame)
        throw new Error("No frame found");
      if (!T.frame.duration || (M === m.frameCount && h === null && (h = (T.frame.timestamp + T.frame.duration) / 1e6), T.timeInSeconds > E || M === m.frameCount))
        break;
    }
    m.frameCount - N < 3 && C === "loop" && await y(0), g(E);
  };
  return await v({
    timeInSec: l,
    loopBehavior: u
  }), await v({
    timeInSec: l,
    loopBehavior: u
  }), {
    close: () => {
      var S;
      for (const C of p)
        (S = C.frame) == null || S.close(), C.frame = null;
      s.close();
    },
    getFrame: async (S, C) => {
      if (h !== null && S > h && C === "clear-after-finish")
        return null;
      const E = h2({
        loopBehavior: C,
        durationFound: h,
        timeInSec: S
      });
      await v({ timeInSec: E, loopBehavior: C });
      const N = p.filter((M) => M.frame).reduce((M, T) => {
        const I = Math.abs(M.timeInSeconds - E), L = Math.abs(T.timeInSeconds - E);
        return I < L ? M : T;
      });
      if (!N.frame)
        throw new Error("No frame found");
      return N;
    },
    frameCount: m.frameCount
  };
}, t7 = ({
  frame: n,
  playbackRate: a,
  fps: i
}) => n * a / i, oS = async ({
  resolvedSrc: n,
  signal: a,
  requestInit: i,
  contentType: l
}) => {
  const { decoder: u, selectedTrack: s } = await iS({
    resolvedSrc: n,
    signal: a,
    requestInit: i,
    contentType: l
  });
  try {
    const { image: m } = await u.decode({
      frameIndex: s.frameCount - 1,
      completeFramesOnly: !0
    });
    try {
      if (m.duration === null)
        throw new Error("Could not determine animated image duration");
      return (m.timestamp + m.duration) / 1e6;
    } finally {
      m.close();
    }
  } finally {
    u.close();
  }
}, rf = (n) => {
  if (!n)
    return null;
  const a = { ...n };
  delete a.signal;
  const { headers: i, ...l } = a;
  return JSON.stringify({
    ...l,
    headers: i ? Array.from(new Headers(i).entries()) : null
  });
}, al = (n) => typeof window > "u" ? n : new URL(n, document.baseURI).href, n7 = {
  src: {
    type: "asset",
    assetType: "image",
    default: void 0,
    description: "Source",
    keyframable: !1
  },
  ...ma,
  loop: hx,
  ...da,
  ...tr,
  ...fa,
  ...sa,
  ...ca
}, lS = d.forwardRef(({
  src: n,
  width: a,
  height: i,
  onError: l,
  loopBehavior: u = "loop",
  playbackRate: s = 1,
  fit: m = "fill",
  requestInit: p,
  effects: h,
  effectsOutputSize: y,
  controls: g,
  onCanvasUpdated: v,
  ...b
}, S) => {
  const C = al(n), [E, A] = d.useState(null), N = (E == null ? void 0 : E.decoder) ?? null, M = d.useRef(null), { delayRender: T, continueRender: I } = nr(), L = sl(), O = Mn(), { fps: k } = An(), V = t7({ frame: O, playbackRate: s, fps: k }), q = d.useRef(V);
  q.current = V;
  const X = rf(p), G = d.useRef(p);
  G.current = p;
  const J = d.useRef(null), Y = ns({
    effects: h,
    overrideId: (g == null ? void 0 : g.overrideId) ?? null,
    runtimeValues: (g == null ? void 0 : g.runtimeValues) ?? null,
    videoConfigValues: (g == null ? void 0 : g.videoConfigValues) ?? null
  });
  d.useImperativeHandle(S, () => {
    var $;
    const re = ($ = J.current) == null ? void 0 : $.getCanvas();
    if (!re)
      throw new Error("Canvas ref is not set");
    return re;
  }, []);
  const [W] = d.useState(() => u);
  return d.useLayoutEffect(() => {
    const re = T(`Rendering <AnimatedImage/> with src="${C}"`), $ = new AbortController();
    let D = !1, z = !1, U = null;
    const ee = () => {
      z || (z = !0, I(re));
    };
    return e7({
      resolvedSrc: C,
      signal: $.signal,
      requestInit: G.current,
      currentTime: q.current,
      initialLoopBehavior: W
    }).then((oe) => {
      if (D) {
        oe.close();
        return;
      }
      U = oe, M.current = oe, A({ decoder: oe, handle: re });
    }).catch((oe) => {
      if (!D) {
        if (oe.name === "AbortError") {
          ee();
          return;
        }
        l ? (l == null || l(oe), ee()) : L(oe);
      }
    }), () => {
      D = !0, M.current = null, U == null || U.close(), $.abort(), ee();
    };
  }, [
    C,
    l,
    X,
    W,
    I,
    T,
    L
  ]), d.useLayoutEffect(() => {
    if (!N || !E || M.current !== N)
      return;
    const re = T(`Rendering frame at ${V} of <AnimatedImage src="${n}"/>`);
    I(E.handle);
    let $ = !1;
    return N.getFrame(V, u).then(async (D) => {
      var U, ee;
      if ($)
        return;
      if (D === null) {
        (U = J.current) == null || U.clear(), I(re);
        return;
      }
      await ((ee = J.current) == null ? void 0 : ee.draw(D.frame)) && !$ && I(re);
    }).catch((D) => {
      $ || (l ? (l(D), I(re)) : L(D));
    }), () => {
      $ = !0, I(re);
    };
  }, [
    V,
    N,
    E,
    u,
    l,
    n,
    I,
    T,
    Y,
    m,
    a,
    i,
    L,
    y == null ? void 0 : y.width,
    y == null ? void 0 : y.height
  ]), /* @__PURE__ */ x.jsx(W8, {
    ref: J,
    width: a,
    height: i,
    fit: m,
    effects: Y,
    effectsOutputSize: y ?? null,
    onCanvasUpdated: v,
    ...b
  });
});
lS.displayName = "AnimatedImageContent";
var k0 = ({
  src: n,
  width: a,
  height: i,
  onError: l,
  fit: u,
  playbackRate: s,
  loopBehavior: m,
  id: p,
  className: h,
  style: y,
  durationInFrames: g,
  from: v,
  premountFor: b,
  postmountFor: S,
  styleWhilePremounted: C,
  styleWhilePostmounted: E,
  cropLeft: A,
  cropRight: N,
  cropTop: M,
  cropBottom: T,
  requestInit: I,
  effects: L = [],
  effectsOutputSize: O,
  controls: k,
  motionBlur: V,
  ...q
}) => {
  const X = d.useMemo(() => ({
    type: "image",
    src: al(n),
    animated: {
      loopBehavior: m ?? "loop",
      requestInit: I ?? null
    }
  }), [n, m, I]), G = ts(L), {
    effectivePostmountFor: J,
    effectivePremountFor: Y,
    freezeFrame: W,
    isPremountingOrPostmounting: re,
    postmountingActive: $,
    premountingActive: D,
    premountingStyle: z
  } = Vr({
    from: v ?? 0,
    durationInFrames: yr({
      durationInFrames: g,
      playbackRate: s,
      loop: q.loop
    }),
    premountFor: b ?? null,
    postmountFor: S ?? null,
    style: y ?? null,
    styleWhilePremounted: C ?? null,
    styleWhilePostmounted: E ?? null,
    hideWhilePremounted: "display-none"
  }), U = ii({
    cropLeft: A,
    cropRight: N,
    cropTop: M,
    cropBottom: T,
    style: z,
    componentName: "<AnimatedImage />"
  }), ee = G3(q), oe = {
    src: n,
    width: a,
    height: i,
    onError: l,
    fit: u,
    loopBehavior: m,
    id: p,
    className: h,
    style: U ?? void 0,
    requestInit: I,
    ...ee
  };
  return /* @__PURE__ */ x.jsx(Pr, {
    frame: W,
    active: re,
    _remotionInternalIsPremounting: D,
    children: /* @__PURE__ */ x.jsx(Nn, {
      layout: "none",
      from: v ?? 0,
      playbackRate: s,
      durationInFrames: g,
      name: "<AnimatedImage>",
      _remotionInternalDocumentationLink: "https://www.remotion.dev/docs/animatedimage",
      controls: k,
      _remotionInternalEffects: G,
      _remotionInternalPremountDisplay: Y || null,
      _remotionInternalPostmountDisplay: J || null,
      _remotionInternalIsPremounting: D,
      _remotionInternalIsPostmounting: $,
      _remotionInternalIsMedia: X,
      ...q,
      children: /* @__PURE__ */ x.jsx($i, {
        children: V.primary ? /* @__PURE__ */ x.jsx(lS, {
          ...oe,
          ref: V.canvasRef,
          effects: L,
          effectsOutputSize: O ?? null,
          controls: k,
          onCanvasUpdated: V.onCanvasUpdated
        }) : /* @__PURE__ */ x.jsx("canvas", {
          ...ee,
          ref: V.canvasRef,
          id: p,
          className: h,
          width: a,
          height: i,
          style: { width: a, height: i, ...U }
        })
      })
    })
  });
}, r7 = (n) => {
  const { fps: a } = An(), { delayRender: i, continueRender: l } = nr(), u = sl(), { src: s, requestInit: m, trimBefore: p } = n, h = d.useRef(m);
  h.current = m;
  const y = d.useRef(n.onError);
  y.current = n.onError;
  const [g, v] = d.useState(null), [b, S] = d.useState(null);
  return d.useLayoutEffect(() => {
    const C = i(`Finding duration of <AnimatedImage src="${s}" />`), E = new AbortController();
    let A = !1;
    return oS({
      resolvedSrc: al(s),
      signal: E.signal,
      requestInit: h.current,
      contentType: null
    }).then((N) => {
      A || v({
        durationInFrames: Math.ceil(N * a) - (p ?? 0),
        handle: C
      });
    }).catch((N) => {
      A || (y.current ? (y.current(N), S(C)) : u(N));
    }), () => {
      A = !0, E.abort(), l(C);
    };
  }, [u, l, i, a, s, p]), d.useLayoutEffect(() => {
    g !== null && l(g.handle), b !== null && l(b);
  }, [l, g, b]), g === null || b !== null ? null : /* @__PURE__ */ x.jsx(k0, {
    ...n,
    durationInFrames: g.durationInFrames
  });
}, a7 = (n, a) => {
  const i = oi(), l = d.useContext(at), u = n.controls ? Zu(n.controls) : null, s = d.useMemo(() => JSON.stringify([
    "animated-image",
    al(n.src),
    rf(n.requestInit),
    u,
    l == null ? void 0 : l.absoluteFrom,
    l == null ? void 0 : l.playbackRate,
    n.from,
    n.trimBefore,
    n.durationInFrames,
    n.playbackRate,
    n.loop,
    n.loopBehavior,
    n.freeze
  ]), [
    u,
    l == null ? void 0 : l.absoluteFrom,
    l == null ? void 0 : l.playbackRate,
    n.src,
    n.requestInit,
    n.from,
    n.trimBefore,
    n.durationInFrames,
    n.playbackRate,
    n.loop,
    n.loopBehavior,
    n.freeze
  ]), m = K3({
    sourceKey: s,
    contentKey: JSON.stringify([
      al(n.src),
      rf(n.requestInit)
    ]),
    forwardedRef: a,
    onVideoFrame: null
  });
  if (i === !1)
    return null;
  if (!m.primary)
    return /* @__PURE__ */ x.jsx(k0, {
      ...n,
      motionBlur: m,
      loop: !1,
      durationInFrames: n.loop ? void 0 : n.durationInFrames
    });
  if (n.loop && n.durationInFrames === void 0) {
    const p = al(n.src), h = rf(n.requestInit);
    return /* @__PURE__ */ d.createElement(r7, {
      ...n,
      key: `${p}-${h}-${n.trimBefore ?? 0}`,
      motionBlur: m
    });
  }
  return /* @__PURE__ */ x.jsx(k0, {
    ...n,
    motionBlur: m
  });
}, uS = er({
  Component: d.forwardRef(a7),
  componentName: "<AnimatedImage>",
  componentIdentity: "dev.remotion.remotion.AnimatedImage",
  schema: n7,
  supportsEffects: !0
});
uS.displayName = "AnimatedImage";
Kt(uS);
var i7 = {
  type: "boolean",
  default: !1,
  description: "Disabled"
}, o7 = (n) => n, l7 = (n) => {
  const a = "backend" in n ? n.backend : ["webgpu", "webgl2", "2d"].find((p) => n.implementations[p]);
  if (!a)
    throw new Error(`Effect "${n.type}" must provide at least one implementation`);
  const i = "backend" in n ? n : {
    ...n,
    ...n.implementations[a],
    backend: a
  }, { calculateKey: l, validateParams: u } = i, s = {
    ...i,
    documentationLink: i.documentationLink ?? null,
    calculateKey: (p) => {
      const h = p.disabled ?? !1;
      return `${l(p)}-disabled-${h}`;
    },
    schema: {
      disabled: i7,
      ...i.schema
    }
  };
  return (p = {}) => (u(p), {
    definition: s,
    params: p,
    effectKey: s.calculateKey(p),
    memoized: !1
  });
}, Ki = d.createContext({
  registerRenderAsset: () => {
  },
  unregisterRenderAsset: () => {
  },
  renderAssets: []
}), u7 = ({ children: n, collectAssets: a }) => {
  const [i, l] = d.useState([]), u = d.useRef([]), s = d.useCallback((h) => {
    Sw(h), u.current = [...u.current, h], l(u.current);
  }, []);
  a && d.useImperativeHandle(a, () => ({
    collectAssets: () => {
      const h = u.current;
      return u.current = [], l([]), h;
    }
  }), []);
  const m = d.useCallback((h) => {
    u.current = u.current.filter((y) => y.id !== h), l(u.current);
  }, []);
  d.useLayoutEffect(() => {
    typeof window < "u" && (window.remotion_collectAssets = () => {
      const h = u.current;
      return u.current = [], l([]), h;
    });
  }, []);
  const p = d.useMemo(() => ({
    registerRenderAsset: s,
    unregisterRenderAsset: m,
    renderAssets: i
  }), [i, s, m]);
  return /* @__PURE__ */ x.jsx(Ki.Provider, {
    value: p,
    children: n
  });
}, Kf = ({
  trimAfter: n,
  mediaDurationInFrames: a,
  playbackRate: i,
  trimBefore: l
}) => {
  let u = a;
  return typeof n < "u" && (u = n), typeof l < "u" && (u -= l), u / i;
}, $p = ({
  durationInFrames: n,
  trimAfter: a,
  trimBefore: i
}) => {
  const l = n === void 0 ? void 0 : (i ?? 0) + n;
  return l === void 0 ? a : a === void 0 ? l : Math.min(a, l);
}, sS = d.createContext(null), s7 = () => pe.useContext(df), Xf = ({
  durationInFrames: n,
  times: a = 1 / 0,
  children: i,
  name: l,
  showInTimeline: u,
  playbackRate: s,
  ...m
}) => {
  var W;
  const p = Mn(), h = An(), y = ((W = ul()) == null ? void 0 : W.durationInFrames) ?? h.durationInFrames, g = d.useContext(at), v = (g == null ? void 0 : g.playbackRate) ?? 1, S = n / (s ?? 1), C = g ? g.cumulatedFrom + g.relativeFrom : 0, E = Math.max(0, (y - C) * v), A = C - ((g == null ? void 0 : g.cumulatedNegativeFrom) ?? 0) / v, N = C + Math.min(E, S * a) / v;
  if (ti(n, {
    component: "of the <Loop /> component",
    allowFloats: !0
  }), typeof a != "number")
    throw new TypeError(`You passed to "times" an argument of type ${typeof a}, but it must be a number.`);
  if (a !== 1 / 0 && a % 1 !== 0)
    throw new TypeError(`The "times" prop of a loop must be an integer, but got ${a}.`);
  if (a < 0)
    throw new TypeError(`The "times" prop of a loop must be at least 0, but got ${a}`);
  const M = Math.ceil(E / S), T = Math.min(M, a), I = S * (T - 1), L = p / S, O = Math.round(L), k = Math.abs(L - O) <= Number.EPSILON * Math.max(1, Math.abs(L)) * 4, V = Math.max(0, Math.min(T - 1, k ? O : Math.floor(L))), q = k ? p : V * S, X = Math.max(0, Math.min(q, I)), G = d.useMemo(() => ({
    numberOfTimes: Math.min(E / S, a),
    startOffset: -X,
    durationInFrames: S
  }), [E, X, S, a]), J = d.useMemo(() => ({
    iteration: V,
    durationInFrames: n
  }), [V, n]), Y = d.useMemo(() => ({
    startFrame: C,
    firstVisibleFrame: A,
    endFrame: N,
    playbackRate: v
  }), [C, A, N, v]);
  return T === 0 ? null : /* @__PURE__ */ x.jsx(sS.Provider, {
    value: Y,
    children: /* @__PURE__ */ x.jsx(df.Provider, {
      value: J,
      children: /* @__PURE__ */ x.jsx(Nn, {
        durationInFrames: n,
        from: X,
        name: l ?? "<Loop>",
        _remotionInternalDocumentationLink: "https://www.remotion.dev/docs/loop",
        _remotionInternalLoopDisplay: G,
        ...m,
        showInTimeline: u,
        playbackRate: s,
        children: i
      })
    })
  });
};
Xf.useLoop = s7;
var cn = ({
  logLevel: n,
  tag: a,
  message: i,
  mountTime: l
}) => {
  const u = [l ? Date.now() - l + "ms " : null, a].filter(Boolean).join(" ");
  dt.trace({ logLevel: n, tag: null }, `[${u}]`, i);
}, Qf = d.createContext({}), p2 = {}, Xh = [], cS = ({ children: n }) => {
  const [a, i] = d.useState(() => p2);
  return d.useEffect(() => {
    const l = () => {
      i(p2);
    };
    return Xh.push(l), () => {
      Xh = Xh.filter((u) => u !== l);
    };
  }, []), /* @__PURE__ */ x.jsx(Qf.Provider, {
    value: a,
    children: n
  });
}, fS = (n) => {
  const a = n.indexOf("#");
  return a === -1 ? null : a;
}, c7 = (n) => {
  const a = fS(n);
  return a === null ? n : n.slice(0, a);
}, Xi = (n) => {
  const a = d.useContext(Qf), i = fS(n), l = c7(n);
  return a[l] ? i !== null ? a[l] + n.slice(i) : a[l] : n;
}, Zf = (n, a) => {
  if (typeof n.volume != "number" && typeof n.volume != "function" && typeof n.volume < "u")
    throw new TypeError(`You have passed a volume of type ${typeof n.volume} to your <${a} /> component. Volume must be a number or a function with the signature '(frame: number) => number' undefined.`);
  if (typeof n.volume == "number" && !Number.isFinite(n.volume))
    throw new TypeError(`You have passed a volume of ${n.volume} to your <${a} /> component. Volume must be a real number.`);
  if (typeof n.volume == "number" && n.volume < 0)
    throw new TypeError(`You have passed a volume below 0 to your <${a} /> component. Volume must be between 0 and 1`);
  if (typeof n.playbackRate != "number" && typeof n.playbackRate < "u")
    throw new TypeError(`You have passed a playbackRate of type ${typeof n.playbackRate} to your <${a} /> component. Playback rate must a real number or undefined.`);
  if (typeof n.playbackRate == "number" && (isNaN(n.playbackRate) || !Number.isFinite(n.playbackRate) || n.playbackRate <= 0))
    throw new TypeError(`You have passed a playbackRate of ${n.playbackRate} to your <${a} /> component. Playback rate must be a real number above 0.`);
  if (typeof n.preservePitch != "boolean" && typeof n.preservePitch < "u")
    throw new TypeError(`'preservePitch' must be a boolean or undefined but got '${typeof n.preservePitch}' instead`);
}, f7 = (n, a) => {
  if (typeof n < "u") {
    if (typeof n != "number")
      throw new TypeError(`type of startFrom prop must be a number, instead got type ${typeof n}.`);
    if (isNaN(n) || n === 1 / 0)
      throw new TypeError("startFrom prop can not be NaN or Infinity.");
    if (n < 0)
      throw new TypeError(`startFrom must be greater than equal to 0 instead got ${n}.`);
  }
  if (typeof a < "u") {
    if (typeof a != "number")
      throw new TypeError(`type of endAt prop must be a number, instead got type ${typeof a}.`);
    if (isNaN(a))
      throw new TypeError("endAt prop can not be NaN.");
    if (a <= 0)
      throw new TypeError(`endAt must be a positive number, instead got ${a}.`);
  }
  if (a < n)
    throw new TypeError("endAt prop must be greater than startFrom prop.");
}, d7 = (n, a) => {
  if (typeof n < "u") {
    if (typeof n != "number")
      throw new TypeError(`type of trimBefore prop must be a number, instead got type ${typeof n}.`);
    if (isNaN(n) || n === 1 / 0)
      throw new TypeError("trimBefore prop can not be NaN or Infinity.");
    if (n < 0)
      throw new TypeError(`trimBefore must be greater than equal to 0 instead got ${n}.`);
  }
  if (typeof a < "u") {
    if (typeof a != "number")
      throw new TypeError(`type of trimAfter prop must be a number, instead got type ${typeof a}.`);
    if (isNaN(a))
      throw new TypeError("trimAfter prop can not be NaN.");
    if (a <= 0)
      throw new TypeError(`trimAfter must be a positive number, instead got ${a}.`);
  }
  if (a <= n)
    throw new TypeError("trimAfter prop must be greater than trimBefore prop.");
}, Wf = ({
  startFrom: n,
  endAt: a,
  trimBefore: i,
  trimAfter: l
}) => {
  if (typeof n < "u" && typeof i < "u")
    throw new TypeError("Cannot use both startFrom and trimBefore props. Use trimBefore instead as startFrom is deprecated.");
  if (typeof a < "u" && typeof l < "u")
    throw new TypeError("Cannot use both endAt and trimAfter props. Use trimAfter instead as endAt is deprecated.");
  typeof i < "u" || typeof l < "u" ? d7(i, l) : (typeof n < "u" || typeof a < "u") && f7(n, a);
}, Jf = ({
  startFrom: n,
  endAt: a,
  trimBefore: i,
  trimAfter: l
}) => ({ trimBeforeValue: i ?? n ?? void 0, trimAfterValue: l ?? a ?? void 0 }), m7 = (n, a) => {
  switch (a.type) {
    case "got-duration": {
      const i = Fr(a.src);
      return n[i] === a.durationInSeconds ? n : {
        ...n,
        [i]: a.durationInSeconds
      };
    }
    default:
      return n;
  }
}, dS = (n, a, i) => {
  n({ type: "got-duration", durationInSeconds: i, src: a });
}, Gp = d.createContext({
  durations: {},
  setDurations: () => {
    throw new Error("context missing");
  }
}), mS = ({ children: n }) => {
  const [a, i] = d.useReducer(m7, {}), l = d.useMemo(() => ({
    durations: a,
    setDurations: i
  }), [a]);
  return /* @__PURE__ */ x.jsx(Gp.Provider, {
    value: l,
    children: n
  });
}, Yp = ({
  crossOrigin: n,
  requestsVideoFrame: a,
  isClientSideRendering: i
}) => {
  if (n != null)
    return n;
  if (i || a)
    return "anonymous";
}, yf = ({
  mediaRef: n,
  mediaType: a,
  onAutoPlayError: i,
  logLevel: l,
  mountTime: u,
  reason: s,
  isPlayer: m
}) => {
  const { current: p } = n;
  if (!p)
    return;
  cn({
    logLevel: l,
    tag: "play",
    message: `Attempting to play ${p.src}. Reason: ${s}`,
    mountTime: u
  });
  const h = p.play();
  h.catch && h.catch((y) => {
    if (p && !y.message.includes("request was interrupted by a call to pause") && !y.message.includes("The operation was aborted.") && !y.message.includes("The fetching process for the media resource was aborted by the user agent") && !y.message.includes("request was interrupted by a new load request") && !y.message.includes("because the media was removed from the document") && !(y.message.includes("user didn't interact with the document") && p.muted) && (console.log(`Could not play ${a} due to following error: `, y), !p.muted)) {
      if (i) {
        i();
        return;
      }
      a === "video" && m && (dt.info({ logLevel: l, tag: "<" + a + ">" }, "The video will be muted and we'll retry playing it."), dt.info({ logLevel: l, tag: "<" + a + ">" }, "Use onAutoPlayError() to handle this error yourself."), p.muted = !0, p.play());
    }
  });
}, ei = typeof window > "u" ? d.useEffect : d.useLayoutEffect, Kp = ({
  audioContext: n,
  ref: a
}) => {
  let i = null, l = !1, u = n;
  return {
    setAudioContext: (s) => {
      u = s;
    },
    attemptToConnect: () => {
      if (l)
        throw new Error("SharedElementSourceNode has been disposed");
      !i && a.current && u && (i = u.createMediaElementSource(a.current));
    },
    get: () => {
      if (!i)
        throw new Error("Audio element not connected");
      return i;
    },
    cleanup: () => {
      i && (i.disconnect(), i = null), l = !0;
    }
  };
}, v2 = !1, h7 = (n) => {
  v2 || (v2 = !0, typeof window < "u" && dt.warn({ logLevel: n, tag: null }, "AudioContext is not supported in this browser"));
}, p7 = ({
  logLevel: n,
  latencyHint: a,
  audioEnabled: i,
  sampleRate: l
}) => {
  const u = Ge(), s = d.useRef(l);
  if (l !== s.current)
    throw new Error(`Changing the AudioContext sample rate dynamically is not supported. The sample rate was initialized with ${s.current} Hz, but ${l} Hz was passed later.`);
  const [m, p] = d.useState(null);
  return d.useEffect(() => {
    if (u.isRendering) {
      p(null);
      return;
    }
    if (!i) {
      p(null);
      return;
    }
    if (typeof AudioContext > "u") {
      h7(n), p(null);
      return;
    }
    const h = new AudioContext({
      latencyHint: a,
      sampleRate: l
    }), y = h.createGain();
    y.connect(h.destination), dt.trace({ logLevel: n, tag: "audio" }, "Creating new audio context"), h.suspend().catch((A) => {
      dt.verbose({ logLevel: n, tag: "audio" }, "Initial AudioContext suspend() was rejected", A);
    });
    let g = null, v = 0, b = null;
    return p({ audioContext: h, gainNode: y, getState: () => {
      const A = h.state;
      return g === "running" && A !== "running" ? "suspended-to-running" : g === "suspended" && A !== "suspended" ? "running-to-suspended" : A;
    }, resume: () => {
      const A = ++v;
      g = "running";
      const N = h.resume();
      return b = N, N.finally(() => {
        b === N && (b = null), v === A && (g = null);
      });
    }, suspend: () => {
      const A = ++v;
      return g = "suspended", (b ? b.catch(() => {
      }).then(() => {
        if (v === A)
          return h.suspend();
      }) : h.suspend()).finally(() => {
        v === A && (g = null);
      });
    } }), () => {
      v++, g = null, y.disconnect(h.destination), h.close().catch((A) => {
        dt.verbose({ logLevel: n, tag: "audio" }, "AudioContext close() was rejected", A);
      });
    };
  }, [n, a, u.isRendering, i, l]), m;
}, v7 = 1e3, g7 = (n, a, i, l) => new Promise((u) => {
  const s = n.currentTime, p = n.getOutputTimestamp().performanceTime, h = performance.now();
  let y = null, g = null, v = !1, b = () => {
  };
  const S = (A) => {
    v || (v = !0, y !== null && cancelAnimationFrame(y), g !== null && clearTimeout(g), i.removeEventListener("abort", b), u(A));
  };
  b = () => S("cancelled");
  const C = (A) => {
    const N = n.getOutputTimestamp();
    return A !== void 0 && N.performanceTime !== void 0 && N.performanceTime > A && N.contextTime !== void 0 && N.contextTime > s;
  }, E = () => {
    var T, I;
    y = null;
    const { currentTime: A } = n, N = n.getOutputTimestamp(), M = performance.now() - h;
    if (C(p)) {
      dt.verbose({ logLevel: a, tag: "audio" }, `waitUntilActuallyResumed: getOutputTimestamp.performanceTime advanced from ${p.toFixed(6)} to ${(T = N.performanceTime) == null ? void 0 : T.toFixed(6)} after ${M.toFixed(1)}ms. currentTime=${A.toFixed(6)} (advanced by ${(A - s).toFixed(6)}), getOutputTimestamp.performanceTime=${((I = N.performanceTime) == null ? void 0 : I.toFixed(1)) ?? "undefined"}`), S("resumed");
      return;
    }
    y = requestAnimationFrame(E);
  };
  if (i.aborted) {
    S("cancelled");
    return;
  }
  i.addEventListener("abort", b, { once: !0 }), l && (g = setTimeout(() => {
    if (C(p)) {
      S("resumed");
      return;
    }
    dt.warn({ logLevel: a, tag: "audio" }, "WARNING: You enabled autoPlay on an unmuted <Player /> and the browser did not allow the video to be started. Remotion muted the <Player /> so it can play. To properly handle this, either set the `muted` prop or remove the `autoPlay` prop"), S("failed");
  }, v7)), y = requestAnimationFrame(E);
}), Qh = "data:audio/mp3;base64,/+MYxAAJcAV8AAgAABn//////+/gQ5BAMA+D4Pg+BAQBAEAwD4Pg+D4EBAEAQDAPg++hYBH///hUFQVBUFREDQNHmf///////+MYxBUGkAGIMAAAAP/29Xt6lUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV/+MYxDUAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV", y7 = (n, a) => {
  const i = Object.keys(n);
  return i.length === Object.keys(a).length && i.every((l) => Object.prototype.hasOwnProperty.call(a, l) && n[l] === a[l]);
}, b7 = (n, a, i) => n === "src" && !i.startsWith("data:") && !a.startsWith("data:") ? new URL(i, document.baseURI).toString() !== new URL(a, document.baseURI).toString() : i !== a, Qi = d.createContext(null), os = d.createContext(null), w7 = (n) => {
  if (n === "suspended" || n === "running-to-suspended" || n === "interrupted")
    return !0;
  if (n === "running" || n === "suspended-to-running")
    return !1;
  throw new Error(`Unexpected audio context state: ${n}`);
}, hS = ({
  children: n,
  audioLatencyHint: a,
  audioEnabled: i,
  previewSampleRate: l,
  _experimentalKeepAudioContextAlive: u
}) => {
  const s = gr(), m = Ge(), p = l ?? 48e3, h = p7({
    logLevel: s,
    latencyHint: a,
    audioEnabled: i,
    sampleRate: p
  }), y = d.useRef(null), g = d.useRef(!1);
  if (d.useRef(u).current !== u)
    throw new Error("`_experimentalKeepAudioContextAlive` cannot be changed dynamically.");
  const b = d.useRef(null), S = d.useRef(0), C = d.useRef(!1), E = d.useMemo(() => ({ value: 0 }), []), A = d.useRef([]), N = d.useMemo(() => ({
    dispatch: (D) => {
      A.current.forEach((z) => z(D));
    },
    subscribe: (D) => (A.current.push(D), {
      remove: () => {
        A.current = A.current.filter((z) => z !== D);
      }
    })
  }), []), M = d.useRef({ scheduledEndTime: null, mediaEndTime: null }), T = d.useRef(/* @__PURE__ */ new Map()), I = d.useCallback((D) => T.current.delete(D), []), L = d.useMemo(() => ({
    node: D,
    mediaTimestamp: z,
    sourceOffset: U,
    scheduledTime: ee,
    duration: oe,
    offset: fe,
    originalUnloopedMediaTimestamp: ue
  }) => {
    if (!h)
      throw new Error("Audio context not found");
    const _ = h.getState();
    if (_ === "closed")
      return {
        type: "not-started",
        reason: "audio context is closed"
      };
    const j = w7(_) || u && y.current !== h.audioContext;
    oe > 0 && (j ? T.current.set(D, {
      scheduledTime: ee,
      offset: fe,
      duration: oe
    }) : D.start(ee, fe, oe));
    const H = ee + oe / D.playbackRate.value, P = z + fe - U, ne = P + oe, de = h.audioContext.baseLatency + h.audioContext.outputLatency, se = ee - h.audioContext.currentTime, ae = M.current, ce = ae.scheduledEndTime !== null && Math.abs(ee - ae.scheduledEndTime) > 1e-3, ve = ae.mediaEndTime !== null && Math.abs(P - ae.mediaEndTime) > 1e-3;
    return dt.verbose({ logLevel: s, tag: "audio-scheduling" }, "scheduled %c%s%c %s %c%s%c %s %c%s%c %s %s %s %s %s", ce ? "color: red; font-weight: bold" : "", ee.toFixed(4), "", H.toFixed(4), ve ? "color: red; font-weight: bold" : "", P.toFixed(4), "", ne.toFixed(4), oe < 0 || se < 0 ? "color: red; font-weight: bold" : "color: blue; font-weight: bold", oe < 0 ? "missed " + Math.abs(fe).toFixed(2) + "s" : Math.abs(se).toFixed(2) + (se < 0 ? " delay" : " ahead"), "", "current=" + h.audioContext.currentTime.toFixed(4), "offset=" + fe.toFixed(4), "latency=" + de.toFixed(4), "state=" + h.audioContext.state, ue !== P ? "original_ts=" + ue.toFixed(4) : "", "action=" + (j ? "schedule" : "start"), ""), ae.scheduledEndTime = H, ae.mediaEndTime = ne, oe > 0 ? {
      type: "started",
      scheduledTime: ee
    } : {
      type: "not-started",
      reason: "missed " + Math.abs(fe).toFixed(2) + "s"
    };
  }, [h, u, s]), O = d.useRef(null), k = d.useRef(null), V = d.useRef(null), q = d.useCallback(() => {
    if (!h || V.current === null)
      return;
    const D = h.audioContext.currentTime, z = O.current, U = V.current + 0.03, { gain: ee } = h.gainNode;
    if (ee.cancelScheduledValues(D), !g.current || z !== null && z <= D) {
      ee.setValueAtTime(0, D);
      return;
    }
    if (ee.setValueAtTime(Math.min(1, (D - V.current) / 0.03), D), D < U) {
      const oe = z === null ? U : Math.min(U, z);
      ee.linearRampToValueAtTime((oe - V.current) / 0.03, oe);
    }
    z !== null && ee.setValueAtTime(0, z);
  }, [h]), X = d.useCallback((D, z) => {
    k.current = z, O.current !== D && (O.current = D, q());
  }, [q]), G = d.useCallback(() => {
    var fe;
    if (g.current = !0, !h)
      return Promise.resolve();
    const D = C.current;
    if (C.current = !1, y.current === h.audioContext || (y.current = h.audioContext, O.current = ((fe = k.current) == null ? void 0 : fe.call(k)) ?? null, V.current = h.audioContext.currentTime, q(), T.current.forEach((ue, _) => {
      _.start(ue.scheduledTime, ue.offset, ue.duration);
    }), T.current.clear(), u && h.audioContext.state === "running"))
      return Promise.resolve();
    const z = h.resume(), U = new AbortController(), ee = S.current++, oe = new Promise((ue) => {
      g7(h.audioContext, s, U.signal, D).then(ue), z.catch((_) => {
        dt.warn({ logLevel: s, tag: "audio" }, "AudioContext resume rejected, muting playback and continuing without audio", _), U.abort(), ue("failed");
      });
    }).finally(() => {
      var ue;
      ((ue = b.current) == null ? void 0 : ue.id) === ee && (b.current = null);
    });
    return b.current = {
      abortController: U,
      id: ee,
      promise: oe
    }, z.catch(() => {
    });
  }, [
    h,
    u,
    s,
    q
  ]), J = d.useCallback(() => (C.current = !0, G()), [G]), Y = d.useCallback(() => {
    var D;
    return ((D = b.current) == null ? void 0 : D.promise) ?? null;
  }, []), W = d.useCallback(() => {
    var D;
    return g.current = !1, C.current = !1, (D = b.current) == null || D.abortController.abort(), !h || y.current !== h.audioContext ? Promise.resolve() : (y.current = null, u ? (h.gainNode.gain.cancelScheduledValues(h.audioContext.currentTime), h.gainNode.gain.setValueAtTime(0, h.audioContext.currentTime), Promise.resolve()) : h.suspend().catch((z) => {
      dt.verbose({ logLevel: s, tag: "audio" }, "AudioContext suspend rejected", z);
    }));
  }, [h, u, s]);
  ei(() => {
    if (!u || !h || typeof window > "u")
      return;
    const D = () => {
      h.audioContext.state !== "running" && h.resume().catch(() => {
      });
    };
    return D(), window.addEventListener("pointerdown", D, {
      capture: !0,
      passive: !0
    }), window.addEventListener("keydown", D, { capture: !0, passive: !0 }), () => {
      window.removeEventListener("pointerdown", D, { capture: !0 }), window.removeEventListener("keydown", D, { capture: !0 });
    };
  }, [h, u]);
  const re = i && !m.isRendering && typeof AudioContext < "u" && h === null, $ = d.useMemo(() => ({
    sampleRate: p,
    audioContextPending: re,
    audioContext: (h == null ? void 0 : h.audioContext) ?? null,
    getAudioContextState: () => (h == null ? void 0 : h.getState()) ?? null,
    gainNode: (h == null ? void 0 : h.gainNode) ?? null,
    audioSyncAnchor: E,
    audioSyncAnchorEmitter: N,
    scheduleAudioNode: L,
    resume: G,
    resumeAsAutoPlay: J,
    setPlaybackEnd: X,
    suspend: W,
    getIsResumingAudioContext: Y,
    unscheduleAudioNode: I,
    _experimentalKeepAudioContextAlive: u
  }), [
    p,
    re,
    h,
    E,
    N,
    L,
    G,
    J,
    X,
    W,
    Y,
    I,
    u
  ]);
  return ei(() => {
    const D = T.current;
    return g.current && G(), () => {
      var z;
      (z = b.current) == null || z.abortController.abort(), D.clear();
    };
  }, [G]), /* @__PURE__ */ x.jsx(Qi.Provider, {
    value: $,
    children: n
  });
}, pS = ({ children: n, numberOfAudioTags: a }) => {
  const i = d.useRef(/* @__PURE__ */ new Map()), [l] = d.useState(a);
  if (a !== l)
    throw new Error("The number of shared audio tags has changed dynamically. Once you have set this property, you cannot change it afterwards.");
  const u = gr(), s = Ku(), m = Ge(), p = d.useContext(Qi), h = (p == null ? void 0 : p.audioContext) ?? null, y = p == null ? void 0 : p.resume, [g] = d.useState(() => new Array(a).fill(!0).map(() => {
    const M = d.createRef();
    return {
      id: Math.random(),
      ref: M,
      mediaElementSourceNode: Kp({
        audioContext: h,
        ref: M
      })
    };
  }));
  for (const { mediaElementSourceNode: M } of g)
    M.setAudioContext(h);
  (pe.useInsertionEffect ?? pe.useLayoutEffect)(() => () => {
    requestAnimationFrame(() => {
      g.forEach(({ mediaElementSourceNode: M }) => {
        M.cleanup();
      });
    });
  }, [g]);
  const b = d.useCallback(() => {
    const M = g.find((T) => !i.current.has(T));
    if (!M)
      throw new Error(`Tried to simultaneously mount ${a + 1} <Html5Audio /> tags at the same time. With the current settings, the maximum amount of <Html5Audio /> tags is limited to ${a} at the same time. Remotion pre-mounts silent audio tags to help avoid browser autoplay restrictions. See https://remotion.dev/docs/player/autoplay#using-the-numberofsharedaudiotags-prop for more information on how to increase this limit.`);
    return i.current.set(M, null), M;
  }, [a, g]), S = d.useCallback((M) => {
    i.current.delete(M);
    const T = M.ref.current;
    T && T.src !== Qh && (T.src = Qh);
  }, []), C = d.useCallback((M, T) => {
    const I = i.current.get(M);
    i.current.set(M, T);
    const L = M.ref.current;
    !L || I && y7(T.aud, I.aud) || Object.keys(T.aud).forEach((O) => {
      b7(O, T.aud[O], L[O]) && (L[O] = T.aud[O]);
    });
  }, []), E = d.useCallback(() => {
    g.forEach((M) => {
      const T = i.current.get(M);
      T != null && T.premounting || yf({
        mediaRef: M.ref,
        mediaType: "audio",
        onAutoPlayError: null,
        logLevel: u,
        mountTime: s,
        reason: "playing all audios",
        isPlayer: m.isPlayer
      });
    }), y == null || y();
  }, [u, s, g, m.isPlayer, y]), A = d.useMemo(() => ({
    registerAudio: b,
    unregisterAudio: S,
    updateAudio: C,
    playAllAudios: E,
    numberOfAudioTags: a
  }), [
    a,
    E,
    b,
    S,
    C
  ]), N = d.useMemo(() => g.map(({ id: M, ref: T }) => /* @__PURE__ */ x.jsx("audio", {
    ref: T,
    preload: "metadata",
    src: Qh
  }, M)), [g]);
  return /* @__PURE__ */ x.jsxs(os.Provider, {
    value: A,
    children: [
      N,
      n
    ]
  });
}, S7 = ({ aud: n, premounting: a }) => {
  const i = d.useContext(Qi), l = d.useContext(os), u = l && l.numberOfAudioTags > 0 ? l : null, s = (u == null ? void 0 : u.registerAudio) ?? null, m = (u == null ? void 0 : u.unregisterAudio) ?? null, p = (u == null ? void 0 : u.updateAudio) ?? null, h = d.useRef(null), y = d.useRef(null), g = (i == null ? void 0 : i.audioContext) ?? null, [v] = d.useState(() => u ? null : Kp({ audioContext: g, ref: h }));
  v == null || v.setAudioContext(g), ei(() => {
    if (!s || !m)
      return;
    const S = s();
    return y.current = S, h.current = S.ref.current, () => {
      h.current = null, y.current = null, m(S);
    };
  }, [s, m]), ei(() => {
    y.current && (p == null || p(y.current, { aud: n, premounting: a }));
  }, [n, a, s, m, p]);
  const b = d.useCallback(() => {
    var S;
    return ((S = y.current) == null ? void 0 : S.mediaElementSourceNode) ?? v;
  }, [v]);
  return {
    el: h,
    getSource: b,
    cleanupOnMediaTagUnmount: (v == null ? void 0 : v.cleanup) ?? null
  };
}, E7 = 1e-5, bf = (n, a) => Math.abs(n - a) < E7, vS = (n, a) => Math.round(n / a * 100) / 100, wf = () => {
  if (typeof window > "u")
    return !1;
  const { userAgent: n } = window.navigator;
  return /AppleWebKit/.test(n) && !/Chrome\/|Chromium\/|Android/.test(n);
}, ed = () => {
  if (typeof window > "u")
    return !1;
  const { userAgent: n, platform: a, maxTouchPoints: i } = window.navigator, l = /iP(ad|od|hone)/i.test(n), u = a === "MacIntel" && i > 1;
  return (l || u) && wf();
}, x7 = (n) => ed() && n.startsWith("blob:"), P0 = ({
  actualFrom: n,
  fps: a
}) => vS(Math.max(0, -n), a), V0 = ({
  duration: n,
  fps: a
}) => vS(n, a), C7 = ({
  actualSrc: n,
  actualFrom: a,
  duration: i,
  fps: l
}) => {
  if (x7(n) || n.startsWith("data:") || !!new URL(n, (typeof window > "u" ? null : window.location.href) ?? "http://localhost:3000").hash || !Number.isFinite(a))
    return n;
  const s = `${n}#t=${P0({ actualFrom: a, fps: l })}`;
  return Number.isFinite(i) ? `${s},${V0({ duration: i, fps: l })}` : s;
}, T7 = ({
  prevStartFrom: n,
  newStartFrom: a,
  prevDuration: i,
  newDuration: l,
  fps: u
}) => {
  const s = P0({ actualFrom: n, fps: u }), m = P0({ actualFrom: a, fps: u }), p = V0({ duration: i, fps: u }), h = V0({ duration: l, fps: u });
  return !(m < s || h > p);
}, R7 = ({
  actualSrc: n,
  actualFrom: a,
  duration: i,
  fps: l
}) => {
  const u = d.useRef(a), s = d.useRef(i), m = d.useRef(n);
  return (!T7({
    prevStartFrom: u.current,
    newStartFrom: a,
    prevDuration: s.current,
    newDuration: i,
    fps: l
  }) || n !== m.current) && (u.current = a, s.current = i, m.current = n), C7({
    actualSrc: m.current,
    actualFrom: u.current,
    duration: s.current,
    fps: l
  });
}, g2 = !1, M7 = (n) => {
  g2 || (g2 = !0, dt.warn({ logLevel: n, tag: null }, "In Safari, setting a volume and a playback rate at the same time is buggy."), dt.warn({ logLevel: n, tag: null }, "In Desktop Safari, only volumes <= 1 will be applied."), dt.warn({ logLevel: n, tag: null }, n, "In Mobile Safari, the volume will be ignored and set to 1 if a playbackRate is set."));
}, gS = ({
  mediaRef: n,
  volume: a,
  logLevel: i,
  getSource: l,
  shouldUseWebAudioApi: u
}) => {
  var g;
  const s = d.useRef(null), m = d.useRef(a);
  m.current = a;
  const p = d.useContext(Qi);
  if (!p)
    throw new Error("useAmplification must be used within a SharedAudioContext");
  const { audioContext: h, gainNode: y } = p;
  if (typeof window < "u" && d.useLayoutEffect(() => {
    var S, C;
    if (!h || !n.current || !u)
      return;
    if (n.current.playbackRate !== 1 && wf()) {
      M7(i);
      return;
    }
    const v = l();
    if (!v || !y)
      return;
    const b = new GainNode(h, {
      gain: m.current
    });
    return v.attemptToConnect(), v.get().connect(b), b.connect(y), s.current = {
      gainNode: b
    }, dt.trace({ logLevel: i, tag: null }, `Starting to amplify ${(S = n.current) == null ? void 0 : S.src}. Gain = ${m.current}, playbackRate = ${(C = n.current) == null ? void 0 : C.playbackRate}`), () => {
      s.current = null, b.disconnect(), v.get().disconnect();
    };
  }, [
    i,
    n,
    h,
    l,
    u,
    y
  ]), s.current) {
    const v = a;
    bf(s.current.gainNode.gain.value, v) || (s.current.gainNode.gain.value = v, dt.trace({ logLevel: i, tag: null }, `Setting gain to ${v} for ${(g = n.current) == null ? void 0 : g.src}`));
  }
  return typeof window < "u" && d.useLayoutEffect(() => {
    const v = n.current;
    if (!v)
      return;
    (wf() && v.playbackRate !== 1 || !u) && !bf(a, v.volume) && (v.volume = Math.min(a, 1));
  }), s;
}, A7 = (n, a, i) => {
  var s;
  const { current: l } = n;
  if (!l)
    return;
  if (l.duration) {
    (s = a.current) == null || s.call(a, i ?? l.src, l.duration);
    return;
  }
  const u = () => {
    var m;
    (m = a.current) == null || m.call(a, i ?? l.src, l.duration);
  };
  return l.addEventListener("loadedmetadata", u), () => {
    l.removeEventListener("loadedmetadata", u);
  };
}, yS = (n, a, i, l) => {
  const u = d.useRef(a);
  u.current = a, ei(A7.bind(null, n, u, l ? null : i), [n, i, l]);
}, bS = (n) => {
  requestAnimationFrame(() => n == null ? void 0 : n());
}, li = d.createContext(0), Xp = () => {
  const n = d.useContext(at);
  return (n == null ? void 0 : n.cumulatedNegativeFrom) ?? 0;
}, ml = (n) => {
  const a = Xf.useLoop(), i = d.useContext(sS), l = d.useContext(at), u = Mn(), s = Xp();
  return n === "repeat" || a === null ? u + s : u + s + a.durationInFrames * a.iteration * ((l == null ? void 0 : l.playbackRate) ?? 1) / ((i == null ? void 0 : i.playbackRate) ?? 1);
}, Qp = (n) => {
  var l;
  if (n.startsWith("data:"))
    return "Data URL";
  if (n.startsWith("blob:")) {
    const u = typeof window > "u" || (l = window.remotion_staticFiles) == null ? void 0 : l.find((s) => s.src === n);
    return u ? Qp(u.name) : "Blob URL";
  }
  const a = n.split("/").map((u) => u.split("\\")).flat(1), i = a[a.length - 1];
  try {
    return decodeURIComponent(i);
  } catch {
    return i;
  }
}, N7 = ({
  compositionDurationInFrames: n,
  playbackRate: a,
  trimBefore: i,
  trimAfter: l,
  parentSequenceDurationInFrames: u,
  loop: s
}) => {
  if (s)
    return n;
  const m = Kf({
    mediaDurationInFrames: n * a + (i ?? 0),
    playbackRate: a,
    trimBefore: i,
    trimAfter: l
  });
  if (u !== null) {
    const p = Math.min(u, m);
    return Number(p.toFixed(10));
  }
  return m;
}, O7 = [], wS = ({
  src: n,
  displayName: a,
  trimBefore: i,
  trimAfter: l,
  playbackRate: u,
  sequenceDurationInFrames: s,
  mediaStartsAt: m,
  loop: p,
  muted: h
}) => {
  if (!n)
    throw new Error("No src passed");
  const y = d.useContext(at), g = N7({
    compositionDurationInFrames: s,
    playbackRate: u,
    trimBefore: i,
    trimAfter: l,
    parentSequenceDurationInFrames: y === null ? null : y.durationInFrames + y.trimBefore,
    loop: p
  }), v = 0 - m + (i ?? 0);
  return d.useMemo(() => ({
    duration: g,
    finalDisplayName: a ?? Qp(n),
    startMediaFrom: v,
    src: n,
    playbackRate: u,
    muted: h
  }), [g, a, n, v, u, h]);
}, Zp = ({
  src: n,
  mediaType: a,
  playbackRate: i,
  displayName: l,
  id: u,
  getStack: s,
  showInTimeline: m,
  premountDisplay: p,
  postmountDisplay: h,
  loopDisplay: y,
  documentationLink: g,
  muted: v
}) => {
  var J, Y;
  const b = d.useContext(at), S = d.useContext(Fi), C = d.useContext(li), E = d.useContext(cl), { durationInFrames: A } = An(), N = Xp(), M = d.useContext(Dp), { isStudio: T } = Ge(), I = s(), L = d.useCallback(() => I, [I]), O = d.useMemo(() => a === "video" && (T || M) ? Ip.createRef() : null, [M, T, a]), { duration: k, finalDisplayName: V } = wS({
    src: n,
    displayName: l,
    trimAfter: void 0,
    trimBefore: void 0,
    playbackRate: i,
    sequenceDurationInFrames: A + ((b == null ? void 0 : b.trimBefore) ?? 0),
    mediaStartsAt: N,
    loop: !1,
    muted: v
  }), q = d.useCallback(() => {
    if (!n)
      throw new Error("No src passed");
    return {
      effectRuntimeValues: null,
      ...S ? {
        timelineTrack: {
          ...S,
          role: "clip",
          seriesOffset: null
        }
      } : {},
      type: a,
      src: n,
      id: u,
      duration: k,
      from: 0,
      trimBefore: null,
      parent: (b == null ? void 0 : b.id) ?? null,
      displayName: V,
      documentationLink: g,
      muted: v,
      showInTimeline: !0,
      timelineOrder: null,
      startMediaFrom: C,
      mediaFrameAtSequenceZero: C * (1 - i),
      loopDisplay: y,
      playbackRate: i,
      sequencePlaybackRate: 1,
      getStack: L,
      premountDisplay: p,
      postmountDisplay: h,
      controls: null,
      effects: O7,
      refForOutline: O,
      isInsideSeries: !1,
      frozenFrame: null,
      frozenMediaFrame: null
    };
  }, [
    k,
    u,
    S,
    b == null ? void 0 : b.id,
    n,
    a,
    C,
    i,
    L,
    p,
    h,
    y,
    g,
    V,
    O,
    v
  ]), X = T || E || typeof window < "u" && ((Y = (J = window.process) == null ? void 0 : J.env) == null ? void 0 : Y.NODE_ENV) === "test", G = A3({
    getSequence: X && m ? q : null,
    id: u
  });
  return { automaticOutlineRef: O, registration: G };
}, ju = {
  audioIteratorsCreated: 0,
  mediabunnySinksOpen: 0,
  bufferingHandlesCreated: 0,
  bufferingStatesTriggered: 0
}, y2 = 100, kc = 50, _i = [], Yo = { panel: !1, webmcp: !1 }, _7 = 1, D7 = 1, Di = 0, Zh = 0, pr = {
  isEnabled: () => Yo.panel || Yo.webmcp,
  setEnabled: (n, a) => {
    Yo[n] !== a && (Yo[n] = a, Di++);
  },
  createHandle: (n) => pr.isEnabled() ? {
    ...(n == null ? void 0 : n()) ?? {
      compositionId: null,
      frame: 0,
      stack: null,
      owners: []
    },
    id: _7++,
    createdAt: performance.now(),
    releasedAt: null,
    releasedFrame: null
  } : null,
  releaseHandle: (n, a) => {
    n.releasedAt === null && (n.releasedAt = performance.now(), n.releasedFrame = a, Di++);
  },
  startEvent: ({
    compositionId: n,
    frame: a,
    handles: i,
    untracedHandles: l
  }) => {
    if (!pr.isEnabled())
      return null;
    const u = {
      id: D7++,
      compositionId: n,
      frame: a,
      startedAt: performance.now(),
      endedAt: null,
      endReason: null,
      handles: i.slice(0, kc),
      omittedHandles: l + Math.max(0, i.length - kc)
    };
    return _i.push(u), _i.length > y2 && (_i.shift(), Zh++), Di++, u;
  },
  addHandle: (n, a) => {
    a && n.handles.length < kc ? n.handles.push(a) : n.omittedHandles++, Di++;
  },
  endEvent: (n, a) => {
    n.endedAt === null && (n.endedAt = performance.now(), n.endReason = a, Di++);
  },
  clear: () => {
    for (let n = _i.length - 1; n >= 0; n--)
      _i[n].endedAt !== null && _i.splice(n, 1);
    Zh = 0, Di++;
  },
  getSnapshot: () => ({
    enabled: pr.isEnabled(),
    panelEnabled: Yo.panel,
    webmcpEnabled: Yo.webmcp,
    revision: Di,
    maxEvents: y2,
    maxHandlesPerEvent: kc,
    droppedEvents: Zh,
    events: _i.map((n) => ({
      ...n,
      handles: n.handles.map((a) => ({
        ...a,
        owners: a.owners.map((i) => ({ ...i }))
      }))
    }))
  })
}, I7 = (n) => {
  let a = n.disposed;
  return a || ju.mediabunnySinksOpen++, () => {
    a || (a = !0, ju.mediabunnySinksOpen--);
  };
}, z7 = (n, a, i, l) => {
  const [{ blockCount: u, handles: s }, m] = d.useState({ blockCount: 0, handles: [] }), p = d.useRef(null), h = d.useContext(zf), { frameRef: y } = d.useContext(Rn), g = d.useCallback(() => {
    const C = h.current.canvasContent, E = (C == null ? void 0 : C.type) === "composition" ? C.compositionId : null;
    return {
      compositionId: E,
      frame: E === null ? 0 : y.current[E] ?? 0
    };
  }, [h, y]), b = Ge().isRendering, S = d.useCallback((C) => {
    if (b)
      return {
        unblock: () => {
        }
      };
    ju.bufferingHandlesCreated++;
    const E = pr.createHandle(C);
    p.current && p.current.endedAt === null && pr.addHandle(p.current, E);
    let A = !1;
    return m((N) => ({
      blockCount: N.blockCount + 1,
      handles: E ? [...N.handles, E] : N.handles
    })), {
      unblock: () => {
        A || (A = !0, E && pr.releaseHandle(E, g().frame), m((N) => ({
          blockCount: N.blockCount - 1,
          handles: E ? N.handles.filter((M) => M !== E) : N.handles
        })));
      }
    };
  }, [g, b]);
  return d.useEffect(() => {
    b || u > 0 && !l() && (ju.bufferingStatesTriggered++, p.current = pr.startEvent({
      ...g(),
      handles: s,
      untracedHandles: u - s.length
    }), i(!0), cn({
      logLevel: n,
      message: "Player is entering buffer state",
      mountTime: a,
      tag: "player"
    }));
  }, [u]), typeof window < "u" && d.useLayoutEffect(() => {
    b || u === 0 && l() && (p.current && (pr.endEvent(p.current, "resumed"), p.current = null), i(!1), cn({
      logLevel: n,
      message: "Player is exiting buffer state",
      mountTime: a,
      tag: "player"
    }));
  }, [u]), d.useEffect(() => () => {
    p.current && (pr.endEvent(p.current, "unmounted"), p.current = null);
  }, []), d.useMemo(() => ({ addBlock: S }), [S]);
}, ls = pe.createContext(null), SS = ({ children: n }) => {
  const { logLevel: a, mountTime: i } = d.useContext(Bi), { isBuffering: l, setBuffering: u } = d.useContext(Rn), s = z7(a ?? "info", i, u, l);
  return /* @__PURE__ */ x.jsx(ls.Provider, {
    value: s,
    children: n
  });
}, td = () => {
  var p;
  const n = d.useContext(ls), a = gr(), i = ((p = d.useContext(at)) == null ? void 0 : p.id) ?? null, l = d.useContext(Ju), u = d.useContext(zf), { frameRef: s } = d.useContext(Rn), m = n ? n.addBlock : null;
  return d.useMemo(() => ({
    delayPlayback: () => {
      if (!m)
        throw new Error("Tried to enable the buffering state, but a Remotion context was not found. This API can only be called in a component that was passed to the Remotion Player or a <Composition>. Or you might have experienced a version mismatch - run `npx remotion versions` and ensure all packages have the same version. This error is thrown by the buffer state https://remotion.dev/docs/player/buffer-state");
      const h = pr.isEnabled() || a === "trace" ? new Error().stack ?? null : null;
      dt.trace({ logLevel: a, tag: "[buffer-state]" }, "Adding buffer handle", h);
      const { unblock: y } = m(() => {
        var E;
        const v = u.current.canvasContent, b = (v == null ? void 0 : v.type) === "composition" ? v.compositionId : null, S = [];
        let C = i;
        for (; C !== null && S.length < 16; ) {
          const A = l.current.find((N) => N.id === C);
          if (!A)
            break;
          S.push({
            sequenceId: A.id,
            name: A.displayName || A.type,
            source: "src" in A ? A.src : null,
            stack: A.getStack(),
            overrideId: ((E = A.controls) == null ? void 0 : E.overrideId) ?? null
          }), C = A.parent;
        }
        return {
          compositionId: b,
          frame: b === null ? 0 : s.current[b] ?? 0,
          stack: h,
          owners: S
        };
      });
      let g = !1;
      return {
        unblock: () => {
          g || (g = !0, dt.trace({ logLevel: a, tag: "[buffer-state]" }, "Removing buffer handle"), y());
        }
      };
    }
  }), [m, a, i, l, u, s]);
}, L7 = ({
  mediaRef: n,
  mediaType: a,
  onVariableFpsVideoDetected: i,
  pauseWhenBuffering: l,
  logLevel: u,
  mountTime: s
}) => {
  const m = d.useRef(!1), { delayPlayback: p } = td(), h = d.useCallback((y) => {
    var C;
    if (a !== "video" || !l)
      return;
    const g = n.current;
    if (!g)
      return;
    if (g.readyState >= g.HAVE_FUTURE_DATA && !wf()) {
      cn({
        logLevel: u,
        message: `Not using buffer until first frame, because readyState is ${g.readyState} and is not Safari or Desktop Chrome`,
        mountTime: s,
        tag: "buffer"
      });
      return;
    }
    if (!g.requestVideoFrameCallback) {
      cn({
        logLevel: u,
        message: "Not using buffer until first frame, because requestVideoFrameCallback is not supported",
        mountTime: s,
        tag: "buffer"
      });
      return;
    }
    m.current = !0, cn({
      logLevel: u,
      message: `Buffering ${(C = n.current) == null ? void 0 : C.src} until the first frame is received`,
      mountTime: s,
      tag: "buffer"
    });
    const v = p(), b = () => {
      v.unblock(), g.removeEventListener("ended", b, {
        once: !0
      }), g.removeEventListener("pause", b, {
        once: !0
      }), m.current = !1;
    }, S = () => {
      b();
    };
    g.requestVideoFrameCallback((E, A) => {
      Math.abs(A.mediaTime - y) > 0.5 && i(), b();
    }), g.addEventListener("ended", S, { once: !0 }), g.addEventListener("pause", S, { once: !0 }), g.addEventListener("canplay", S, {
      once: !0
    });
  }, [
    p,
    u,
    n,
    a,
    s,
    i,
    l
  ]);
  return d.useMemo(() => ({
    isBuffering: () => m.current,
    bufferUntilFirstFrame: h
  }), [h]);
}, j7 = (n) => {
  const {
    duration: a,
    currentTime: i,
    paused: l,
    ended: u,
    desiredUnclampedTime: s,
    mediaTagTime: m,
    rvcTime: p,
    isVariableFpsVideo: h,
    acceptableTimeShift: y,
    lastSeekDueToShift: g,
    playing: v,
    playbackRate: b,
    mediaTagBufferingOrStalled: S,
    playerBuffering: C,
    absoluteFrame: E,
    onlyWarnForMediaSeekingError: A,
    isPremounting: N,
    isPostmounting: M,
    pauseWhenBuffering: T,
    mediaType: I
  } = n, L = !Number.isNaN(a) && Number.isFinite(a) ? Math.min(a, s) : s, O = Math.abs(L - m);
  if (O > y && g !== L)
    return {
      type: "seek-due-to-shift",
      shouldBeTime: L,
      why: `because time shift is too big. shouldBeTime = ${L}, isTime = ${m}, requestVideoCallbackTime = ${p}, timeShift = ${O}${h ? ", isVariableFpsVideo = true" : ""}, isPremounting = ${N}, isPostmounting = ${M}, pauseWhenBuffering = ${T}`,
      bufferUntilFirstFrame: v && b > 0,
      playReason: v && l ? "player is playing but media tag is paused, and just seeked" : null,
      warnAboutNonSeekable: !A
    };
  const k = v ? 0.15 : 0.01, V = Math.abs(i - L) > k, q = i - L, X = I === "audio" && v && b > 0 && V && q > 0 && q <= y;
  if (!v || C && !S)
    return {
      type: "seek-if-not-playing",
      shouldBeTime: L,
      why: V && !X ? `not playing or something else is buffering. time offset is over seek threshold (${k})` : null
    };
  if (!v || C)
    return { type: "none" };
  const J = l && !u;
  if (J && X)
    return { type: "none" };
  if (J || E === 0) {
    const W = J ? "media tag is paused" : "absolute frame is 0";
    return {
      type: "play-and-seek",
      shouldBeTime: L,
      why: V ? `is over timeshift threshold (threshold = ${k}) and ${W}` : null,
      playReason: `player is playing and ${W}`,
      bufferUntilFirstFrame: !h && b > 0
    };
  }
  return { type: "none" };
}, F7 = (n) => {
  var l, u;
  const a = pe.useRef({
    time: ((l = n.current) == null ? void 0 : l.currentTime) ?? 0
  }), i = ((u = n.current) == null ? void 0 : u.currentTime) ?? null;
  return i !== null && (a.current.time = i), a;
}, af = ({
  mediaRef: n,
  time: a,
  logLevel: i,
  why: l,
  mountTime: u
}) => {
  const s = ed() ? Number(a.toFixed(1)) : a;
  return cn({
    logLevel: i,
    tag: "seek",
    message: `Seeking from ${n.currentTime} to ${s}. src= ${n.src} Reason: ${l}`,
    mountTime: u
  }), n.currentTime = s, s;
}, k7 = ({
  element: n,
  shouldBuffer: a,
  isPremounting: i,
  isPostmounting: l,
  logLevel: u,
  mountTime: s,
  src: m
}) => {
  const p = td(), [h, y] = d.useState(!1);
  return ei(() => {
    let g = [];
    const { current: v } = n;
    if (!v || !a)
      return;
    if (i || l) {
      if ((i || l) && v.readyState < v.HAVE_FUTURE_DATA && !navigator.userAgent.includes("Firefox/")) {
        cn({
          logLevel: u,
          message: `Calling .load() on ${v.src} because readyState is ${v.readyState} and it is not Firefox. Element is premounted ${v.playbackRate}`,
          tag: "load",
          mountTime: s
        });
        const E = v.playbackRate;
        v.load(), v.playbackRate = E;
      }
      return;
    }
    const b = (E) => {
      let A = !1;
      g.forEach((N) => {
        N(E), A = !0;
      }), g = [], y((N) => (N && (A = !0), !1)), A && cn({
        logLevel: u,
        message: `Unmarking as buffering: ${v.src}. Reason: ${E}`,
        tag: "buffer",
        mountTime: s
      });
    }, S = (E) => {
      y(!0), cn({
        logLevel: u,
        message: `Marking as buffering: ${v.src}. Reason: ${E}`,
        tag: "buffer",
        mountTime: s
      });
      const { unblock: A } = p.delayPlayback(), N = () => {
        b('"canplay" was fired'), C();
      }, M = () => {
        b('"error" event was occurred'), C();
      };
      v.addEventListener("canplay", N, {
        once: !0
      }), g.push(() => {
        v.removeEventListener("canplay", N);
      }), v.addEventListener("error", M, {
        once: !0
      }), g.push(() => {
        v.removeEventListener("error", M);
      }), g.push((T) => {
        cn({
          logLevel: u,
          message: `Unblocking ${v.src} from buffer. Reason: ${T}`,
          tag: "buffer",
          mountTime: s
        }), A();
      });
    }, C = () => {
      if (v.readyState < v.HAVE_FUTURE_DATA) {
        if (S(`readyState is ${v.readyState}, which is less than HAVE_FUTURE_DATA`), !navigator.userAgent.includes("Firefox/")) {
          cn({
            logLevel: u,
            message: `Calling .load() on ${m} because readyState is ${v.readyState} and it is not Firefox. ${v.playbackRate}`,
            tag: "load",
            mountTime: s
          });
          const E = v.playbackRate;
          v.load(), v.playbackRate = E;
        }
      } else {
        const E = () => {
          S('"waiting" event was fired');
        };
        v.addEventListener("waiting", E), g.push(() => {
          v.removeEventListener("waiting", E);
        });
      }
    };
    return C(), () => {
      b("element was unmounted or prop changed");
    };
  }, [
    p,
    m,
    n,
    i,
    l,
    u,
    a,
    s
  ]), h;
}, P7 = ({
  mediaRef: n,
  mediaType: a,
  lastSeek: i,
  onVariableFpsVideoDetected: l
}) => {
  const u = d.useRef(null);
  return d.useEffect(() => {
    const { current: s } = n;
    if (s)
      u.current = {
        time: s.currentTime
      };
    else {
      u.current = null;
      return;
    }
    if (a !== "video") {
      u.current = null;
      return;
    }
    const m = s;
    if (!m.requestVideoFrameCallback)
      return;
    let p = () => {
    };
    const h = () => {
      if (!m)
        return;
      const y = m.requestVideoFrameCallback((g, v) => {
        if (u.current !== null) {
          const b = Math.abs(u.current.time - v.mediaTime), S = Math.abs(i.current === null ? 1 / 0 : v.mediaTime - i.current);
          b > 0.5 && S > 0.5 && v.mediaTime > u.current.time && l();
        }
        u.current = {
          time: v.mediaTime
        }, h();
      });
      p = () => {
        m.cancelVideoFrameCallback(y), p = () => {
        };
      };
    };
    return h(), () => {
      p();
    };
  }, [i, n, a, l]), u;
}, b2 = {}, V7 = (n, a) => {
  if (n === null || n.seekable.length === 0 || n.seekable.length > 1 || b2[n.src])
    return;
  const i = { start: n.seekable.start(0), end: n.seekable.end(0) };
  if (i.start === 0 && i.end === 0) {
    const l = [
      `The media ${n.src} cannot be seeked. This could be one of few reasons:`,
      "1) The media resource was replaced while the video is playing but it was not loaded yet.",
      "2) The media does not support seeking.",
      "3) The media was loaded with security headers prventing it from being included.",
      "Please see https://remotion.dev/docs/non-seekable-media for assistance."
    ].join(`
`);
    console.error(l), b2[n.src] = !0;
  }
}, w2 = 0.65, H7 = ({
  reason: n,
  isPremounting: a,
  isPostmounting: i
}) => n === "buffering" ? "player is buffering but media tag is not" : a ? "media is premounting" : i ? "media is postmounting" : "Player is not playing", ES = ({
  mediaRef: n,
  src: a,
  mediaType: i,
  playbackRate: l,
  preservePitch: u = !0,
  onlyWarnForMediaSeekingError: s,
  acceptableTimeshift: m,
  pauseWhenBuffering: p,
  isPremounting: h,
  isPostmounting: y,
  onAutoPlayError: g
}) => {
  const { playbackRate: v } = Mp(), b = Mn(), S = Yi(), C = xp(), E = Cp(), { fps: A } = An(), N = d.useContext(li), M = d.useRef(null), T = d.useRef(null), I = gr(), L = Ku(), O = d.useRef({}), k = d.useCallback(() => {
    a && (O.current[a] || (dt.verbose({ logLevel: I, tag: null }, `Detected ${a} as a variable FPS video. Disabling buffering while seeking.`), O.current[a] = !0));
  }, [I, a]), V = P7({
    mediaRef: n,
    mediaType: i,
    lastSeek: T,
    onVariableFpsVideoDetected: k
  }), q = F7(n), X = Ew({
    frame: b,
    playbackRate: l,
    startFrom: N,
    fps: A
  }), G = k7({
    element: n,
    shouldBuffer: p,
    isPremounting: h,
    isPostmounting: y,
    logLevel: I,
    mountTime: L,
    src: a ?? null
  }), { bufferUntilFirstFrame: J, isBuffering: Y } = L7({
    mediaRef: n,
    mediaType: i,
    onVariableFpsVideoDetected: k,
    pauseWhenBuffering: p,
    logLevel: I,
    mountTime: L
  }), W = d.useContext(at), re = l * v * ((W == null ? void 0 : W.playbackRate) ?? 1), $ = (() => {
    var z;
    return (z = n.current) != null && z.duration ? Math.min(n.current.duration, m ?? w2) : m ?? w2;
  })(), D = Ge();
  ei(() => {
    const z = Math.max(0, re);
    n.current && n.current.defaultPlaybackRate !== z && (n.current.defaultPlaybackRate = z), n.current && n.current.playbackRate !== z && (n.current.playbackRate = z), n.current && n.current.preservesPitch !== u && (n.current.preservesPitch = u);
  }, [n, re, u]), ei(() => {
    var ue;
    const z = i === "audio" ? "<Html5Audio>" : "<Html5Video>", { current: U } = n;
    if (!U)
      return;
    if (!a)
      throw new Error(`No 'src' attribute was passed to the ${z} element.`);
    const ee = G || Y();
    let oe = null;
    C ? E && !ee && (oe = "buffering") : oe = "not-playing", !U.paused && oe !== null && (cn({
      logLevel: I,
      tag: "pause",
      message: `Pausing ${U.src} because ${H7({
        reason: oe,
        isPremounting: h,
        isPostmounting: y
      })}`,
      mountTime: L
    }), U.pause());
    const fe = j7({
      duration: U.duration,
      currentTime: U.currentTime,
      paused: U.paused,
      ended: U.ended,
      desiredUnclampedTime: X,
      mediaTagTime: q.current.time,
      rvcTime: ((ue = V.current) == null ? void 0 : ue.time) ?? null,
      isVariableFpsVideo: !!O.current[a],
      acceptableTimeShift: $,
      lastSeekDueToShift: M.current,
      playing: C,
      playbackRate: re,
      mediaTagBufferingOrStalled: ee,
      playerBuffering: E,
      absoluteFrame: S,
      onlyWarnForMediaSeekingError: s,
      isPremounting: h,
      isPostmounting: y,
      pauseWhenBuffering: p,
      mediaType: i
    });
    if (fe.type !== "none") {
      if (fe.type === "seek-due-to-shift") {
        T.current = af({
          mediaRef: U,
          time: fe.shouldBeTime,
          logLevel: I,
          why: fe.why,
          mountTime: L
        }), M.current = T.current, fe.bufferUntilFirstFrame && J(fe.shouldBeTime), fe.playReason !== null && yf({
          mediaRef: n,
          mediaType: i,
          onAutoPlayError: g,
          logLevel: I,
          mountTime: L,
          reason: fe.playReason,
          isPlayer: D.isPlayer
        }), fe.warnAboutNonSeekable && V7(U);
        return;
      }
      if (fe.type === "seek-if-not-playing") {
        fe.why !== null && (T.current = af({
          mediaRef: U,
          time: fe.shouldBeTime,
          logLevel: I,
          why: fe.why,
          mountTime: L
        }));
        return;
      }
      fe.why !== null && (T.current = af({
        mediaRef: U,
        time: fe.shouldBeTime,
        logLevel: I,
        why: fe.why,
        mountTime: L
      })), yf({
        mediaRef: n,
        mediaType: i,
        onAutoPlayError: g,
        logLevel: I,
        mountTime: L,
        reason: fe.playReason,
        isPlayer: D.isPlayer
      }), fe.bufferUntilFirstFrame && J(fe.shouldBeTime);
    }
  }, [
    S,
    $,
    J,
    V,
    I,
    X,
    Y,
    G,
    n,
    i,
    s,
    re,
    E,
    C,
    a,
    g,
    h,
    y,
    p,
    L,
    q,
    D.isPlayer
  ]);
}, xS = ({
  mediaRef: n,
  id: a,
  mediaType: i,
  onAutoPlayError: l,
  isPremounting: u,
  isPostmounting: s
}) => {
  const { audioAndVideoTags: m, isPlaying: p } = Gi(), { subscribePlaying: h } = d.useContext(Rn), y = d.useRef(p);
  y.current = p;
  const g = gr(), v = Ku(), b = Ge();
  d.useEffect(() => {
    const S = {
      id: a,
      play: (E) => {
        if (y.current() && !(u || s))
          return yf({
            mediaRef: n,
            mediaType: i,
            onAutoPlayError: l,
            logLevel: g,
            mountTime: v,
            reason: E,
            isPlayer: b.isPlayer
          });
      }
    };
    m.current.push(S);
    const C = h((E) => {
      if (E.playing)
        return;
      const A = n.current;
      !A || A.paused || (cn({
        logLevel: g,
        tag: "pause",
        message: `Pausing ${A.src} because Player is not playing`,
        mountTime: v
      }), A.pause());
    });
    return () => {
      C(), m.current = m.current.filter((E) => E.id !== a);
    };
  }, [
    m,
    a,
    n,
    i,
    l,
    u,
    s,
    g,
    v,
    b.isPlayer,
    h
  ]);
}, nd = d.createContext({
  playerMuted: !1,
  mediaVolume: 1
}), Wp = d.createContext({
  setPlayerMuted: () => {
    throw new Error("default");
  },
  setMediaVolume: () => {
    throw new Error("default");
  }
}), CS = () => {
  const n = d.useContext(nd), a = d.useContext(Qi), i = d.useContext(os), { isPlaying: l } = d.useContext(Rn), u = d.useRef({ volume: n, audioContext: a, audioTags: i });
  return u.current = { volume: n, audioContext: a, audioTags: i }, d.useCallback((s) => {
    var h, y;
    const m = u.current.volume;
    if (!l() || !m.playerMuted && m.mediaVolume > 0) {
      s();
      return;
    }
    v0.flushSync(s);
    const p = u.current;
    p.volume.playerMuted || p.volume.mediaVolume === 0 || ((h = p.audioContext) == null || h.resume(), (y = p.audioTags) == null || y.playAllAudios());
  }, [l]);
}, Jp = () => {
  const { mediaVolume: n } = d.useContext(nd), { setMediaVolume: a } = d.useContext(Wp), i = CS(), l = d.useCallback((u) => i(() => a(u)), [a, i]);
  return d.useMemo(() => [n, l], [n, l]);
}, TS = () => {
  const { playerMuted: n } = d.useContext(nd), { setPlayerMuted: a } = d.useContext(Wp), i = CS(), l = d.useCallback((u) => i(() => a(u)), [a, i]);
  return d.useMemo(() => [n, l], [n, l]);
}, hl = ({
  frame: n,
  volume: a,
  mediaVolume: i = 1
}) => {
  if (typeof a == "number")
    return a * i;
  if (typeof a > "u")
    return Number(i);
  const l = a(n) * i;
  if (typeof l != "number")
    throw new TypeError(`You passed in a a function to the volume prop but it did not return a number but a value of type ${typeof l} for frame ${n}`);
  if (Number.isNaN(l))
    throw new TypeError(`You passed in a function to the volume prop but it returned NaN for frame ${n}.`);
  if (!Number.isFinite(l))
    throw new TypeError(`You passed in a function to the volume prop but it returned a non-finite number for frame ${n}.`);
  return Math.max(0, l);
}, pl = (n) => {
  if (n >= 100)
    throw new Error(`Volume was set to ${n}, but regular volume is 1, not 100. Did you forget to divide by 100? Set a volume of less than 100 to dismiss this error.`);
}, U7 = ({
  muted: n,
  playerMuted: a,
  volume: i,
  isInsideFreeze: l,
  audioEnabled: u
}) => {
  const s = n || l, m = s || a || i !== null && i <= 0;
  return {
    isMutedForTimeline: s,
    isMutedForPlayback: m,
    shouldUseAudio: u && !m
  };
}, vl = ({
  muted: n,
  volume: a,
  audioEnabled: i
}) => {
  const [l] = TS(), u = Np();
  return U7({
    muted: n,
    playerMuted: l,
    volume: a,
    isInsideFreeze: u,
    audioEnabled: i
  });
}, B7 = (n, a) => {
  const [i] = d.useState(n.shouldPreMountAudioTags);
  if (n.shouldPreMountAudioTags !== i)
    throw new Error("Cannot change the behavior for pre-mounting audio tags dynamically.");
  const l = gr(), {
    timelineId: u,
    userPreferredVolume: s,
    isMutedForPlayback: m,
    volume: p,
    muted: h,
    playbackRate: y,
    preservePitch: g,
    shouldPreMountAudioTags: v,
    src: b,
    onDuration: S,
    acceptableTimeShiftInSeconds: C,
    _remotionInternalNeedsDurationCalculation: E,
    _remotionInternalNativeLoopPassed: A,
    _remotionInternalStack: N,
    allowAmplificationDuringRender: M,
    name: T,
    pauseWhenBuffering: I,
    showInTimeline: L,
    loopVolumeCurveBehavior: O,
    crossOrigin: k,
    delayRenderRetries: V,
    delayRenderTimeoutInMilliseconds: q,
    toneFrequency: X,
    useWebAudioApi: G,
    onError: J,
    onNativeError: Y,
    audioStreamIndex: W,
    ...re
  } = n;
  if (!b)
    throw new TypeError("No 'src' was passed to <Html5Audio>.");
  const $ = Xi(b), D = d.useContext(at);
  pl(s);
  const z = Yp({
    crossOrigin: k,
    requestsVideoFrame: !1,
    isClientSideRendering: !1
  }), U = d.useMemo(() => ({
    muted: m,
    src: $,
    loop: A,
    crossOrigin: z,
    ...re
  }), [
    A,
    m,
    re,
    $,
    z
  ]), {
    el: ee,
    getSource: oe,
    cleanupOnMediaTagUnmount: fe
  } = S7({
    aud: U,
    premounting: !!(D != null && D.premounting)
  });
  return ES({
    mediaRef: ee,
    src: b,
    mediaType: "audio",
    playbackRate: y ?? 1,
    preservePitch: g,
    onlyWarnForMediaSeekingError: !1,
    acceptableTimeshift: C ?? null,
    isPremounting: !!(D != null && D.premounting),
    isPostmounting: !!(D != null && D.postmounting),
    pauseWhenBuffering: I,
    onAutoPlayError: null
  }), xS({
    id: u,
    isPostmounting: !!(D != null && D.postmounting),
    isPremounting: !!(D != null && D.premounting),
    mediaRef: ee,
    mediaType: "audio",
    onAutoPlayError: null
  }), gS({
    logLevel: l,
    mediaRef: ee,
    getSource: oe,
    volume: s,
    shouldUseWebAudioApi: G ?? !1
  }), (pe.useInsertionEffect ?? pe.useLayoutEffect)(() => bS.bind(null, fe), [fe]), d.useImperativeHandle(a, () => ee.current, [ee]), yS(ee, S, b, !0), i ? null : /* @__PURE__ */ x.jsx("audio", {
    ref: ee,
    preload: "metadata",
    crossOrigin: z,
    ...U
  });
}, q7 = d.forwardRef(B7), $7 = (n, a) => {
  const {
    volume: i,
    muted: l,
    playbackRate: u,
    src: s,
    name: m,
    _remotionInternalStack: p,
    showInTimeline: h,
    loopVolumeCurveBehavior: y
  } = n, [g] = d.useState(() => String(Math.random())), v = d.useContext(at), { isStudio: b } = Ge(), [S] = Jp(), C = ml(y ?? "repeat"), E = hl({
    frame: C,
    volume: i,
    mediaVolume: S
  }), { isMutedForTimeline: A, isMutedForPlayback: N } = vl({
    muted: l ?? !1,
    volume: E,
    audioEnabled: !0
  }), M = d.useCallback(() => p ?? null, [p]), { registration: T } = Zp({
    src: s,
    mediaType: "audio",
    playbackRate: u ?? 1,
    displayName: m ?? null,
    id: g,
    getStack: M,
    showInTimeline: h,
    premountDisplay: (v == null ? void 0 : v.premountDisplay) ?? null,
    postmountDisplay: (v == null ? void 0 : v.postmountDisplay) ?? null,
    loopDisplay: void 0,
    documentationLink: "https://www.remotion.dev/docs/html5-audio",
    muted: A
  }), I = d.useMemo(() => b || T !== null ? {
    type: "sequence",
    id: g,
    value: T,
    outlineChildrenRef: null
  } : null, [b, T, g]);
  return /* @__PURE__ */ x.jsx(Df, {
    value: null,
    _remotionCommitMetadata: I,
    children: /* @__PURE__ */ x.jsx($i, {
      children: /* @__PURE__ */ x.jsx(q7, {
        ...n,
        ref: a,
        timelineId: g,
        userPreferredVolume: E,
        isMutedForPlayback: N
      })
    })
  });
}, RS = d.forwardRef($7), G7 = (n, a) => {
  const i = d.useRef(null), {
    registerRenderAsset: l,
    unregisterRenderAsset: u,
    volume: s,
    playbackRate: m,
    allowAmplificationDuringRender: p,
    onDuration: h,
    toneFrequency: y,
    _remotionInternalNeedsDurationCalculation: g,
    _remotionInternalNativeLoopPassed: v,
    acceptableTimeShiftInSeconds: b,
    name: S,
    onNativeError: C,
    delayRenderRetries: E,
    delayRenderTimeoutInMilliseconds: A,
    loopVolumeCurveBehavior: N,
    pauseWhenBuffering: M,
    audioStreamIndex: T,
    preservePitch: I,
    ...L
  } = n, O = Yi(), k = ml(N ?? "repeat"), V = Mn(), q = d.useContext(at), X = (q == null ? void 0 : q.playbackRate) ?? 1, G = d.useContext(li), { delayRender: J, continueRender: Y } = nr(), W = d.useMemo(() => `audio-${_f(n.src ?? "")}-${q == null ? void 0 : q.relativeFrom}-${q == null ? void 0 : q.cumulatedFrom}-${q == null ? void 0 : q.durationInFrames}`, [
    n.src,
    q == null ? void 0 : q.relativeFrom,
    q == null ? void 0 : q.cumulatedFrom,
    q == null ? void 0 : q.durationInFrames
  ]), re = hl({
    volume: s,
    frame: k,
    mediaVolume: 1
  });
  pl(re);
  const $ = Yf(), { shouldUseAudio: D } = vl({
    muted: n.muted ?? !1,
    volume: re,
    audioEnabled: $
  });
  d.useImperativeHandle(a, () => i.current, []), d.useEffect(() => {
    if (!n.src)
      throw new Error("No src passed");
    if (D)
      return l({
        type: "audio",
        src: Fr(n.src),
        id: W,
        frame: O,
        volume: re,
        mediaFrame: G + (V - G) / X,
        playbackRate: (n.playbackRate ?? 1) * X,
        toneFrequency: y ?? 1,
        audioStartFrame: G,
        audioStreamIndex: T ?? 0,
        preservePitch: I ?? !0
      }), () => u(W);
  }, [
    D,
    n.src,
    l,
    O,
    W,
    u,
    re,
    k,
    V,
    m,
    n.playbackRate,
    y,
    G,
    X,
    T,
    I
  ]);
  const { src: z } = n, U = a || g;
  return d.useLayoutEffect(() => {
    var ue, _;
    if (((_ = (ue = window.process) == null ? void 0 : ue.env) == null ? void 0 : _.NODE_ENV) === "test" || !U)
      return;
    const ee = J("Loading <Html5Audio> duration with src=" + z, {
      retries: E ?? void 0,
      timeoutInMilliseconds: A ?? void 0
    }), { current: oe } = i, fe = () => {
      oe != null && oe.duration && h(oe.src, oe.duration), Y(ee);
    };
    return oe != null && oe.duration ? (h(oe.src, oe.duration), Y(ee)) : oe == null || oe.addEventListener("loadedmetadata", fe, { once: !0 }), () => {
      oe == null || oe.removeEventListener("loadedmetadata", fe), Y(ee);
    };
  }, [
    z,
    h,
    U,
    E,
    A,
    Y,
    J
  ]), U ? /* @__PURE__ */ x.jsx("audio", {
    ref: i,
    ...L,
    onError: C
  }) : null;
}, Y7 = pe.memo(d.forwardRef(G7)), K7 = d.forwardRef((n, a) => {
  const { registerRenderAsset: i, unregisterRenderAsset: l } = d.useContext(Ki);
  return /* @__PURE__ */ x.jsx(Y7, {
    ...n,
    ref: a,
    registerRenderAsset: i,
    unregisterRenderAsset: l
  });
}), X7 = (n, a) => {
  const i = d.useContext(os), l = n, {
    startFrom: u,
    endAt: s,
    trimBefore: m,
    trimAfter: p,
    durationInFrames: h,
    name: y,
    _remotionInternalStack: g,
    pauseWhenBuffering: v,
    showInTimeline: b,
    onError: S,
    freeze: C,
    ...E
  } = l, { loop: A, freeze: N, ...M } = l, { fps: T } = An(), I = Ge(), L = Hu(v);
  if (I.isClientSideRendering)
    throw new Error("<Html5Audio> is not supported in @remotion/web-renderer. Use <Audio> from @remotion/media instead. See https://remotion.dev/docs/client-side-rendering/limitations");
  if (typeof C < "u")
    throw new TypeError('The "freeze" prop is not supported on <Html5Audio />. Use <Sequence freeze={...}> to freeze media playback.');
  const { durations: O, setDurations: k } = d.useContext(Gp);
  if (typeof n.src != "string")
    throw new TypeError(`The \`<Html5Audio>\` tag requires a string for \`src\`, but got ${JSON.stringify(n.src)} instead.`);
  const V = Xi(n.src), q = d.useCallback(($) => {
    console.log($.currentTarget.error);
    const D = `Could not play audio with src ${V}: ${$.currentTarget.error}. See https://remotion.dev/docs/media-playback-error for help.`;
    if (A) {
      if (S) {
        S(new Error(D));
        return;
      }
      XC(new Error(D));
    } else
      S == null || S(new Error(D)), console.warn(D);
  }, [A, S, V]), X = d.useMemo(() => dS.bind(null, k), [k]), G = O[Fr(V)] ?? O[Fr(n.src)];
  Wf({ startFrom: u, endAt: s, trimBefore: m, trimAfter: p }), h !== void 0 && ti(h, {
    component: "of the <Html5Audio /> component",
    allowFloats: !0
  });
  const { trimBeforeValue: J, trimAfterValue: Y } = Jf({
    startFrom: u,
    endAt: s,
    trimBefore: m,
    trimAfter: p
  }), W = $p({
    durationInFrames: h,
    trimAfter: Y,
    trimBefore: J
  }), re = W ?? (G === void 0 ? void 0 : G * T);
  return A && re !== void 0 ? Number.isFinite(re) ? /* @__PURE__ */ x.jsx(Xf, {
    layout: "none",
    durationInFrames: Kf({
      trimAfter: W,
      mediaDurationInFrames: re,
      playbackRate: n.playbackRate ?? 1,
      trimBefore: J
    }),
    children: /* @__PURE__ */ x.jsx(of, {
      ...M,
      ref: a,
      _remotionInternalNativeLoopPassed: !0
    })
  }) : /* @__PURE__ */ x.jsx(of, {
    ...M,
    ref: a,
    _remotionInternalNativeLoopPassed: !0
  }) : typeof J < "u" || typeof W < "u" ? /* @__PURE__ */ x.jsx(li.Provider, {
    value: J ?? 0,
    children: /* @__PURE__ */ x.jsx(Nn, {
      layout: "none",
      from: 0 - (J ?? 0),
      showInTimeline: !1,
      durationInFrames: W === void 0 ? void 0 : (J ?? 0) + (W - (J ?? 0)) / (n.playbackRate ?? 1),
      name: y,
      children: /* @__PURE__ */ x.jsx(of, {
        _remotionInternalNeedsDurationCalculation: !!A,
        pauseWhenBuffering: L,
        ...E,
        ref: a
      })
    })
  }) : (Zf({
    playbackRate: n.playbackRate,
    preservePitch: n.preservePitch,
    volume: n.volume
  }, "Html5Audio"), I.isRendering ? /* @__PURE__ */ x.jsx(K7, {
    onDuration: X,
    ...n,
    ref: a,
    onNativeError: q,
    _remotionInternalNeedsDurationCalculation: !!A
  }) : /* @__PURE__ */ x.jsx(RS, {
    _remotionInternalNativeLoopPassed: n._remotionInternalNativeLoopPassed ?? !1,
    _remotionInternalStack: g ?? null,
    shouldPreMountAudioTags: i !== null && i.numberOfAudioTags > 0,
    ...n,
    ref: a,
    onNativeError: q,
    onDuration: X,
    pauseWhenBuffering: L,
    _remotionInternalNeedsDurationCalculation: !!A,
    showInTimeline: b ?? !0
  }));
}, of = d.forwardRef(X7);
Kt(of);
var Sf = (n) => {
  const a = d.useRef(null);
  d.useEffect(() => {
    const i = n && "current" in n ? n.current : n;
    if (i)
      return a.current = i, () => {
        a.current = null, queueMicrotask(() => {
          !i.isConnected && a.current !== i && (i.width = 0, i.height = 0);
        });
      };
  }, [n]);
}, Q7 = (n) => {
  if (n === void 0)
    return 1;
  if (typeof n != "number" || !Number.isFinite(n) || n <= 0)
    throw new Error(`<Solid>: \`pixelDensity\` must be a positive finite number. Received: ${String(n)}.`);
  return n;
}, Z7 = {
  ...ma,
  color: {
    type: "color",
    default: "transparent",
    description: "Color"
  },
  width: {
    type: "number",
    min: 1,
    step: 1,
    default: 1920,
    description: "Width",
    hiddenFromList: !1
  },
  height: {
    type: "number",
    min: 1,
    step: 1,
    default: 1080,
    description: "Height",
    hiddenFromList: !1
  },
  pixelDensity: {
    type: "number",
    min: 1,
    max: 3,
    step: 0.1,
    default: 1,
    description: "Pixel density",
    hiddenFromList: !1
  },
  ...tr,
  ...fa,
  ...sa,
  ...ca,
  ...da
}, W7 = ({
  color: n,
  width: a,
  height: i,
  effects: l = [],
  effectsOutputSize: u = null,
  className: s,
  style: m,
  pixelDensity: p,
  overrideId: h,
  runtimeValues: y,
  videoConfigValues: g,
  reference: v,
  canvasProps: b
}) => {
  const { delayRender: S, continueRender: C, cancelRender: E } = nr(), A = sl(), N = Q7(p), M = Math.ceil(a * N), T = Math.ceil(i * N), [I, L] = d.useState(null), O = ns({
    effects: l,
    overrideId: h ?? null,
    runtimeValues: y,
    videoConfigValues: g
  }), k = d.useMemo(() => {
    if (typeof document > "u")
      return null;
    const G = document.createElement("canvas");
    return G.width = 1, G.height = 1, G;
  }, []), V = is(u);
  Sf(I);
  const q = d.useCallback((G) => {
    L(G), typeof v == "function" ? v(G) : v && (v.current = G);
  }, [v]);
  d.useEffect(() => {
    if (!I || !k)
      return;
    const G = S("Solid effect chain");
    if (!V)
      return C(G), () => {
        C(G);
      };
    let J = !1;
    try {
      const Y = k.getContext("2d", { colorSpace: "srgb" });
      if (!Y)
        throw new Error("Failed to acquire 2D context for <Solid> source");
      Y.clearRect(0, 0, 1, 1), n !== void 0 && (Y.fillStyle = n, Y.fillRect(0, 0, 1, 1)), as({
        state: V.get(M, T),
        source: k,
        effects: O,
        output: I,
        width: M,
        height: T
      }).then((W) => {
        W && !J && C(G);
      }).catch((W) => {
        J || A(W);
      });
    } catch (Y) {
      C(G), E(Y);
    }
    return () => {
      J = !0, C(G);
    };
  }, [
    n,
    I,
    k,
    V,
    M,
    T,
    S,
    C,
    E,
    A,
    O
  ]);
  const X = d.useMemo(() => ({
    width: a,
    height: i,
    ...m ?? {}
  }), [i, m, a]);
  return /* @__PURE__ */ x.jsx("canvas", {
    ...b,
    ref: q,
    width: M,
    height: T,
    className: s,
    style: X
  });
}, J7 = d.forwardRef(({
  effects: n = [],
  effectsOutputSize: a = null,
  controls: i,
  color: l,
  height: u,
  width: s,
  className: m,
  durationInFrames: p,
  style: h,
  name: y,
  from: g,
  premountFor: v,
  postmountFor: b,
  styleWhilePremounted: S,
  styleWhilePostmounted: C,
  trimBefore: E,
  playbackRate: A,
  loop: N,
  freeze: M,
  hidden: T,
  showInTimeline: I,
  pixelDensity: L,
  cropLeft: O,
  cropRight: k,
  cropTop: V,
  cropBottom: q,
  ...X
}, G) => {
  const J = ts(n), Y = d.useRef(null), W = oi();
  d.useImperativeHandle(G, () => W ? Y.current : null, [W]);
  const {
    effectivePremountFor: re,
    effectivePostmountFor: $,
    freezeFrame: D,
    isPremountingOrPostmounting: z,
    premountingActive: U,
    postmountingActive: ee,
    premountingStyle: oe
  } = Vr({
    from: g ?? 0,
    durationInFrames: yr({
      durationInFrames: p,
      playbackRate: A,
      loop: N
    }),
    premountFor: v ?? null,
    postmountFor: b ?? null,
    style: h ?? null,
    styleWhilePremounted: S ?? null,
    styleWhilePostmounted: C ?? null,
    hideWhilePremounted: "opacity"
  }), fe = ii({
    cropLeft: O,
    cropRight: k,
    cropTop: V,
    cropBottom: q,
    style: oe,
    componentName: "<Solid />"
  });
  return W ? /* @__PURE__ */ x.jsx(Pr, {
    frame: D,
    active: z,
    _remotionInternalIsPremounting: U,
    children: /* @__PURE__ */ x.jsx(Nn, {
      layout: "none",
      from: g,
      trimBefore: E,
      playbackRate: A,
      loop: N,
      freeze: M,
      hidden: T,
      showInTimeline: I,
      controls: i,
      _remotionInternalEffects: J,
      durationInFrames: p,
      name: y ?? "<Solid>",
      _remotionInternalDocumentationLink: "https://www.remotion.dev/docs/solid",
      ...X,
      _remotionInternalPremountDisplay: re || null,
      _remotionInternalPostmountDisplay: $ || null,
      _remotionInternalIsPremounting: U,
      _remotionInternalIsPostmounting: ee,
      children: /* @__PURE__ */ x.jsx($i, {
        children: /* @__PURE__ */ x.jsx(W7, {
          canvasProps: G3(X),
          reference: Y,
          videoConfigValues: (i == null ? void 0 : i.videoConfigValues) ?? null,
          overrideId: (i == null ? void 0 : i.overrideId) ?? null,
          runtimeValues: (i == null ? void 0 : i.runtimeValues) ?? null,
          color: l,
          height: u,
          width: s,
          className: m,
          style: fe ?? void 0,
          effects: n,
          effectsOutputSize: a,
          pixelDensity: L
        })
      })
    })
  }) : null;
}), MS = er({
  Component: J7,
  componentName: "<Solid>",
  componentIdentity: "dev.remotion.remotion.Solid",
  schema: Z7,
  supportsEffects: !0
});
MS.displayName = "Solid";
Kt(MS);
var AS = () => {
  if (typeof navigator > "u")
    return !1;
  const n = navigator.userAgent.match(/(?:Chrome|Chromium)\/(\d+)\.(\d+)\.(\d+)\.(\d+)/);
  if (!n)
    return !1;
  const a = [158, 0, 8127, 2], i = n.slice(1).map(Number);
  for (let l = 0; l < a.length; l++)
    if (i[l] !== a[l])
      return i[l] > a[l];
  return !0;
}, Fu = /* @__PURE__ */ new WeakMap(), ki = d.createContext(null), NS = ({ children: n, style: a, label: i, title: l = "HTML-in-canvas is not available" }) => {
  const u = Bw({ dontThrowIfOutsideOfRemotion: !0 }), s = u > 0 ? u : 1;
  return /* @__PURE__ */ x.jsxs("div", {
    style: { position: "relative", ...a },
    children: [
      n,
      /* @__PURE__ */ x.jsxs("div", {
        className: "css-reset",
        style: {
          position: "absolute",
          top: 8 / s,
          right: 8 / s,
          zIndex: 1e3,
          transform: `scale(${1 / s})`,
          transformOrigin: "top right",
          maxWidth: `calc(${s * 100}% - 16px)`,
          padding: "8px 10px",
          borderRadius: 6,
          border: "1px solid #7f3540",
          backgroundColor: "#2b171c",
          boxShadow: "0 2px 8px #0003",
          pointerEvents: "none",
          textAlign: "left"
        },
        children: [
          /* @__PURE__ */ x.jsx("div", {
            style: {
              fontFamily: "Arial, Helvetica, sans-serif",
              fontSize: 12,
              fontWeight: 600,
              lineHeight: 1.5,
              color: "#ffabb5"
            },
            children: l
          }),
          /* @__PURE__ */ x.jsx("div", {
            style: {
              fontFamily: "Arial, Helvetica, sans-serif",
              fontSize: 11,
              fontWeight: 400,
              lineHeight: 1.5,
              color: "#e8bdc3"
            },
            children: i
          })
        ]
      })
    ]
  });
}, S2 = /* @__PURE__ */ new WeakMap(), e9 = (n) => {
  const a = S2.get(n);
  if (a)
    return a;
  const i = n.transferControlToOffscreen();
  return S2.set(n, i), i;
}, Pc = null, rd = () => {
  if (Pc !== null)
    return Pc;
  if (typeof document > "u")
    return !1;
  const n = document.createElement("canvas"), a = n.getContext("2d");
  return Pc = typeof (a == null ? void 0 : a.drawElementImage) == "function" && typeof n.requestPaint == "function" && typeof n.captureElementImage == "function" && "transferControlToOffscreen" in HTMLCanvasElement.prototype, Pc;
}, ev = 157, ad = () => {
  var a;
  if (!rd() || typeof navigator > "u")
    return !1;
  const n = (a = navigator.userAgent.match(/(?:Chrome|Chromium)\/(\d+)/)) == null ? void 0 : a[1];
  return n !== void 0 && Number(n) >= ev;
}, t9 = "HTML in Canvas requires Chrome 149 or newer with Canvas Draw Element enabled at chrome://flags/#canvas-draw-element.", OS = () => {
  var l;
  if (typeof document > "u")
    return `HTML in Canvas is unavailable because there is no browser document. ${t9}`;
  const n = typeof navigator > "u" ? "" : navigator.userAgent, a = (l = n.match(/(?:Chrome|Chromium)\/(\d+)/)) == null ? void 0 : l[1];
  let i = "this browser";
  return n.includes("Edg/") ? i = "Microsoft Edge" : n.includes("Chromium/") ? i = "Chromium" : a ? i = "Chrome" : n.includes("Firefox/") ? i = "Firefox" : n.includes("Safari/") && (i = "Safari"), a && Number(a) >= 149 ? `HTML in Canvas is unavailable. Enable Canvas Draw Element at ${i === "Microsoft Edge" ? "edge://flags/#canvas-draw-element" : "chrome://flags/#canvas-draw-element"} and fully restart ${i}.` : a ? `HTML in Canvas is not supported in ${i} ${a}. Use a Chromium-based browser running version 149 or newer.` : `HTML in Canvas is not supported in ${i}. Use Chrome 149 or newer.`;
};
function n9(n, a) {
  if (typeof n != "number" || typeof a != "number")
    throw new Error(`HtmlInCanvas: \`width\` and \`height\` must be numbers. Received width=${String(n)}, height=${String(a)}.`);
  if (!Number.isInteger(n) || n <= 0)
    throw new Error(`HtmlInCanvas: \`width\` must be a positive integer. Received: ${String(n)}.`);
  if (!Number.isInteger(a) || a <= 0)
    throw new Error(`HtmlInCanvas: \`height\` must be a positive integer. Received: ${String(a)}.`);
}
function _S(n) {
  if (n === void 0)
    return 1;
  if (typeof n != "number" || !Number.isFinite(n) || n <= 0)
    throw new Error(`HtmlInCanvas: \`pixelDensity\` must be a positive finite number. Received: ${String(n)}.`);
  return n;
}
var Vc = (n) => n instanceof DOMException && n.name === "InvalidStateError", E2 = "HtmlInCanvas: Expected the element to be inside the viewport during rendering, but Chrome had no cached paint record for it.", gu = ({
  target: n,
  width: a,
  height: i
}) => {
  n.width !== a && (n.width = a), n.height !== i && (n.height = i);
}, x2 = ({
  canvas: n,
  elementImage: a
}) => {
  const i = n.getContext("2d");
  if (!i)
    throw new Error("Failed to acquire 2D context for <HtmlInCanvas> canvas");
  i.reset(), i.drawElementImage(a, 0, 0);
}, DS = () => {
  const n = d.useContext(ki);
  return rd() ? n && !ad() ? `Nested <HtmlInCanvas> components require Chrome ${ev} or newer with HTML-in-canvas enabled.` : null : OS();
}, tv = d.forwardRef(({
  width: n,
  height: a,
  growBounds: i,
  effects: l,
  effectsOutputSize: u,
  children: s,
  canvasSiblings: m,
  onPaint: p,
  onInit: h,
  pixelDensity: y,
  controls: g,
  style: v,
  renderFrame: b
}, S) => {
  const C = d.useContext(ki), E = d.useContext(ua), A = d.useMemo(AS, []);
  if (C && !ad())
    throw new Error(`Nested <HtmlInCanvas> components require Chrome ${ev} or newer with HTML-in-canvas enabled.`);
  const N = _S(y), M = Math.ceil(n * N), T = Math.ceil(a * N), I = `${M}x${T}@${N}`, L = d.useRef(I), { delayRender: O, continueRender: k, cancelRender: V } = nr(), q = sl(), { isClientSideRendering: X, isRendering: G } = Ge(), J = !G || X, W = C ? "copied" : p === void 0 && h === void 0 ? "direct" : G ? "copied" : "transferred";
  rd() || V(new Error(OS()));
  const re = d.useRef(null), $ = d.useRef(null), D = d.useRef(null), z = d.useRef(null), U = d.useMemo(() => {
    const ge = {
      pendingChildren: 0,
      generation: 0,
      release: null,
      blockPaint: () => {
        if (ge.pendingChildren++, ge.generation++, ge.release === null) {
          const Le = O("waiting for nested HtmlInCanvas paint"), Ae = C == null ? void 0 : C.blockPaint();
          ge.release = () => {
            k(Le), Ae == null || Ae();
          };
        }
        let Oe = !1;
        return () => {
          var Le, Ae;
          Oe || (Oe = !0, ge.pendingChildren--, ge.pendingChildren === 0 && ((Ae = (Le = re.current) == null ? void 0 : Le.requestPaint) == null || Ae.call(Le)));
        };
      }
    };
    return ge;
  }, [k, O, C]), ee = d.useCallback((ge) => {
    W === "copied" ? $.current = ge : re.current = ge, typeof S == "function" ? S(ge) : S && (S.current = ge);
  }, [S, W]), oe = u == null ? void 0 : u.width, fe = u == null ? void 0 : u.height, ue = d.useMemo(() => {
    if (i === 0 && (oe ?? M) * a === (fe ?? T) * n)
      return null;
    const ge = oe === void 0 ? M : Math.ceil(oe * n / (n - 2 * i)), Oe = fe === void 0 ? T : Math.ceil(fe * a / (a - 2 * i)), Le = i * ge / n, Ae = i * Oe / a;
    return {
      width: ge,
      height: Oe,
      contentRect: {
        x: Le,
        y: Ae,
        width: ge - 2 * Le,
        height: Oe - 2 * Ae
      }
    };
  }, [
    M,
    T,
    n,
    a,
    i,
    oe,
    fe
  ]), _ = is(u, ue);
  d.useLayoutEffect(() => {
    const ge = W === "copied" ? $.current : re.current;
    if (!(!ge || ue === null))
      return Fu.set(ge, ue), () => {
        Fu.delete(ge);
      };
  }, [ue, W]);
  const j = ns({
    effects: l,
    overrideId: (g == null ? void 0 : g.overrideId) ?? null,
    runtimeValues: (g == null ? void 0 : g.runtimeValues) ?? null,
    videoConfigValues: (g == null ? void 0 : g.videoConfigValues) ?? null
  }), H = d.useRef(j);
  H.current = j;
  const P = d.useRef(p);
  P.current = p;
  const ne = d.useRef(h);
  ne.current = h;
  const de = d.useRef(null), se = d.useRef(null), ae = d.useRef(!1), ce = d.useRef(/* @__PURE__ */ new Set()), ve = d.useRef({ reportRenderError: q, retired: !1 }), we = d.useRef(null), xe = d.useRef(null), je = d.useRef(null), Ce = d.useRef(0), Re = d.useRef(/* @__PURE__ */ new WeakMap());
  d.useLayoutEffect(() => {
    const ge = { reportRenderError: q, retired: !1 };
    ve.current = ge;
    const Oe = ce.current, Le = Re.current;
    return () => {
      var Me;
      ge.retired = !0, we.current === ge && (we.current = null, de.current = null);
      for (const Ht of Oe)
        Ht();
      const Ae = D.current;
      Ae && ((Me = Le.get(Ae)) == null ? void 0 : Me.owner) === ge && Le.delete(Ae);
    };
  }, [q]);
  const Pe = d.useCallback(async () => {
    var pt, Ze, ln;
    const ge = ve.current;
    if (ge.retired || ge.reportRenderError !== q)
      return;
    const Oe = () => ve.current === ge && !ge.retired;
    if (G && U.pendingChildren > 0)
      return;
    const Le = U.generation, Ae = z.current;
    if (!Ae)
      throw new Error("Canvas or scene element not found");
    const Me = D.current;
    if (!Me)
      throw new Error("HtmlInCanvas: paint target is not ready because the canvas is remounting");
    const Ht = Re.current.get(Me), ht = G || ne.current !== void 0;
    if (ht && Ht) {
      Ht.repaint = !0;
      return;
    }
    const Ct = { repaint: !1, owner: ge };
    ht && Re.current.set(Me, Ct), gu({
      target: Me,
      width: M,
      height: T
    });
    const Mt = G ? C == null ? void 0 : C.blockPaint() : null;
    let Bt = !1, it = null;
    const ot = () => {
      it !== null && (k(it), it = null), Mt == null || Mt(), ce.current.delete(ot);
    };
    try {
      const At = re.current;
      if (!At)
        throw new Error("Canvas not found");
      const wt = $.current;
      if (it = O("onPaint"), ce.current.add(ot), de.current !== I) {
        (pt = se.current) == null || pt.call(se), se.current = null, de.current = null;
        const vt = ne.current;
        if (!vt)
          de.current = I;
        else {
          let gt;
          try {
            gt = At.captureElementImage(Ae);
          } catch (st) {
            if (Vc(st) && J) {
              Bt = !0, ot();
              return;
            }
            throw Vc(st) ? new Error(E2) : st;
          }
          de.current = I;
          try {
            if (Me instanceof HTMLCanvasElement)
              throw new Error("HtmlInCanvas: onInit requires an OffscreenCanvas paint target");
            we.current = ge;
            const st = await vt({
              canvas: Me,
              element: Ae,
              elementImage: gt,
              pixelDensity: N
            });
            if (typeof st != "function")
              throw new Error("HtmlInCanvas: when `onInit` is provided, it must return a cleanup function, or a Promise that resolves to one.");
            if (!Oe() || ae.current || D.current !== Me || L.current !== I) {
              st(), we.current === ge && D.current === Me && (we.current = null, de.current = null), Ct.repaint = !0, ot();
              return;
            }
            we.current = null, se.current = st;
          } finally {
            gt.close();
          }
        }
      }
      let bn;
      try {
        bn = At.captureElementImage(Ae);
      } catch (vt) {
        if (Vc(vt) && J) {
          Bt = !0, ot();
          return;
        }
        throw Vc(vt) ? new Error(E2) : vt;
      }
      let ar = null;
      try {
        const vt = P.current;
        if (vt) {
          if (Me instanceof HTMLCanvasElement)
            throw new Error("HtmlInCanvas: onPaint requires an OffscreenCanvas paint target");
          const st = vt({
            canvas: Me,
            element: Ae,
            elementImage: bn,
            pixelDensity: N
          });
          if (st && await st, !Oe() || L.current !== I) {
            Ct.repaint = !0, ot();
            return;
          }
        } else if (Me instanceof HTMLCanvasElement && H.current.some((st) => !st.params.disabled)) {
          xe.current ?? (xe.current = {
            source: document.createElement("canvas"),
            previousOutput: document.createElement("canvas")
          });
          const { source: st, previousOutput: Dt } = xe.current;
          gu({
            target: st,
            width: M,
            height: T
          }), gu({
            target: Dt,
            width: M,
            height: T
          });
          const St = st.getContext("2d"), fn = Dt.getContext("2d"), It = Me.getContext("2d");
          if (!St || !fn || !It)
            throw new Error("Failed to acquire 2D context for <HtmlInCanvas> canvas");
          fn.reset(), fn.drawImage(Me, 0, 0), x2({
            canvas: Me,
            element: Ae,
            elementImage: bn,
            pixelDensity: N
          }), St.reset(), St.drawImage(Me, 0, 0), It.reset(), It.drawImage(Dt, 0, 0), ar = st;
        } else
          x2({
            canvas: Me,
            element: Ae,
            elementImage: bn,
            pixelDensity: N
          });
        const gt = _.get(M, T);
        gt && await as({
          state: gt,
          source: ar ?? Me,
          effects: H.current,
          output: Me,
          width: M,
          height: T
        });
      } finally {
        bn.close();
      }
      if (!Oe()) {
        ot();
        return;
      }
      if (W === "copied" && D.current === Me && wt) {
        const vt = wt.getContext("2d");
        if (!vt)
          throw new Error("HtmlInCanvas: could not get layout canvas context");
        vt.reset(), vt.drawImage(Me, 0, 0);
      }
      Bt = !0, ot();
    } catch (At) {
      !Oe() || ae.current || D.current !== Me ? ot() : q(At);
    } finally {
      if (Bt && Oe() && U.pendingChildren === 0 && U.generation === Le) {
        const { release: At } = U;
        U.release = null, At == null || At();
      }
      Mt == null || Mt(), Re.current.get(Me) === Ct && Re.current.delete(Me), Oe() && Ct.repaint && D.current === Me && ((ln = (Ze = re.current) == null ? void 0 : Ze.requestPaint) == null || ln.call(Ze));
    }
  }, [
    T,
    M,
    I,
    _,
    k,
    q,
    O,
    N,
    J,
    W,
    G,
    U,
    C
  ]);
  d.useLayoutEffect(() => () => {
    var ge;
    (ge = U.release) == null || ge.call(U), U.release = null;
  }, [U]), d.useLayoutEffect(() => {
    var Ae;
    const ge = re.current;
    if (!ge)
      throw new Error("Canvas not found");
    ge.setAttribute("content", "drawable"), ge.layoutSubtree = !0, (Ae = z.current) == null || Ae.setAttribute("drawable", "");
    const Oe = W === "direct" ? ge : e9(ge);
    D.current = Oe, Ce.current = 0, de.current = null, ae.current = !1;
    const Le = ce.current;
    return () => {
      var Me;
      D.current = null, de.current = null, ae.current = !0;
      for (const Ht of Le)
        Ht();
      (Me = se.current) == null || Me.call(se), se.current = null;
    };
  }, [W]), d.useLayoutEffect(() => {
    L.current = I;
    const ge = D.current;
    let Oe = null;
    if (W === "direct" && (ge.width !== M || ge.height !== T)) {
      je.current ?? (je.current = document.createElement("canvas")), Oe = je.current, gu({
        target: Oe,
        width: ge.width,
        height: ge.height
      });
      const Ae = Oe.getContext("2d");
      if (!Ae)
        throw new Error("Failed to acquire 2D context for canvas resize");
      Ae.reset(), Ae.drawImage(ge, 0, 0);
    }
    gu({
      target: ge,
      width: M,
      height: T
    });
    const Le = i * N;
    if (Oe) {
      const Ae = ge.getContext("2d");
      if (!Ae)
        throw new Error("Failed to acquire 2D context for canvas resize");
      const Me = Ce.current, Ht = (M - 2 * Le) / (Oe.width - 2 * Me), ht = (T - 2 * Le) / (Oe.height - 2 * Me);
      Ae.drawImage(Oe, Le - Me * Ht, Le - Me * ht, Oe.width * Ht, Oe.height * ht);
    }
    Ce.current = Le;
  }, [
    M,
    T,
    I,
    W,
    i,
    N
  ]), d.useLayoutEffect(() => {
    const ge = re.current;
    return ge.addEventListener("paint", Pe), () => {
      ge.removeEventListener("paint", Pe);
    };
  }, [Pe, W]);
  const Ne = d.useRef(!1);
  d.useLayoutEffect(() => {
    var Oe;
    if (!Ne.current) {
      Ne.current = !0;
      return;
    }
    const ge = re.current;
    ge && ((Oe = ge.requestPaint) == null || Oe.call(ge));
  }, [p, j]), d.useLayoutEffect(() => {
    var Me;
    const ge = re.current;
    if (!ge)
      return;
    const Oe = O("waiting for HtmlInCanvas paint"), Le = G ? C == null ? void 0 : C.blockPaint() : null, Ae = () => {
      k(Oe), Le == null || Le();
    };
    return ge.addEventListener("paint", Ae, { once: !0 }), (Me = ge.requestPaint) == null || Me.call(ge), () => {
      ge.removeEventListener("paint", Ae), Ae();
    };
  }, [
    n,
    a,
    k,
    O,
    M,
    T,
    I,
    W,
    b,
    G,
    C
  ]);
  const Qe = d.useMemo(() => ({
    width: n,
    height: a
  }), [n, a]), mt = d.useMemo(() => ({
    width: n,
    height: a,
    ...v ?? {}
  }), [a, v, n]);
  return /* @__PURE__ */ x.jsxs(ki.Provider, {
    value: U,
    children: [
      /* @__PURE__ */ x.jsx("canvas", {
        ref: W === "copied" ? re : ee,
        style: W === "copied" ? {
          ...mt,
          position: "absolute",
          visibility: "hidden",
          pointerEvents: "none"
        } : mt,
        children: /* @__PURE__ */ x.jsxs(ua.Provider, {
          value: A ? E : 0,
          children: [
            /* @__PURE__ */ x.jsx("div", {
              ref: z,
              style: W === "copied" ? { ...Qe, visibility: "visible" } : Qe,
              children: s
            }),
            m
          ]
        })
      }, W),
      W === "copied" ? /* @__PURE__ */ x.jsx("canvas", {
        ref: ee,
        width: M,
        height: T,
        style: mt
      }, "output") : null
    ]
  });
});
tv.displayName = "HtmlInCanvasContent";
var IS = d.forwardRef((n, a) => {
  const i = Mn();
  return /* @__PURE__ */ x.jsx(tv, {
    ...n,
    ref: a,
    renderFrame: i
  });
});
IS.displayName = "HtmlInCanvasContentForRendering";
var zS = d.forwardRef(({
  width: n,
  height: a,
  effects: i = [],
  effectsOutputSize: l,
  children: u,
  onPaint: s,
  onInit: m,
  pixelDensity: p,
  growBounds: h,
  _remotionInternalCanvasSiblings: y,
  _remotionInternalFallbackLabel: g = "Effects are not visible",
  controls: v,
  style: b,
  cropLeft: S,
  cropRight: C,
  cropTop: E,
  cropBottom: A,
  durationInFrames: N,
  premountFor: M,
  postmountFor: T,
  styleWhilePremounted: I,
  styleWhilePostmounted: L,
  name: O,
  ...k
}, V) => {
  const { isRendering: q } = Ge(), X = oi(), G = DS(), J = !q && G !== null, W = !!(d.useContext(ki) && !ad());
  if (n9(n, a), _S(p), h !== void 0 && (!Number.isFinite(h) || h < 0))
    throw new Error(`HtmlInCanvas: \`growBounds\` must be a non-negative finite number. Received: ${String(h)}.`);
  const re = q ? IS : tv, $ = ts(i), D = d.useRef(null), z = d.useCallback((ae) => {
    D.current = ae, typeof V == "function" ? V(ae) : V && (V.current = ae);
  }, [V]), {
    effectivePremountFor: U,
    effectivePostmountFor: ee,
    freezeFrame: oe,
    isPremountingOrPostmounting: fe,
    premountingActive: ue,
    postmountingActive: _,
    premountingStyle: j
  } = Vr({
    from: k.from ?? 0,
    durationInFrames: yr({
      durationInFrames: N,
      playbackRate: k.playbackRate,
      loop: k.loop
    }),
    premountFor: M ?? null,
    postmountFor: T ?? null,
    style: b ?? null,
    styleWhilePremounted: I ?? null,
    styleWhilePostmounted: L ?? null,
    hideWhilePremounted: "opacity"
  }), H = ii({
    cropLeft: S,
    cropRight: C,
    cropTop: E,
    cropBottom: A,
    style: j,
    componentName: "<HtmlInCanvas />"
  }), P = h ?? 0, ne = n + P * 2, de = a + P * 2, se = /* @__PURE__ */ x.jsx(re, {
    ref: z,
    renderFrame: null,
    width: ne,
    height: de,
    growBounds: P,
    effects: i,
    effectsOutputSize: l ?? null,
    onPaint: s,
    onInit: m,
    pixelDensity: p,
    canvasSiblings: y ?? null,
    controls: v,
    style: h === void 0 ? H ?? void 0 : {
      position: "absolute",
      left: 0,
      top: 0,
      transform: `translate(${-P}px, ${-P}px)`,
      width: `calc(100% + ${P * 2}px)`,
      height: `calc(100% + ${P * 2}px)`
    },
    children: h === void 0 ? u : /* @__PURE__ */ x.jsx("div", {
      style: {
        position: "relative",
        transform: `translate(${P}px, ${P}px)`,
        width: n,
        height: a
      },
      children: u
    })
  });
  return /* @__PURE__ */ x.jsx(Pr, {
    frame: oe,
    active: fe,
    _remotionInternalIsPremounting: ue,
    children: /* @__PURE__ */ x.jsx(Nn, {
      layout: "none",
      durationInFrames: N,
      name: O ?? "<HtmlInCanvas>",
      _remotionInternalDocumentationLink: "https://www.remotion.dev/docs/remotion/html-in-canvas",
      controls: v,
      _remotionInternalEffects: $,
      ...k,
      refForOutline: h !== void 0 && X && !J ? D : null,
      _remotionInternalPremountDisplay: U || null,
      _remotionInternalPostmountDisplay: ee || null,
      _remotionInternalIsPremounting: ue,
      _remotionInternalIsPostmounting: _,
      children: X ? J ? /* @__PURE__ */ x.jsx(NS, {
        style: { width: n, height: a, ...H },
        title: W ? "Nested HTML-in-canvas is unavailable" : "HTML-in-canvas is not available",
        label: g,
        children: /* @__PURE__ */ x.jsx(ua.Provider, {
          value: 0,
          children: /* @__PURE__ */ x.jsx("div", {
            style: { width: n, height: a },
            children: u
          })
        })
      }) : h === void 0 ? se : /* @__PURE__ */ x.jsx("div", {
        style: {
          width: n,
          height: a,
          ...H,
          display: !(H != null && H.display) || H.display === "inline" ? "inline-block" : H.display
        },
        children: /* @__PURE__ */ x.jsx("div", {
          style: {
            position: "relative",
            width: "100%",
            height: "100%",
            aspectRatio: `${n} / ${a}`
          },
          children: se
        })
      }) : /* @__PURE__ */ x.jsx(ua.Provider, {
        value: 0,
        children: u
      })
    })
  });
});
zS.displayName = "HtmlInCanvas";
var r9 = {
  ...ma,
  pixelDensity: {
    type: "number",
    min: 1,
    max: 3,
    step: 0.1,
    default: 1,
    description: "Pixel density",
    hiddenFromList: !1
  },
  growBounds: {
    type: "number",
    min: 0,
    step: 1,
    default: 0,
    description: "Grow bounds",
    hiddenFromList: !1,
    keyframable: !1
  },
  ...tr,
  ...fa,
  ...sa,
  ...ca,
  ...da
}, a9 = er({
  Component: zS,
  componentName: "<HtmlInCanvas>",
  componentIdentity: "dev.remotion.remotion.HtmlInCanvas",
  schema: r9,
  supportsEffects: !0
}), LS = Object.assign(a9, {
  isSupported: rd,
  isNestingSupported: ad
});
LS.displayName = "HtmlInCanvas";
Kt(LS);
function la(n) {
  return typeof n != "string" ? String(n) : n.length > 100 && (n.startsWith("data:") || n.startsWith("blob:")) ? n.slice(0, 60) + "...[" + n.length + " chars total]" : n;
}
var i9 = (n, a) => {
  switch (a.type) {
    case "load-started":
      return n.type === "loading" ? n : { type: "loading" };
    case "image-decoded":
      return { type: "applying-effects", image: a.image };
    case "presented":
      return n.type === "applying-effects" ? { type: "ready", image: n.image } : n;
    case "load-failed":
      return n.type === "loading" ? { type: "load-failed" } : n;
    default:
      throw new Error("Unknown event " + JSON.stringify(a));
  }
}, o9 = {
  src: {
    type: "asset",
    assetType: "image",
    default: void 0,
    description: "Source",
    keyframable: !1
  },
  ...ow,
  ...da,
  fit: {
    type: "enum",
    default: "fill",
    description: "Fit",
    variants: {
      fill: {},
      contain: {},
      cover: {}
    }
  },
  ...tr,
  ...fa,
  ...sa,
  ...ca
}, l9 = (n, a) => {
  const i = n.current;
  i !== null && (n.current = null, a(i));
}, u9 = (n, a, i) => {
  n(i), typeof a == "function" ? a(i) : a && (a.current = i);
}, s9 = () => {
  if (typeof DOMException < "u")
    return new DOMException("Image loading was aborted", "AbortError");
  const n = new Error("Image loading was aborted");
  return n.name = "AbortError", n;
}, c9 = ({
  src: n,
  signal: a,
  crossOrigin: i
}) => new Promise((l, u) => {
  const s = new Image();
  let m = !1;
  function p() {
    s.onload = null, s.onerror = null;
  }
  function h(g) {
    m || (m = !0, p(), g());
  }
  function y() {
    h(() => u(s9()));
  }
  if (s.onload = () => {
    var g;
    Promise.resolve((g = s.decode) == null ? void 0 : g.call(s)).catch(() => {
    }).then(() => {
      const v = s.naturalWidth || s.width, b = s.naturalHeight || s.height;
      if (v <= 0 || b <= 0) {
        h(() => u(new Error(`Could not determine dimensions for <CanvasImage> with src="${la(n)}"`)));
        return;
      }
      h(() => l({ element: s, width: v, height: b }));
    });
  }, s.onerror = () => {
    h(() => u(new Error(`Could not load <CanvasImage> with src="${la(n)}"`)));
  }, a.addEventListener("abort", y, { once: !0 }), a.aborted) {
    y();
    return;
  }
  s.crossOrigin = i || "anonymous", s.src = n;
});
function f9(n) {
  return 1e3 * 2 ** (n - 1);
}
var d9 = ({
  onFrame: n
}) => {
  if (typeof requestAnimationFrame > "u")
    return n(), () => {
    };
  const a = requestAnimationFrame(n);
  return () => cancelAnimationFrame(a);
}, jS = d.forwardRef(({
  src: n,
  crossOrigin: a,
  width: i,
  height: l,
  fit: u = "fill",
  effects: s,
  effectsOutputSize: m,
  controls: p,
  onError: h,
  className: y,
  style: g,
  id: v,
  pauseWhenLoading: b,
  maxRetries: S = 2,
  delayRenderRetries: C,
  delayRenderTimeoutInMilliseconds: E,
  ...A
}, N) => {
  const { delayRender: M, continueRender: T, cancelRender: I } = nr(), L = sl(), { delayPlayback: O } = td(), [k, V] = d.useState(null), [q, X] = d.useReducer(i9, {
    type: "idle"
  }), G = q.type === "applying-effects" || q.type === "ready" ? q.image : null, J = q.type === "loading" || q.type === "applying-effects", Y = d.useRef(h);
  Y.current = h;
  const W = Xi(n), re = is(m), $ = ns({
    effects: s,
    overrideId: (p == null ? void 0 : p.overrideId) ?? null,
    runtimeValues: (p == null ? void 0 : p.runtimeValues) ?? null,
    videoConfigValues: (p == null ? void 0 : p.videoConfigValues) ?? null
  }), D = d.useContext(at), z = d.useRef(null), U = !!(D != null && D.premounting), ee = !!(D != null && D.postmounting), oe = d.useMemo(() => l9.bind(null, z, T), [T]), fe = d.useMemo(() => typeof document > "u" ? null : document.createElement("canvas"), []), ue = d.useMemo(() => u9.bind(null, V, N), [N]);
  return Sf(fe), Sf(k), d.useLayoutEffect(() => {
    if (!(!b || !J || U || ee))
      return O().unblock;
  }, [
    O,
    J,
    ee,
    U,
    b
  ]), d.useLayoutEffect(() => {
    const _ = M(`Rendering <CanvasImage> with src="${la(W)}"`, {
      retries: C ?? void 0,
      timeoutInMilliseconds: E ?? void 0
    }), j = new AbortController();
    let H = !1, P = 0, ne = null;
    X({ type: "load-started" }), z.current = _;
    const de = () => {
      c9({ src: W, signal: j.signal, crossOrigin: a }).then((se) => {
        H || X({ type: "image-decoded", image: se });
      }).catch((se) => {
        if (!H && se.name !== "AbortError")
          if (P++, P <= S) {
            const ae = f9(P);
            console.warn(`Could not load <CanvasImage> with src="${la(W)}", retrying in ${ae}ms`), ne = setTimeout(() => {
              H || de();
            }, ae);
          } else Y.current ? (Y.current(se), X({ type: "load-failed" }), oe()) : L(se);
      });
    };
    return de(), () => {
      H = !0, ne !== null && clearTimeout(ne), j.abort(), oe();
    };
  }, [
    W,
    L,
    oe,
    a,
    M,
    C,
    E,
    S
  ]), d.useLayoutEffect(() => {
    if (!G || !k || !fe)
      return;
    const _ = M(`Applying effects to <CanvasImage> with src="${la(W)}"`);
    let j = !1, H = !1, P = () => {
    };
    const ne = () => {
      H || (H = !0, T(_));
    }, de = i ?? G.width, se = l ?? G.height, ae = fe.getContext("2d", {
      colorSpace: "srgb"
    });
    if (!ae) {
      const ce = new Error("Could not get 2D context for <CanvasImage> source canvas");
      try {
        Y.current ? (Y.current(ce), X({ type: "presented" }), oe()) : I(ce);
      } finally {
        ne();
      }
      return () => {
        ne();
      };
    }
    return fe.width = de, fe.height = se, k.width = de, k.height = se, ae.clearRect(0, 0, de, se), ae.drawImage(G.element, ...X3(u, { width: G.width, height: G.height }, { width: de, height: se })), as({
      state: re.get(de, se),
      source: fe,
      effects: $,
      output: k,
      width: de,
      height: se
    }).then((ce) => {
      ce && !j && (P = d9({
        onFrame: () => {
          j || (ne(), X({ type: "presented" }), oe());
        }
      }));
    }).catch((ce) => {
      j || (Y.current ? (Y.current(ce), ne(), X({ type: "presented" }), oe()) : I(ce));
    }), () => {
      j = !0, P(), ne();
    };
  }, [
    W,
    I,
    re,
    T,
    oe,
    M,
    u,
    l,
    G,
    $,
    k,
    fe,
    i
  ]), /* @__PURE__ */ x.jsx("canvas", {
    ...A,
    ref: ue,
    width: i,
    height: l,
    className: y,
    style: g,
    id: v
  });
});
jS.displayName = "CanvasImageContent";
var m9 = d.forwardRef(({
  src: n,
  crossOrigin: a,
  width: i,
  height: l,
  fit: u,
  effects: s = [],
  effectsOutputSize: m,
  className: p,
  style: h,
  id: y,
  onError: g,
  pauseWhenLoading: v,
  maxRetries: b,
  delayRenderRetries: S,
  delayRenderTimeoutInMilliseconds: C,
  durationInFrames: E,
  from: A,
  trimBefore: N,
  loop: M,
  freeze: T,
  premountFor: I,
  postmountFor: L,
  styleWhilePremounted: O,
  styleWhilePostmounted: k,
  hidden: V,
  name: q,
  showInTimeline: X,
  cropLeft: G,
  cropRight: J,
  cropTop: Y,
  cropBottom: W,
  controls: re,
  _remotionInternalDocumentationLink: $,
  _remotionInternalCropComponentName: D,
  ...z
}, U) => {
  if (!n)
    throw new Error('No "src" prop was passed to <CanvasImage>.');
  const ee = d.useMemo(() => ({
    type: "image",
    src: n,
    animated: null
  }), [n]), oe = ts(s), fe = d.useRef(null), ue = oi();
  d.useImperativeHandle(U, () => ue ? fe.current : null, [ue]);
  const {
    effectivePostmountFor: _,
    effectivePremountFor: j,
    freezeFrame: H,
    isPremountingOrPostmounting: P,
    postmountingActive: ne,
    premountingActive: de,
    premountingStyle: se
  } = Vr({
    from: A ?? 0,
    durationInFrames: yr({
      durationInFrames: E,
      playbackRate: void 0,
      loop: M
    }),
    premountFor: I ?? null,
    postmountFor: L ?? null,
    style: h ?? null,
    styleWhilePremounted: O ?? null,
    styleWhilePostmounted: k ?? null,
    hideWhilePremounted: "display-none"
  }), ae = ii({
    cropLeft: G,
    cropRight: J,
    cropTop: Y,
    cropBottom: W,
    style: se,
    componentName: D ?? "<CanvasImage />"
  });
  return ue === !1 ? null : /* @__PURE__ */ x.jsx(Pr, {
    frame: H,
    active: P,
    _remotionInternalIsPremounting: de,
    children: /* @__PURE__ */ x.jsx(Nn, {
      layout: "none",
      from: A ?? 0,
      trimBefore: N,
      loop: M,
      durationInFrames: E,
      freeze: T,
      hidden: V,
      showInTimeline: X ?? !0,
      name: q ?? "<CanvasImage>",
      _remotionInternalDocumentationLink: $ ?? "https://www.remotion.dev/docs/canvasimage",
      controls: re,
      _remotionInternalEffects: oe,
      _remotionInternalIsMedia: ee,
      _remotionInternalPremountDisplay: j || null,
      _remotionInternalPostmountDisplay: _ || null,
      _remotionInternalIsPremounting: de,
      _remotionInternalIsPostmounting: ne,
      children: /* @__PURE__ */ x.jsx($i, {
        children: /* @__PURE__ */ x.jsx(jS, {
          ref: fe,
          src: n,
          crossOrigin: a,
          width: i,
          height: l,
          fit: u,
          effects: s,
          effectsOutputSize: m ?? null,
          controls: re,
          className: p,
          style: ae ?? void 0,
          id: y,
          onError: g,
          pauseWhenLoading: v,
          maxRetries: b,
          delayRenderRetries: S,
          delayRenderTimeoutInMilliseconds: C,
          ...z
        })
      })
    })
  });
}), nv = er({
  Component: m9,
  componentName: "<CanvasImage>",
  componentIdentity: "dev.remotion.remotion.CanvasImage",
  schema: o9,
  supportsEffects: !0
});
nv.displayName = "CanvasImage";
Kt(nv);
var h9 = ({
  onLoad: n,
  onError: a,
  delayRenderRetries: i,
  delayRenderTimeoutInMilliseconds: l,
  ...u
}, s) => {
  const { delayRender: m, continueRender: p } = nr(), h = d.useRef(null), y = d.useRef(null), { src: g, srcDoc: v } = u;
  d.useLayoutEffect(() => {
    var E, A;
    if (((E = y.current) == null ? void 0 : E.src) === g && ((A = y.current) == null ? void 0 : A.srcDoc) === v && y.current !== null)
      return;
    const C = m(`Loading <IFrame> with source ${g}`, {
      retries: i ?? void 0,
      timeoutInMilliseconds: l ?? void 0
    });
    return y.current = null, h.current = C, () => {
      p(C), h.current = null;
    };
  }, [
    p,
    m,
    i,
    l,
    g,
    v
  ]);
  const b = d.useCallback((C) => {
    y.current = { src: g, srcDoc: v }, h.current !== null && (p(h.current), h.current = null), n == null || n(C);
  }, [n, p, g, v]), S = d.useCallback((C) => {
    y.current = { src: g, srcDoc: v }, h.current !== null && (p(h.current), h.current = null), a ? a(C) : console.error("Error loading iframe:", C, "Handle the event using the onError() prop to make this message disappear.");
  }, [a, p, g, v]);
  return /* @__PURE__ */ x.jsx("iframe", {
    referrerPolicy: "strict-origin-when-cross-origin",
    ...u,
    ref: s,
    onError: S,
    onLoad: b
  });
};
d.forwardRef(h9);
var FS = (n) => {
  if (!n)
    return null;
  let a = null;
  try {
    const i = n.ownerDocument.defaultView;
    if (!i)
      return null;
    const u = ["CANVAS", "IMG", "VIDEO"].includes(n.tagName) ? [n] : Array.from(n.querySelectorAll("canvas, img, video")).filter((T) => {
      var L;
      const I = (L = T.parentElement) == null ? void 0 : L.closest("canvas");
      if (I && n.contains(I))
        return !1;
      for (let O = T; O && O !== n; O = O.parentElement) {
        const k = i.getComputedStyle(O);
        if (k.display === "none" || k.visibility === "hidden" || k.opacity === "0")
          return !1;
      }
      return !0;
    });
    if (u.length !== 1)
      return null;
    const s = u[0];
    let m, p;
    if (s.tagName === "IMG") {
      const T = s;
      if (!T.complete)
        return null;
      m = T.naturalWidth, p = T.naturalHeight;
    } else if (s.tagName === "VIDEO") {
      const T = s;
      if (T.readyState < 2)
        return null;
      m = T.videoWidth, p = T.videoHeight;
    } else
      m = s.width, p = s.height;
    if (m <= 0 || p <= 0)
      return null;
    const h = i.getComputedStyle(s), y = Number.parseFloat(h.width) - (h.boxSizing === "border-box" ? Number.parseFloat(h.paddingLeft) + Number.parseFloat(h.paddingRight) + Number.parseFloat(h.borderLeftWidth) + Number.parseFloat(h.borderRightWidth) : 0), g = Number.parseFloat(h.height) - (h.boxSizing === "border-box" ? Number.parseFloat(h.paddingTop) + Number.parseFloat(h.paddingBottom) + Number.parseFloat(h.borderTopWidth) + Number.parseFloat(h.borderBottomWidth) : 0), v = s.tagName === "CANVAS" ? m : Number.isFinite(y) ? y : m, b = s.tagName === "CANVAS" ? p : Number.isFinite(g) ? g : p;
    if (!Number.isFinite(v) || !Number.isFinite(b) || v <= 0 || b <= 0)
      return null;
    a = n.ownerDocument.createElement("canvas"), a.width = Math.max(1, Math.round(v)), a.height = Math.max(1, Math.round(b));
    const S = a.getContext("2d");
    if (!S)
      return null;
    let C = a.width, E = a.height;
    if (s.tagName !== "CANVAS" && h.objectFit !== "fill") {
      const T = Math.min(a.width / m, a.height / p), I = h.objectFit === "cover" ? Math.max(a.width / m, a.height / p) : h.objectFit === "contain" ? T : h.objectFit === "scale-down" ? Math.min(1, T) : h.objectFit === "none" ? 1 : null;
      I !== null && (C = m * I, E = p * I);
    }
    const A = s.tagName === "CANVAS" ? ["0px", "0px"] : h.objectPosition.split(" "), N = [a.width - C, a.height - E].map((T, I) => {
      const L = A[I] ?? "50%";
      return L.endsWith("%") ? T * Number.parseFloat(L) / 100 : L.endsWith("px") ? Number.parseFloat(L) : T / 2;
    });
    S.drawImage(s, N[0], N[1], C, E), S.getImageData(0, 0, 1, 1);
    const M = Fu.get(s);
    return M && Fu.set(a, M), a;
  } catch {
    return a && (a.width = 0, a.height = 0), null;
  }
};
function p9(n) {
  return 1e3 * 2 ** (n - 1);
}
var kS = (n, a, i) => {
  n.current = i, typeof a == "function" ? a(i) : a && (a.current = i);
}, v9 = (n, a) => {
  if (!n.current)
    return;
  const i = n.current.src;
  setTimeout(() => {
    var u;
    if (!n.current)
      return;
    const l = (u = n.current) == null ? void 0 : u.src;
    l === i && (n.current.removeAttribute("src"), n.current.setAttribute("src", l));
  }, a);
}, g9 = ({
  errors: n,
  imageRef: a,
  onError: i,
  onImageError: l,
  maxRetries: u,
  cancelRender: s,
  retryIn: m
}, p) => {
  var y, g, v, b, S, C, E;
  if (!n.current)
    return;
  n.current[(y = a.current) == null ? void 0 : y.src] = (n.current[(g = a.current) == null ? void 0 : g.src] ?? 0) + 1;
  const h = "Error loading image with src: " + la((v = a.current) == null ? void 0 : v.src) + `. Failed ${u + 1} times (maxRetries: ${u}). Check that the URL is reachable and returns a valid image. During server-side rendering, the browser may have logged the failed request and its HTTP status code above.`;
  if ((i || l) && (n.current[(b = a.current) == null ? void 0 : b.src] ?? 0) > u) {
    i == null || i(p), l == null || l(new Error(h));
    return;
  }
  if ((n.current[(S = a.current) == null ? void 0 : S.src] ?? 0) <= u) {
    const A = p9(n.current[(C = a.current) == null ? void 0 : C.src] ?? 0);
    console.warn(`Could not load image with source ${la((E = a.current) == null ? void 0 : E.src)}, retrying again in ${A}ms`), m(A);
    return;
  }
  try {
    s(`${h} Pass onError to handle the failure.`);
  } catch {
  }
}, y9 = ({
  imageRef: n,
  errors: a,
  actualSrc: i,
  delayRenderRetries: l,
  delayRenderTimeoutInMilliseconds: u,
  onImageFrame: s,
  delayRender: m,
  continueRender: p,
  setIsLoading: h
}) => {
  var S, C;
  if (((C = (S = window.process) == null ? void 0 : S.env) == null ? void 0 : C.NODE_ENV) === "test") {
    n.current && (n.current.src = i);
    return;
  }
  const { current: y } = n;
  if (!y)
    return;
  h(!0);
  const g = m("Loading <Img> with src=" + la(i), {
    retries: l ?? void 0,
    timeoutInMilliseconds: u ?? void 0
  });
  let v = !1;
  const b = () => {
    var E, A, N;
    if (v) {
      p(g);
      return;
    }
    (a.current[(E = n.current) == null ? void 0 : E.src] ?? 0) > 0 && (delete a.current[(A = n.current) == null ? void 0 : A.src], console.info(`Retry successful - ${la((N = n.current) == null ? void 0 : N.src)} is now loaded`)), y && (s == null || s(y)), h(!1), p(g);
  };
  if (!n.current) {
    b();
    return;
  }
  return y.src = i, y.decode().then(b).catch(() => {
    y.complete && y.naturalWidth > 0 && y.naturalHeight > 0 ? b() : y.addEventListener("load", b);
  }), () => {
    v = !0, y.removeEventListener("load", b), p(g);
  };
}, b9 = ({
  onError: n,
  onImageError: a,
  maxRetries: i = 2,
  src: l,
  pauseWhenLoading: u,
  delayRenderRetries: s,
  delayRenderTimeoutInMilliseconds: m,
  onImageFrame: p,
  crossOrigin: h,
  decoding: y,
  elementRef: g,
  ...v
}) => {
  const b = d.useRef(null), S = d.useRef({}), { delayPlayback: C } = td(), E = d.useContext(at), A = d.useContext(ki), [N, M] = d.useState(!1), { isClientSideRendering: T, isRendering: I } = Ge(), L = Yp({
    crossOrigin: h ?? (A === null ? void 0 : "anonymous"),
    requestsVideoFrame: !1,
    isClientSideRendering: T
  }), O = d.useMemo(() => kS.bind(null, b, g), [g]), k = Xi(l), V = d.useMemo(() => v9.bind(null, b), []), { delayRender: q, continueRender: X, cancelRender: G } = nr(), J = !!(E != null && E.premounting), Y = !!(E != null && E.postmounting), W = d.useMemo(() => g9.bind(null, {
    errors: S,
    imageRef: b,
    onError: n ?? null,
    onImageError: a ?? null,
    maxRetries: i,
    cancelRender: G,
    retryIn: V
  }), [G, i, n, a, V]);
  return typeof window < "u" && (d.useLayoutEffect(() => {
    if (!(!u || !N || J || Y))
      return C().unblock;
  }, [
    C,
    N,
    Y,
    J,
    u
  ]), d.useLayoutEffect(y9.bind(null, {
    imageRef: b,
    errors: S,
    actualSrc: k,
    delayRenderRetries: s ?? null,
    delayRenderTimeoutInMilliseconds: m ?? null,
    onImageFrame: p ?? null,
    delayRender: q,
    continueRender: X,
    setIsLoading: M
  }), [
    k,
    L,
    s,
    m,
    p,
    X,
    q
  ])), /* @__PURE__ */ x.jsx("img", {
    ...v,
    ref: O,
    crossOrigin: L,
    onError: W,
    decoding: I ? "sync" : y
  });
}, w9 = ({
  hidden: n,
  name: a,
  showInTimeline: i,
  src: l,
  from: u,
  trimBefore: s,
  loop: m,
  durationInFrames: p,
  freeze: h,
  premountFor: y,
  postmountFor: g,
  style: v,
  styleWhilePremounted: b,
  styleWhilePostmounted: S,
  cropLeft: C,
  cropRight: E,
  cropTop: A,
  cropBottom: N,
  controls: M,
  ...T
}) => {
  if (!l)
    throw new Error('No "src" prop was passed to <Img>.');
  const I = d.useMemo(() => ({
    type: "image",
    src: l,
    animated: null
  }), [l]), {
    effectivePostmountFor: L,
    effectivePremountFor: O,
    freezeFrame: k,
    isPremountingOrPostmounting: V,
    postmountingActive: q,
    premountingActive: X,
    premountingStyle: G
  } = Vr({
    from: u ?? 0,
    durationInFrames: yr({
      durationInFrames: p,
      playbackRate: void 0,
      loop: m
    }),
    premountFor: y ?? null,
    postmountFor: g ?? null,
    style: v ?? null,
    styleWhilePremounted: b ?? null,
    styleWhilePostmounted: S ?? null,
    hideWhilePremounted: "display-none"
  }), J = ii({
    cropLeft: C,
    cropRight: E,
    cropTop: A,
    cropBottom: N,
    style: G,
    componentName: "<Img />"
  });
  return /* @__PURE__ */ x.jsx(Pr, {
    frame: k,
    active: V,
    _remotionInternalIsPremounting: X,
    children: /* @__PURE__ */ x.jsx(Nn, {
      layout: "none",
      from: u ?? 0,
      trimBefore: s,
      loop: m,
      durationInFrames: p,
      freeze: h,
      _remotionInternalDocumentationLink: "https://www.remotion.dev/docs/img",
      _remotionInternalIsMedia: I,
      _remotionInternalPremountDisplay: O || null,
      _remotionInternalPostmountDisplay: L || null,
      _remotionInternalIsPremounting: X,
      _remotionInternalIsPostmounting: q,
      name: a ?? "<Img>",
      controls: M,
      showInTimeline: i ?? !0,
      hidden: n,
      children: /* @__PURE__ */ x.jsx($i, {
        children: /* @__PURE__ */ x.jsx(b9, {
          src: l,
          style: J ?? void 0,
          ...T
        })
      })
    })
  });
}, S9 = nv, E9 = {
  src: {
    type: "asset",
    assetType: "image",
    default: void 0,
    description: "Source",
    keyframable: !1
  },
  ...ow,
  ...da,
  ...tr,
  ...fa,
  ...sa,
  ...ca
}, PS = /* @__PURE__ */ new Set([
  "alt",
  "decoding",
  "fetchPriority",
  "loading",
  "onError",
  "onImageFrame",
  "onLoad",
  "sizes",
  "srcSet",
  "useMap"
]), x9 = (n) => Object.keys(n).filter((a) => n[a] !== void 0 && PS.has(a)), C9 = (n) => n.map((a) => `"${a}"`).join(", "), T9 = ({
  props: n,
  ref: a,
  width: i,
  height: l
}) => {
  if (typeof i == "string" || typeof l == "string")
    throw new Error('The "width" and "height" props must be numbers on <Img> when effects are passed, because <Img> renders a <CanvasImage>. Use numeric props or CSS dimensions in "style".');
  const u = x9(n);
  if (a !== null && u.unshift("ref"), u.length !== 0)
    throw new Error(`The ${C9(u)} prop${u.length === 1 ? "" : "s"} cannot be used on <Img> when effects are passed, because <Img> renders a <canvas> instead of a native <img>. Remove ${u.length === 1 ? "this prop" : "these props"}.`);
}, R9 = (n) => {
  const a = n == null ? void 0 : n.objectFit;
  if (a === "fill" || a === "contain" || a === "cover")
    return a;
}, M9 = ({
  effects: n = [],
  effectsOutputSize: a,
  elementRef: i,
  hidden: l,
  name: u,
  showInTimeline: s,
  src: m,
  from: p,
  trimBefore: h,
  durationInFrames: y,
  freeze: g,
  premountFor: v,
  postmountFor: b,
  styleWhilePremounted: S,
  styleWhilePostmounted: C,
  controls: E,
  width: A,
  height: N,
  className: M,
  style: T,
  cropLeft: I,
  cropRight: L,
  cropTop: O,
  cropBottom: k,
  id: V,
  pauseWhenLoading: q,
  maxRetries: X,
  delayRenderRetries: G,
  delayRenderTimeoutInMilliseconds: J,
  onImageError: Y,
  ...W
}) => {
  const re = Hu(q), $ = d.useRef(null), D = d.useMemo(() => kS.bind(null, $, i), [i]), [z, U] = d.useState(null), ee = v3((E == null ? void 0 : E.runtimeValues) ?? null), oe = d.useContext(fl), fe = d.useCallback(() => {
    oe.getSnapshot((E == null ? void 0 : E.runtimeValues) ?? null) !== null && oe.setPreview(null);
  }, [E == null ? void 0 : E.runtimeValues, oe]);
  d.useLayoutEffect(() => {
    if (ee === null || n.length > 0) {
      U(null);
      return;
    }
    const se = $.current;
    if (se === null)
      return;
    const ae = () => {
      const ce = FS(se);
      if (ce === null) {
        fe();
        return;
      }
      try {
        const ve = se.ownerDocument.defaultView.getComputedStyle(se);
        U({
          source: m,
          srcSet: W.srcSet ?? null,
          sizes: W.sizes ?? null,
          snapshotSrc: ce.toDataURL(),
          width: ce.width,
          height: ce.height,
          cssWidth: ve.width,
          cssHeight: ve.height
        });
      } catch {
        fe();
      } finally {
        ce.width = 0, ce.height = 0;
      }
    };
    return se.complete && se.naturalWidth > 0 ? ae() : se.addEventListener("load", ae), () => se.removeEventListener("load", ae);
  }, [n.length, fe, ee, W.sizes, W.srcSet, m]);
  const ue = z !== null && z.source === m && z.srcSet === (W.srcSet ?? null) && z.sizes === (W.sizes ?? null), _ = n.length === 0 && ee !== null && ue ? z : null;
  if (n.length === 0 && _ === null)
    return /* @__PURE__ */ x.jsx(w9, {
      ...W,
      elementRef: D,
      hidden: l,
      name: u,
      showInTimeline: s,
      src: m,
      from: p,
      trimBefore: h,
      durationInFrames: y,
      freeze: g,
      premountFor: v,
      postmountFor: b,
      styleWhilePremounted: S,
      styleWhilePostmounted: C,
      controls: E,
      width: A,
      height: N,
      className: M,
      style: T,
      cropLeft: I,
      cropRight: L,
      cropTop: O,
      cropBottom: k,
      id: V,
      pauseWhenLoading: re,
      maxRetries: X,
      delayRenderRetries: G,
      delayRenderTimeoutInMilliseconds: J,
      onImageError: Y
    });
  if (!m)
    throw new Error('No "src" prop was passed to <Img>.');
  n.length > 0 && T9({ props: W, ref: i, width: A, height: N });
  const j = (_ == null ? void 0 : _.width) ?? (typeof A == "number" ? A : void 0), H = (_ == null ? void 0 : _.height) ?? (typeof N == "number" ? N : void 0), P = n.length === 0 ? Object.fromEntries(Object.entries(W).filter(([se]) => !PS.has(se))) : W, ne = _ === null ? R9(T) ?? "fill" : "fill", de = _ === null ? T : {
    width: _.cssWidth,
    height: _.cssHeight,
    ...T
  };
  return /* @__PURE__ */ x.jsx(S9, {
    src: (_ == null ? void 0 : _.snapshotSrc) ?? m,
    width: j,
    height: H,
    fit: ne,
    effects: n,
    effectsOutputSize: a,
    className: M,
    style: de,
    cropLeft: I,
    cropRight: L,
    cropTop: O,
    cropBottom: k,
    id: V,
    onError: ee === null ? Y : fe,
    pauseWhenLoading: re,
    maxRetries: ee === null ? X : 0,
    delayRenderRetries: G,
    delayRenderTimeoutInMilliseconds: J,
    from: p,
    trimBefore: h,
    durationInFrames: y,
    freeze: g,
    premountFor: v,
    postmountFor: b,
    styleWhilePremounted: S,
    styleWhilePostmounted: C,
    hidden: l,
    name: u ?? "<Img>",
    showInTimeline: s,
    _remotionInternalDocumentationLink: "https://www.remotion.dev/docs/img",
    _remotionInternalCropComponentName: "<Img />",
    controls: E,
    ...P
  });
}, VS = d.forwardRef((n, a) => oi() === !1 ? null : /* @__PURE__ */ x.jsx(M9, {
  ...n,
  elementRef: a
}));
VS.displayName = "ImgInner";
var HS = er({
  Component: VS,
  componentName: "<Img>",
  componentIdentity: "dev.remotion.remotion.Img",
  schema: E9,
  supportsEffects: !0
});
Kt(HS);
var A9 = (n) => {
  if (n === "remotion")
    return "dev.remotion.remotion";
  if (n.startsWith("@remotion/"))
    return `dev.remotion.${n.slice(10).replace(/-([a-z])/g, (i, l) => l.toUpperCase())}`;
  throw new Error(`Unsupported Remotion package name: ${n}`);
}, US = ({
  packageName: n,
  componentName: a
}) => `${A9(n)}.${a}`, id = {
  ...ma,
  ...tr,
  ...da
}, N9 = {
  ...id,
  ...fa
}, BS = {
  ...N9,
  ...sa,
  ...ca
}, O9 = {
  ...BS,
  ...Uu,
  ...Cf
}, _9 = {
  ...id,
  ...xf,
  ...Uu,
  ...Cf
}, qS = {
  ...id,
  ...xf
}, D9 = {
  ...qS,
  d: {
    type: "svg-path",
    default: void 0,
    description: "Path",
    keyframable: !0
  }
}, I9 = {
  ...id,
  ...ep
}, z9 = {
  ...BS,
  ...xf
}, L9 = (n, a) => {
  typeof n == "function" ? n(a) : n && (n.current = a);
}, rv = (n) => {
  const a = n;
  if (!a.wrapInSequence) {
    const g = er(a);
    return Kt(g), g;
  }
  const {
    Component: i,
    componentName: l,
    schema: u,
    wrapInSequence: s,
    layout: m = "none",
    ...p
  } = a, h = d.forwardRef((g, v) => {
    const { canvasContent: b, compositions: S } = d.useContext(Hi), C = dp(y), E = S.some((ce) => (b == null ? void 0 : b.type) === "composition" && ce.id === b.compositionId && ce.componentFromProps === C), { width: A, height: N, ...M } = g, {
      durationInFrames: T,
      from: I,
      trimBefore: L,
      playbackRate: O,
      loop: k,
      freeze: V,
      hidden: q,
      name: X,
      showInTimeline: G,
      controls: J,
      premountFor: Y,
      postmountFor: W,
      styleWhilePremounted: re,
      styleWhilePostmounted: $,
      ...D
    } = m === "absolute-fill" ? M : g, {
      cropLeft: z,
      cropRight: U,
      cropTop: ee,
      cropBottom: oe,
      style: fe,
      ...ue
    } = D, {
      effectivePremountFor: _,
      effectivePostmountFor: j,
      freezeFrame: H,
      isPremountingOrPostmounting: P,
      premountingActive: ne,
      postmountingActive: de,
      premountingStyle: se
    } = Vr({
      from: I ?? 0,
      durationInFrames: yr({
        durationInFrames: T,
        playbackRate: O,
        loop: k
      }),
      premountFor: Y ?? null,
      postmountFor: W ?? null,
      style: fe ?? null,
      styleWhilePremounted: re ?? null,
      styleWhilePostmounted: $ ?? null,
      hideWhilePremounted: "opacity"
    }), ae = ii({
      cropLeft: z,
      cropRight: U,
      cropTop: ee,
      cropBottom: oe,
      style: se,
      componentName: l
    });
    return /* @__PURE__ */ x.jsx(Pr, {
      frame: H,
      active: P,
      children: /* @__PURE__ */ x.jsx(Gf, {
        _remotionInternalSingleChildComponent: E ? null : C,
        layout: m,
        ...m === "absolute-fill" ? {
          width: A,
          height: N,
          style: { overflow: "hidden", ...ae },
          ref: v
        } : {},
        durationInFrames: T,
        from: I,
        trimBefore: L,
        playbackRate: O,
        loop: k,
        freeze: V,
        hidden: q,
        name: X ?? l,
        _remotionInternalDocumentationLink: "https://www.remotion.dev/docs/interactive-create",
        showInTimeline: E ? !1 : G,
        controls: J,
        _remotionInternalPremountDisplay: _ || null,
        _remotionInternalPostmountDisplay: j || null,
        _remotionInternalIsPremounting: ne,
        _remotionInternalIsPostmounting: de,
        children: pe.createElement(i, {
          ...ue,
          ...m === "none" ? { style: ae ?? void 0, ref: v } : {}
        })
      })
    });
  }), y = er({
    ...p,
    Component: h,
    componentName: l,
    schema: {
      ...u,
      ...tr,
      ...ma,
      ...da
    },
    supportsEffects: !1
  });
  return Kt(y), y;
}, j9 = (n) => {
  var i;
  const a = n;
  return rv({
    ...a,
    wrapInSequence: !0,
    schema: a.schema ?? {},
    componentName: a.componentName ?? (a.Component.displayName || ((i = a.Component.name) == null ? void 0 : i.replace(/(.+)Inner$/, "$1")) || "Component")
  });
}, il = (n, a, i) => {
  const l = d.forwardRef((s, m) => {
    const {
      durationInFrames: p,
      from: h,
      premountFor: y,
      postmountFor: g,
      styleWhilePremounted: v,
      styleWhilePostmounted: b,
      trimBefore: S,
      playbackRate: C,
      loop: E,
      freeze: A,
      hidden: N,
      name: M,
      showInTimeline: T,
      controls: I,
      cropLeft: L,
      cropRight: O,
      cropTop: k,
      cropBottom: V,
      style: q,
      ...X
    } = s, {
      effectivePremountFor: G,
      effectivePostmountFor: J,
      freezeFrame: Y,
      isPremountingOrPostmounting: W,
      premountingActive: re,
      postmountingActive: $,
      premountingStyle: D
    } = Vr({
      from: h ?? 0,
      durationInFrames: yr({
        durationInFrames: p,
        playbackRate: C,
        loop: E
      }),
      premountFor: y ?? null,
      postmountFor: g ?? null,
      style: q ?? null,
      styleWhilePremounted: v ?? null,
      styleWhilePostmounted: b ?? null,
      hideWhilePremounted: "opacity"
    }), z = ii({
      cropLeft: L,
      cropRight: O,
      cropTop: k,
      cropBottom: V,
      style: D,
      componentName: a
    }), U = d.useCallback((ee) => {
      L9(m, ee);
    }, [m]);
    return /* @__PURE__ */ x.jsx(Pr, {
      frame: Y,
      active: W,
      _remotionInternalIsPremounting: re,
      children: /* @__PURE__ */ x.jsx(Nn, {
        layout: "none",
        from: h ?? 0,
        trimBefore: S,
        playbackRate: C,
        loop: E,
        durationInFrames: p,
        freeze: A,
        hidden: N,
        name: M ?? a,
        showInTimeline: T ?? !0,
        controls: I,
        _remotionInternalDocumentationLink: "https://www.remotion.dev/docs/interactive",
        _remotionInternalPremountDisplay: G || null,
        _remotionInternalPostmountDisplay: J || null,
        _remotionInternalIsPremounting: re,
        _remotionInternalIsPostmounting: $,
        children: pe.createElement(n, {
          ...X,
          style: z ?? void 0,
          ref: U
        })
      })
    });
  });
  l.displayName = a;
  const u = rv({
    Component: l,
    componentName: a,
    componentIdentity: US({
      packageName: "remotion",
      componentName: a.slice(1, -1)
    }),
    schema: i,
    supportsEffects: !1
  });
  return u.displayName = a, u;
}, ut = (n, a) => il(n, a, O9), Hc = (n, a) => il(n, a, qS), F9 = (n, a) => il(n, a, I9), oa = {
  baseSchema: ma,
  captionsSchema: ux,
  childrenSchema: Cf,
  transformSchema: tr,
  textSchema: Uu,
  backgroundSchema: fa,
  borderSchema: sa,
  borderRadiusSchema: ca,
  cropSchema: da,
  svgPaintSchema: xf,
  svgStrokeSchema: ep,
  premountSchema: tp,
  sequenceSchema: Ja,
  withSchema: rv,
  create: j9,
  _internalMakeRemotionComponentIdentity: US,
  A: ut("a", "<Interactive.A>"),
  Article: ut("article", "<Interactive.Article>"),
  Aside: ut("aside", "<Interactive.Aside>"),
  Button: ut("button", "<Interactive.Button>"),
  Circle: Hc("circle", "<Interactive.Circle>"),
  Code: ut("code", "<Interactive.Code>"),
  Div: ut("div", "<Interactive.Div>"),
  Ellipse: Hc("ellipse", "<Interactive.Ellipse>"),
  Em: ut("em", "<Interactive.Em>"),
  Footer: ut("footer", "<Interactive.Footer>"),
  G: Hc("g", "<Interactive.G>"),
  H1: ut("h1", "<Interactive.H1>"),
  H2: ut("h2", "<Interactive.H2>"),
  H3: ut("h3", "<Interactive.H3>"),
  H4: ut("h4", "<Interactive.H4>"),
  H5: ut("h5", "<Interactive.H5>"),
  H6: ut("h6", "<Interactive.H6>"),
  Header: ut("header", "<Interactive.Header>"),
  Label: ut("label", "<Interactive.Label>"),
  Li: ut("li", "<Interactive.Li>"),
  Line: F9("line", "<Interactive.Line>"),
  Main: ut("main", "<Interactive.Main>"),
  Nav: ut("nav", "<Interactive.Nav>"),
  Ol: ut("ol", "<Interactive.Ol>"),
  P: ut("p", "<Interactive.P>"),
  Path: il("path", "<Interactive.Path>", D9),
  Pre: ut("pre", "<Interactive.Pre>"),
  Rect: Hc("rect", "<Interactive.Rect>"),
  Section: ut("section", "<Interactive.Section>"),
  Small: ut("small", "<Interactive.Small>"),
  Span: ut("span", "<Interactive.Span>"),
  Strong: ut("strong", "<Interactive.Strong>"),
  Svg: il("svg", "<Interactive.Svg>", z9),
  Text: il("text", "<Interactive.Text>", _9),
  Ul: ut("ul", "<Interactive.Ul>")
}, k9 = 0.1, P9 = (n) => {
  const { baseLatency: a, outputLatency: i } = n, l = i === 0 ? 0.3 : i;
  return k9 + a + l;
}, $S = pe.createRef(), C2 = typeof window > "u" ? d.useEffect : d.useLayoutEffect, V9 = Vi(Ow.Provider), GS = d.forwardRef(({ children: n, onSnapshot: a }, i) => {
  const { isStudio: l } = Ge(), [u] = d.useState(() => String(Math.random())), [s, m] = d.useState(() => l && cp()), p = d.useRef(!1), h = d.useRef(!1), y = d.useRef(!1), g = d.useRef(a), v = d.useRef(null), b = d.useRef(null), S = d.useCallback(() => {
    const M = b.current;
    if (b.current = null, M === null || y.current)
      return;
    const T = typeof M == "function" ? M() : M, I = v.current;
    I !== null && (I.compositions === T.compositions || I.compositions.length === T.compositions.length && I.compositions.every((L, O) => L === T.compositions[O])) && (I.folders === T.folders || I.folders.length === T.folders.length && I.folders.every((L, O) => L === T.folders[O])) && (I.orderIds === T.orderIds || I.orderIds.length === T.orderIds.length && I.orderIds.every((L, O) => L === T.orderIds[O])) || (v.current = T, g.current(T));
  }, []);
  d.useImperativeHandle(i, () => S, [S]);
  const C = d.useCallback((M) => {
    const T = b.current !== null;
    b.current = M, !T && queueMicrotask(S);
  }, [S]), E = d.useCallback((M) => {
    h.current || (p.current = !0, C(M));
  }, [C]), A = d.useMemo(() => {
    const M = /* @__PURE__ */ new Map(), T = () => {
      const I = [], L = [], O = [];
      for (const k of M.values())
        k.type === "composition" ? (I.push(k.value), O.push(Xb({
          type: "composition",
          id: k.value.id
        }))) : (L.push(k.value), O.push(Xb({
          type: "folder",
          id: cf(k.value)
        })));
      return { compositions: I, folders: L, orderIds: O };
    };
    return { entries: M, notifyCommit: () => C(T) };
  }, [C]);
  C2(() => {
    if (g.current !== a) {
      const M = v.current;
      v.current = null, s && M !== null && C(M);
    }
    g.current = a, s || A.notifyCommit();
  }, [A, a, C, s]), C2(() => {
    y.current = !1;
    let M = !1;
    const T = () => {
      h.current || (h.current = !0, b.current = null, queueMicrotask(() => {
        y.current || m(!1);
      }));
    };
    return l && (window.addEventListener(ji, T), s && queueMicrotask(() => {
      !M && !p.current && T();
    })), () => {
      M = !0, y.current = !0, l && window.removeEventListener(ji, T);
    };
  }, [l, s]);
  const N = d.useMemo(() => l ? {
    type: "composition-manager",
    id: u,
    onCommit: s ? E : null
  } : null, [l, u, E, s]);
  return /* @__PURE__ */ x.jsx(V9, {
    value: s ? null : A,
    _remotionCommitMetadata: N,
    children: n
  });
}), H9 = ({
  children: n,
  onlyRenderComposition: a,
  currentCompositionMetadata: i,
  initialCompositions: l,
  initialCanvasContent: u
}) => {
  const s = d.useRef(/* @__PURE__ */ new Set()), m = d.useRef(null), p = d.useRef(/* @__PURE__ */ new Map()), [h, y] = d.useState(null), [g] = d.useState(() => Pf({
    compositions: l.map((L, O) => ({
      ...L,
      order: O
    })),
    folders: []
  })), { compositions: v, folders: b } = rr(g.subscribe, g.getSnapshot, g.getSnapshot), [S, C] = d.useState(u), [E, A] = d.useState(null), N = d.useCallback((L) => {
    const O = s.current, k = p.current, V = new Set(g.getSnapshot().compositions.map((J) => J.id)), q = /* @__PURE__ */ new Map();
    for (const J of L.compositions) {
      const Y = `composition:${J.id}`;
      if (q.has(Y) || !O.has(Y) && V.has(J.id)) {
        y(new Error(`Multiple composition with id ${J.id} are registered.`));
        return;
      }
      q.set(Y, J);
    }
    for (const J of L.folders)
      q.set(`folder:${cf(J)}`, J);
    const X = new Set(q.keys()), G = new Map(L.orderIds.map((J, Y) => [J, Y]));
    s.current = X, p.current = q, g.setSnapshot((J) => {
      const Y = x0({
        current: J.compositions,
        entries: L.compositions,
        previousDescriptors: k,
        previousKeys: O,
        nextKeys: X,
        getKey: (re) => `composition:${re.id}`,
        order: G,
        orderProperty: "order"
      }), W = x0({
        current: J.folders,
        entries: L.folders,
        previousDescriptors: k,
        previousKeys: O,
        nextKeys: X,
        getKey: (re) => `folder:${cf(re)}`,
        order: G,
        orderProperty: "order"
      });
      return Y === J.compositions && W === J.folders ? J : { compositions: Y, folders: W };
    });
  }, [g]);
  d.useImperativeHandle($S, () => ({
    getCompositions: () => {
      var L;
      return (L = m.current) == null || L.call(m), g.getSnapshot().compositions;
    }
  }), [g]);
  const M = d.useMemo(() => ({
    setCanvasContent: C,
    setCurrentAssetMetadata: A,
    onlyRenderComposition: a
  }), [a]), T = d.useMemo(() => ({
    compositions: v,
    folders: b,
    currentCompositionMetadata: i,
    currentAssetMetadata: E,
    canvasContent: S
  }), [
    v,
    b,
    i,
    E,
    S
  ]), I = d.useRef(T);
  if (I.current = T, h !== null)
    throw h;
  return /* @__PURE__ */ x.jsx(GS, {
    ref: m,
    onSnapshot: N,
    children: /* @__PURE__ */ x.jsx(Hi.Provider, {
      value: T,
      children: /* @__PURE__ */ x.jsx(zf.Provider, {
        value: I,
        children: /* @__PURE__ */ x.jsx(hp.Provider, {
          value: M,
          children: n
        })
      })
    })
  });
}, U9 = e3(), T2 = Ww, B9 = (n, a, i) => new Proxy(n, {
  apply(l, u, s) {
    var p;
    const m = s[0];
    if (U9.includes(m)) {
      const [h, y, ...g] = s, v = a === null ? null : s[a], b = y == null ? void 0 : y[T2], S = !b && m === b6() && (y != null && y.controls) ? Zu(y.controls) : null;
      let C = b || S;
      if (!C)
        if (v && typeof v.fileName == "string" && typeof v.lineNumber == "number" && typeof v.columnNumber == "number")
          C = Jw({
            fileName: i(v.fileName),
            lineNumber: v.lineNumber,
            columnNumber: v.columnNumber - 1
          }, typeof v.__remotionCompiledSourceHash == "string" ? v.__remotionCompiledSourceHash : null);
        else {
          const { stackTraceLimit: A } = Error, N = typeof A == "number" && A > 2 && ((p = Object.getOwnPropertyDescriptor(Error, "stackTraceLimit")) == null ? void 0 : p.writable);
          let M;
          try {
            N && (Error.stackTraceLimit = 2), M = new Error();
          } finally {
            N && (Error.stackTraceLimit = A);
          }
          const T = M.stack;
          if (T) {
            const I = T.indexOf(`
`, T.startsWith(`Error
`) ? 6 : 0), L = I === -1 ? -1 : T.indexOf(`
`, I + 1);
            C = L === -1 ? T : T.slice(0, L);
          } else
            C = T;
        }
      const E = b ? { ...y } : {
        ...y ?? {},
        [T2]: C
      };
      return Reflect.apply(l, u, [h, E, ...g]);
    }
    return Reflect.apply(l, u, s);
  }
}), Uc = {}, q9 = (n) => {
  if (typeof document > "u")
    return () => {
    };
  if (Uc[n])
    return () => {
    };
  const a = document.head || document.getElementsByTagName("head")[0], i = document.createElement("style");
  return i.appendChild(document.createTextNode(n)), a.prepend(i), Uc[n] = i, () => {
    const l = Uc[n];
    l && (l.parentNode && l.parentNode.removeChild(l), delete Uc[n]);
  };
}, ku = "__remotion_objectfitcontain", $9 = (n, a) => n ? `
    ${n} * {
      box-sizing: border-box;
    }
    ${n} *:-webkit-full-screen {
      width: 100%;
      height: 100%;
    }
    ${n} .${ku} {
      object-fit: contain;
    }
  ` : `
    * {
      box-sizing: border-box;
    }
    body {
      margin: 0;
	    background-color: ${a};
    }
    .${ku} {
      object-fit: contain;
    }
    `, G9 = (n, a, i) => {
  const l = (u) => {
    dt.warn({ logLevel: a, tag: i }, "Failed to dispose media input:", u);
  };
  try {
    Promise.resolve(n.dispose()).catch(l);
  } catch (u) {
    l(u);
  }
}, Y9 = (n, a) => {
  const i = n.slice(1).map((u, s) => Math.hypot(u[0] - n[s][0], u[1] - n[s][1])), l = n.map(() => [0, 0]);
  if (a === "smooth" && n.length > 2) {
    for (let u = 0; u < 2; u++) {
      const s = i.map((h, y) => (n[y + 1][u] - n[y][u]) / h), m = new Array(n.length).fill(0), p = new Array(n.length).fill(0);
      for (let h = 1; h < n.length - 1; h++) {
        const y = 2 * (i[h - 1] + i[h]) - i[h - 1] * p[h - 1];
        p[h] = i[h] / y, m[h] = (6 * (s[h] - s[h - 1]) - i[h - 1] * m[h - 1]) / y;
      }
      for (let h = n.length - 2; h > 0; h--)
        m[h] -= p[h] * m[h + 1];
      for (let h = 0; h < n.length; h++)
        l[h][u] = h === 0 ? s[0] - i[0] * m[1] / 6 : s[h - 1] + i[h - 1] * (m[h - 1] + 2 * m[h]) / 6;
    }
    for (let u = 0; u < n.length; u++) {
      const s = 3 * Math.min(u === 0 ? 1 / 0 : (n[u][0] - n[u - 1][0]) / i[u - 1], u === n.length - 1 ? 1 / 0 : (n[u + 1][0] - n[u][0]) / i[u]);
      l[u][0] > s && (l[u][1] *= s / l[u][0]), l[u][0] = Math.max(0, Math.min(s, l[u][0]));
    }
  }
  return (u) => {
    if (u <= n[0][0])
      return n[0][1];
    if (u >= n[n.length - 1][0])
      return n[n.length - 1][1];
    const s = n.findIndex((M) => M[0] > u) - 1, m = n[s], p = n[s + 1];
    if (u === m[0])
      return m[1];
    if (a === "linear" || n.length === 2)
      return m[1] + (p[1] - m[1]) * ((u - m[0]) / (p[0] - m[0]));
    const h = i[s] / 3, y = m[0] + h * l[s][0], g = p[0] - h * l[s + 1][0];
    let v = 0, b = 1;
    for (let M = 0; M < 32; M++) {
      const T = (v + b) / 2, I = 1 - T;
      I ** 3 * m[0] + 3 * I ** 2 * T * y + 3 * I * T ** 2 * g + T ** 3 * p[0] < u ? v = T : b = T;
    }
    const S = (v + b) / 2, C = 1 - S, E = m[1] + h * l[s][1], A = p[1] - h * l[s + 1][1], N = C ** 3 * m[1] + 3 * C ** 2 * S * E + 3 * C * S ** 2 * A + S ** 3 * p[1];
    return Math.max(0, Math.min(1, N));
  };
}, YS = "__remotion-studio-container", K9 = () => document.getElementById(YS), X9 = pe.createContext(null), Wh = (n) => {
  n.disposed || (n.disposed = !0, n.values.clear(), n.dispose());
}, KS = () => {
  const n = /* @__PURE__ */ new Map();
  let a = !1;
  return {
    acquire: ({
      key: i,
      create: l
    }) => {
      if (a)
        throw new Error("Media resource manager has already been disposed");
      let u = n.get(i);
      if (!u) {
        const m = l();
        u = {
          resource: m.resource,
          dispose: m.dispose,
          refCount: 0,
          disposeGeneration: 0,
          disposed: !1,
          values: /* @__PURE__ */ new Map()
        }, n.set(i, u);
      }
      u.refCount++, u.disposeGeneration++;
      let s = !1;
      return {
        resource: u.resource,
        getOrCreateValue: (m, p) => {
          if (u.values.has(m))
            return u.values.get(m);
          const h = p();
          return u.values.set(m, h), h;
        },
        release: () => {
          if (s || (s = !0, u.refCount--, u.refCount !== 0))
            return;
          const m = ++u.disposeGeneration;
          queueMicrotask(() => {
            u.refCount !== 0 || u.disposeGeneration !== m || (n.get(i) === u && n.delete(i), Wh(u));
          });
        }
      };
    },
    invalidate: (i) => {
      const l = n.get(i);
      l && (n.delete(i), l.disposeGeneration++, l.refCount === 0 && Wh(l));
    },
    dispose: () => {
      if (a)
        return;
      a = !0;
      const i = Array.from(n.values());
      n.clear();
      let l = null;
      for (const u of i)
        try {
          Wh(u);
        } catch (s) {
          l ?? (l = s);
        }
      if (l !== null)
        throw l;
    }
  };
}, Q9 = ({
  src: n,
  credentials: a,
  requestInitFingerprint: i,
  revision: l
}) => JSON.stringify([
  "mediabunny-input",
  n,
  a,
  i,
  l
]), Z9 = "mediabunny-duration", W9 = KS(), J9 = d.createContext(!1), eT = null, Jh = [], tT = () => eT, nT = (n) => (Jh.push(n), () => {
  Jh = Jh.filter((a) => a !== n);
}), rT = ({
  children: n,
  numberOfAudioTags: a,
  logLevel: i,
  audioLatencyHint: l,
  previewSampleRate: u,
  videoEnabled: s,
  audioEnabled: m,
  frameState: p,
  _experimentalKeepAudioContextAlive: h
}) => {
  const y = d.useMemo(() => ({ logLevel: i, mountTime: Date.now() }), [i]);
  return /* @__PURE__ */ x.jsx(Bi.Provider, {
    value: y,
    children: /* @__PURE__ */ x.jsx(C6, {
      frameState: p,
      children: /* @__PURE__ */ x.jsx(H8, {
        videoEnabled: s,
        audioEnabled: m,
        children: /* @__PURE__ */ x.jsx(Pw, {
          children: /* @__PURE__ */ x.jsx(cS, {
            children: /* @__PURE__ */ x.jsx(R3, {
              children: /* @__PURE__ */ x.jsx(mS, {
                children: /* @__PURE__ */ x.jsx(SS, {
                  children: /* @__PURE__ */ x.jsx(hS, {
                    audioLatencyHint: l,
                    audioEnabled: m,
                    previewSampleRate: u,
                    _experimentalKeepAudioContextAlive: h,
                    children: /* @__PURE__ */ x.jsx(pS, {
                      numberOfAudioTags: a,
                      children: /* @__PURE__ */ x.jsx(Vw, {
                        children: n
                      })
                    })
                  })
                })
              })
            })
          })
        })
      })
    })
  });
}, aT = () => {
  const n = /* @__PURE__ */ new Map();
  let a = !1;
  return {
    getOrCreateResource: ({
      key: i,
      create: l
    }) => {
      if (a)
        throw new Error("Render resource manager has already been disposed");
      const u = n.get(i);
      if (u)
        return u.resource;
      const s = l();
      return n.set(i, s), s.resource;
    },
    dispose: () => {
      if (a)
        return;
      a = !0;
      const i = Array.from(n.values());
      n.clear();
      let l = null;
      for (const u of i)
        try {
          u.dispose();
        } catch (s) {
          l ?? (l = s);
        }
      if (l !== null)
        throw l;
    }
  };
}, iT = pe.createContext(null), oT = ({
  calculated: n,
  compositionId: a,
  compositionFps: i,
  compositionHeight: l,
  compositionWidth: u,
  compositionDurationInFrames: s
}) => {
  const m = `calculated by calculateMetadata() for the composition "${a}"`, p = `of the "<Composition />" component with the id "${a}"`, h = (n == null ? void 0 : n.width) ?? u ?? void 0;
  Li(h, "width", n != null && n.width ? m : p);
  const y = (n == null ? void 0 : n.height) ?? l ?? void 0;
  Li(y, "height", n != null && n.height ? m : p);
  const g = (n == null ? void 0 : n.fps) ?? i ?? null;
  Vu(g, n != null && n.fps ? m : p, !1);
  const v = (n == null ? void 0 : n.durationInFrames) ?? s ?? null;
  ti(v, {
    allowFloats: !1,
    component: `of the "<Composition />" component with the id "${a}"`
  });
  const b = n == null ? void 0 : n.defaultCodec;
  xw(b, m, "defaultCodec");
  const S = n == null ? void 0 : n.defaultOutName, C = n == null ? void 0 : n.defaultVideoImageFormat, E = n == null ? void 0 : n.defaultPixelFormat, A = n == null ? void 0 : n.defaultProResProfile, N = n == null ? void 0 : n.defaultSampleRate;
  return {
    width: h,
    height: y,
    fps: g,
    durationInFrames: v,
    defaultCodec: b,
    defaultOutName: S,
    defaultVideoImageFormat: C,
    defaultPixelFormat: E,
    defaultProResProfile: A,
    defaultSampleRate: N
  };
}, R2 = ({
  calculated: n,
  compositionDurationInFrames: a,
  compositionFps: i,
  compositionHeight: l,
  compositionId: u,
  compositionWidth: s,
  defaultProps: m,
  originalProps: p
}) => {
  const h = oT({
    calculated: n,
    compositionDurationInFrames: a,
    compositionFps: i,
    compositionHeight: l,
    compositionWidth: s,
    compositionId: u
  });
  return {
    metadataSource: {
      durationInFrames: (n == null ? void 0 : n.durationInFrames) === void 0 ? "composition" : "calculate-metadata",
      fps: (n == null ? void 0 : n.fps) === void 0 ? "composition" : "calculate-metadata",
      height: (n == null ? void 0 : n.height) === void 0 ? "composition" : "calculate-metadata",
      width: (n == null ? void 0 : n.width) === void 0 ? "composition" : "calculate-metadata"
    },
    videoConfig: {
      ...h,
      id: u,
      defaultProps: c0(m ?? {}),
      props: c0((n == null ? void 0 : n.props) ?? p),
      defaultCodec: h.defaultCodec ?? null,
      defaultOutName: h.defaultOutName ?? null,
      defaultVideoImageFormat: h.defaultVideoImageFormat ?? null,
      defaultPixelFormat: h.defaultPixelFormat ?? null,
      defaultProResProfile: h.defaultProResProfile ?? null,
      defaultSampleRate: h.defaultSampleRate ?? null
    }
  };
}, XS = ({
  calculateMetadata: n,
  signal: a,
  defaultProps: i,
  inputProps: l,
  compositionId: u,
  compositionDurationInFrames: s,
  compositionFps: m,
  compositionHeight: p,
  compositionWidth: h,
  schema: y
}) => {
  if (y && vr().isRendering) {
    const v = y.safeParse(l);
    if (!v.success) {
      const b = v.error.issues.map((C) => `  - ${C.path.length === 0 ? "(root)" : C.path.map(String).join(".")}: ${C.message}`).join(`
`), S = `The props of the composition "${u}" do not match its schema:
${b}`;
      dt.warn({ logLevel: window.remotion_logLevel ?? "info", tag: null }, `${S}
Rendering continues with these props. In Remotion 5.0, this will be an error.`);
    }
  }
  const g = n ? n({
    defaultProps: i,
    props: l,
    abortSignal: a,
    compositionId: u,
    isRendering: vr().isRendering
  }) : null;
  return g !== null && typeof g == "object" && "then" in g ? g.then((v) => R2({
    calculated: v,
    compositionDurationInFrames: s,
    compositionFps: m,
    compositionHeight: p,
    compositionWidth: h,
    compositionId: u,
    defaultProps: i,
    originalProps: l
  })) : R2({
    calculated: g,
    compositionDurationInFrames: s,
    compositionFps: m,
    compositionHeight: p,
    compositionWidth: h,
    compositionId: u,
    defaultProps: i,
    originalProps: l
  });
}, QS = (n) => {
  const a = XS(n);
  return typeof a == "object" && "then" in a ? a.then(({ videoConfig: i }) => i) : a.videoConfig;
}, lT = (n) => {
  try {
    return {
      type: "success",
      result: XS(n)
    };
  } catch (a) {
    return {
      type: "error",
      error: a
    };
  }
}, uT = (n) => {
  try {
    return {
      type: "success",
      result: QS(n)
    };
  } catch (a) {
    return {
      type: "error",
      error: a
    };
  }
}, sT = pe.createContext(() => {
}), cT = () => {
  if (vr().isRendering) {
    const n = window.remotion_envVariables;
    return n ? { ...JSON.parse(n), NODE_ENV: "production" } : {};
  }
  return {
    NODE_ENV: "production"
  };
}, fT = () => {
  const n = cT();
  window.process || (window.process = {}), window.process.env || (window.process.env = {}), Object.keys(n).forEach((a) => {
    window.process.env[a] = n[a];
  });
}, {
  freeze: ZM,
  layout: WM,
  ...dT
} = Ja, mT = {
  ...dT,
  ...rp
}, av = ({
  name: n = "Track",
  children: a,
  layout: i = "none",
  ...l
}) => {
  const [u] = d.useState(() => String(Math.random())), s = d.useMemo(() => ({ id: u, name: n }), [u, n]);
  return /* @__PURE__ */ x.jsx(Fi.Provider, {
    value: s,
    children: /* @__PURE__ */ x.jsx(Gf, {
      _remotionInternalDocumentationLink: "https://www.remotion.dev/docs/track",
      ...l,
      name: n,
      layout: i,
      _remotionInternalTimelineTrack: { role: "track", seriesOffset: null },
      children: a
    })
  });
}, hT = er({
  Component: (n) => /* @__PURE__ */ x.jsx(av, {
    ...n,
    layout: "none"
  }),
  componentName: "<Track>",
  componentIdentity: "dev.remotion.remotion.Track",
  schema: mT,
  supportsEffects: !1
});
Kt(hT);
var pT = pe.createContext(null), iv = ({
  ref: n,
  onVideoFrame: a
}) => {
  d.useEffect(() => {
    const { current: i } = n;
    if (!i || !a)
      return;
    let l = 0;
    const u = (s, m) => {
      n.current && (a(n.current, s, m), l = n.current.requestVideoFrameCallback(u));
    };
    if (a(i), !!i.requestVideoFrameCallback)
      return l = i.requestVideoFrameCallback(u), () => {
        l && i.cancelVideoFrameCallback(l);
      };
  }, [a, n]);
}, vT = ({
  onError: n,
  volume: a,
  playbackRate: i,
  src: l,
  muted: u,
  allowAmplificationDuringRender: s,
  transparent: m,
  toneMapped: p,
  toneFrequency: h,
  name: y,
  loopVolumeCurveBehavior: g,
  delayRenderRetries: v,
  delayRenderTimeoutInMilliseconds: b,
  onVideoFrame: S,
  crossOrigin: C,
  audioStreamIndex: E,
  preservePitch: A,
  ...N
}) => {
  const M = Yi(), T = Mn(), I = ml(g), L = Ui(), O = d.useContext(at), k = (O == null ? void 0 : O.playbackRate) ?? 1, V = d.useContext(li), { registerRenderAsset: q, unregisterRenderAsset: X } = d.useContext(Ki);
  if (!l)
    throw new TypeError("No `src` was passed to <OffthreadVideo>.");
  const G = d.useMemo(() => `offthreadvideo-${_f(l)}-${O == null ? void 0 : O.cumulatedFrom}-${O == null ? void 0 : O.relativeFrom}-${O == null ? void 0 : O.durationInFrames}`, [
    l,
    O == null ? void 0 : O.cumulatedFrom,
    O == null ? void 0 : O.relativeFrom,
    O == null ? void 0 : O.durationInFrames
  ]), J = hl({
    volume: a,
    frame: I,
    mediaVolume: 1
  });
  pl(J);
  const Y = Yf(), W = oi(), { shouldUseAudio: re } = vl({
    muted: u,
    volume: J,
    audioEnabled: Y
  });
  if (!L)
    throw new Error("No video config found");
  d.useEffect(() => {
    if (!l)
      throw new Error("No src passed");
    if (re)
      return q({
        type: "video",
        src: Fr(l),
        id: G,
        frame: M,
        volume: J,
        mediaFrame: V + (T - V) / k,
        playbackRate: i * k,
        toneFrequency: h,
        audioStartFrame: V,
        audioStreamIndex: E,
        preservePitch: A ?? !0
      }), () => X(G);
  }, [
    re,
    l,
    q,
    G,
    X,
    J,
    T,
    M,
    i,
    h,
    V,
    k,
    E,
    A
  ]);
  const $ = d.useMemo(() => sp({
    frame: T,
    playbackRate: i || 1,
    startFrom: V
  }) / L.fps, [T, V, i, L.fps]), D = d.useMemo(() => Cw({
    src: l,
    currentTime: $,
    transparent: m,
    toneMapped: p
  }), [p, $, l, m]), [z, U] = d.useState(null), { delayRender: ee, continueRender: oe, cancelRender: fe } = nr();
  d.useLayoutEffect(() => {
    if (U(null), !W)
      return;
    const H = [], P = new AbortController(), ne = ee(`Fetching ${D} from server`, {
      retries: v ?? void 0,
      timeoutInMilliseconds: b ?? void 0
    });
    return (async () => {
      try {
        const se = await fetch(D, {
          signal: P.signal,
          cache: "no-store"
        });
        if (se.status !== 200) {
          if (se.status === 500) {
            const ve = await se.json();
            if (ve.error) {
              const we = ve.error.replace(/^Error: /, "");
              throw new Error(we);
            }
          }
          throw new Error(`Server returned status ${se.status} while fetching ${D}`);
        }
        const ae = new Blob([await se.arrayBuffer()], {
          type: se.headers.get("Content-Type") ?? ""
        }), ce = URL.createObjectURL(ae);
        H.push(() => URL.revokeObjectURL(ce)), U({
          src: ce,
          handle: ne
        });
      } catch (se) {
        if (se.message.includes("aborted")) {
          oe(ne);
          return;
        }
        if (P.signal.aborted) {
          oe(ne);
          return;
        }
        se.message.includes("Failed to fetch") && (se = new Error(`Failed to fetch ${D}. This could be caused by Chrome rejecting the request because the disk space is low. Consider increasing the disk size of your environment.`, { cause: se })), n ? n(se) : fe(se);
      }
    })(), H.push(() => {
      P.signal.aborted || P.abort();
    }), () => {
      H.forEach((se) => se());
    };
  }, [
    D,
    W,
    v,
    b,
    n,
    oe,
    fe,
    ee
  ]);
  const ue = d.useCallback(() => {
    n ? n == null || n(new Error("Failed to load image with src " + z)) : fe("Failed to load image with src " + z);
  }, [z, n, fe]), _ = d.useMemo(() => [ku, N.className].filter(Pi).join(" "), [N.className]), j = d.useCallback((H) => {
    S && S(H);
  }, [S]);
  return !z || !W ? null : (oe(z.handle), /* @__PURE__ */ x.jsx(HS, {
    src: z.src,
    delayRenderRetries: v,
    delayRenderTimeoutInMilliseconds: b,
    onImageFrame: j,
    ...N,
    onError: ue,
    className: _
  }));
};
class Jo extends Error {
  constructor({ message: i, src: l }) {
    super(i);
    Ke(this, "src");
    this.name = "MediaPlaybackError", this.src = l;
  }
}
var gT = (n, a) => {
  const i = d.useContext(Qi);
  if (!i)
    throw new Error("SharedAudioContext not found");
  const l = d.useRef(null), u = d.useMemo(() => i.audioContext ? Kp({
    audioContext: i.audioContext,
    ref: l
  }) : null, [i.audioContext]), s = d.useCallback(() => u, [u]);
  (pe.useInsertionEffect ?? pe.useLayoutEffect)(() => bS.bind(null, (u == null ? void 0 : u.cleanup) ?? null), [u]);
  const {
    timelineId: p,
    userPreferredVolume: h,
    isMutedForPlayback: y,
    volume: g,
    muted: v,
    playbackRate: b,
    preservePitch: S,
    onlyWarnForMediaSeekingError: C,
    src: E,
    onDuration: A,
    acceptableTimeShift: N,
    acceptableTimeShiftInSeconds: M,
    toneFrequency: T,
    name: I,
    _remotionInternalNativeLoopPassed: L,
    _remotionInternalStack: O,
    style: k,
    pauseWhenBuffering: V,
    showInTimeline: q,
    loopVolumeCurveBehavior: X,
    onError: G,
    onAutoPlayError: J,
    onVideoFrame: Y,
    crossOrigin: W,
    delayRenderRetries: re,
    delayRenderTimeoutInMilliseconds: $,
    allowAmplificationDuringRender: D,
    useWebAudioApi: z,
    audioStreamIndex: U,
    ...ee
  } = n, { fps: oe, durationInFrames: fe } = An(), ue = d.useContext(at), _ = d.useContext(ki), j = gr(), H = Ku();
  if (typeof N < "u")
    throw new Error("acceptableTimeShift has been removed. Use acceptableTimeShiftInSeconds instead.");
  pl(h), ES({
    mediaRef: l,
    src: E,
    mediaType: "video",
    playbackRate: n.playbackRate ?? 1,
    preservePitch: S,
    onlyWarnForMediaSeekingError: C,
    acceptableTimeshift: M ?? null,
    isPremounting: !!(ue != null && ue.premounting),
    isPostmounting: !!(ue != null && ue.postmounting),
    pauseWhenBuffering: V,
    onAutoPlayError: J ?? null
  }), xS({
    id: p,
    isPostmounting: !!(ue != null && ue.postmounting),
    isPremounting: !!(ue != null && ue.premounting),
    mediaRef: l,
    mediaType: "video",
    onAutoPlayError: J ?? null
  }), gS({
    logLevel: j,
    mediaRef: l,
    volume: h,
    getSource: s,
    shouldUseWebAudioApi: z ?? !1
  });
  const P = ue ? ue.relativeFrom : 0, ne = fe + ((ue == null ? void 0 : ue.trimBefore) ?? 0), de = Xi(E), se = R7({
    actualSrc: de,
    actualFrom: P,
    duration: ne,
    fps: oe
  });
  d.useImperativeHandle(a, () => l.current, []), d.useState(() => cn({
    logLevel: j,
    message: `Mounting video with source = ${se}, v=${Su}, user agent=${typeof navigator > "u" ? "server" : navigator.userAgent}`,
    tag: "video",
    mountTime: H
  })), d.useEffect(() => {
    const { current: we } = l;
    if (!we)
      return;
    const xe = () => {
      var je;
      if (we.error) {
        if (console.error("Error occurred in video", we == null ? void 0 : we.error), G) {
          const Ce = new Jo({
            message: `Code ${we.error.code}: ${we.error.message}`,
            src: E
          });
          G(Ce);
          return;
        }
        throw new Jo({
          message: `The browser threw an error while playing the video ${E}: Code ${we.error.code} - ${(je = we == null ? void 0 : we.error) == null ? void 0 : je.message}. See https://remotion.dev/docs/media-playback-error for help. Pass an onError() prop to handle the error.`,
          src: E
        });
      } else {
        if (G) {
          const Ce = new Jo({
            message: `The browser threw an error while playing the video ${E}`,
            src: E
          });
          G(Ce);
          return;
        }
        throw new Jo({
          message: "The browser threw an error while playing the video",
          src: E
        });
      }
    };
    return we.addEventListener("error", xe, { once: !0 }), () => {
      we.removeEventListener("error", xe);
    };
  }, [G, E]), iv({ ref: l, onVideoFrame: Y }), yS(l, A, E, !1), d.useEffect(() => {
    const { current: we } = l;
    we && (ed() ? we.preload = "metadata" : we.preload = "auto");
  }, []);
  const ae = d.useMemo(() => ({
    ...k
  }), [k]), ce = Yp({
    crossOrigin: W ?? (_ === null ? void 0 : "anonymous"),
    requestsVideoFrame: !!Y,
    isClientSideRendering: !1
  });
  return /* @__PURE__ */ x.jsx("video", {
    ...ee,
    ref: l,
    muted: y,
    playsInline: !0,
    src: se,
    loop: L,
    style: ae,
    disableRemotePlayback: !0,
    crossOrigin: ce,
    controls: !1
  });
}, yT = d.forwardRef(gT), bT = (n, a) => {
  const {
    volume: i,
    muted: l,
    playbackRate: u,
    src: s,
    name: m,
    _remotionInternalStack: p,
    showInTimeline: h,
    loopVolumeCurveBehavior: y,
    onlyWarnForMediaSeekingError: g
  } = n, [v] = d.useState(() => String(Math.random())), b = d.useContext(at), { isStudio: S } = Ge(), [C] = Jp(), E = ml(y ?? "repeat"), A = hl({
    frame: E,
    volume: i,
    mediaVolume: C
  }), { isMutedForTimeline: N, isMutedForPlayback: M } = vl({
    muted: l ?? !1,
    volume: A,
    audioEnabled: !0
  }), T = d.useCallback(() => p ?? null, [p]), { automaticOutlineRef: I, registration: L } = Zp({
    mediaType: "video",
    src: s,
    playbackRate: u ?? 1,
    displayName: m ?? null,
    id: v,
    getStack: T,
    showInTimeline: h,
    premountDisplay: (b == null ? void 0 : b.premountDisplay) ?? null,
    postmountDisplay: (b == null ? void 0 : b.postmountDisplay) ?? null,
    loopDisplay: void 0,
    documentationLink: g ? "https://www.remotion.dev/docs/offthreadvideo" : "https://www.remotion.dev/docs/html5-video",
    muted: N
  }), O = d.useMemo(() => S || I || L !== null ? {
    type: "sequence",
    id: v,
    value: L,
    outlineChildrenRef: I
  } : null, [I, S, L, v]);
  return /* @__PURE__ */ x.jsx(Df, {
    value: null,
    _remotionCommitMetadata: O,
    children: /* @__PURE__ */ x.jsx($i, {
      children: /* @__PURE__ */ x.jsx(yT, {
        ...n,
        ref: a,
        timelineId: v,
        userPreferredVolume: A,
        isMutedForPlayback: M
      })
    })
  });
}, ov = d.forwardRef(bT), lv = (n) => {
  const {
    startFrom: a,
    endAt: i,
    trimBefore: l,
    trimAfter: u,
    durationInFrames: s,
    name: m,
    pauseWhenBuffering: p,
    _remotionInternalStack: h,
    showInTimeline: y,
    ...g
  } = n, v = Ge(), b = Hu(p);
  if (v.isClientSideRendering)
    throw new Error("<OffthreadVideo> is not supported in @remotion/web-renderer. Use <Video> from @remotion/media instead. See https://remotion.dev/docs/client-side-rendering/limitations");
  const S = d.useCallback(() => {
  }, []);
  if (typeof n.src != "string")
    throw new TypeError(`The \`<OffthreadVideo>\` tag requires a string for \`src\`, but got ${JSON.stringify(n.src)} instead.`);
  Wf({ startFrom: a, endAt: i, trimBefore: l, trimAfter: u }), s !== void 0 && ti(s, {
    component: "of the <OffthreadVideo /> component",
    allowFloats: !0
  });
  const { trimBeforeValue: C, trimAfterValue: E } = Jf({
    startFrom: a,
    endAt: i,
    trimBefore: l,
    trimAfter: u
  }), A = $p({
    durationInFrames: s,
    trimAfter: E,
    trimBefore: C
  });
  if (typeof C < "u" || typeof A < "u")
    return /* @__PURE__ */ x.jsx(li.Provider, {
      value: C ?? 0,
      children: /* @__PURE__ */ x.jsx(Nn, {
        layout: "none",
        from: 0 - (C ?? 0),
        showInTimeline: !1,
        durationInFrames: A === void 0 ? void 0 : (C ?? 0) + (A - (C ?? 0)) / (n.playbackRate ?? 1),
        name: m,
        children: /* @__PURE__ */ x.jsx(lv, {
          pauseWhenBuffering: b,
          ...g,
          trimAfter: void 0,
          durationInFrames: void 0,
          name: void 0,
          showInTimeline: y,
          trimBefore: void 0,
          _remotionInternalStack: void 0,
          startFrom: void 0,
          endAt: void 0
        })
      })
    });
  if (Zf(n, "Video"), v.isRendering)
    return /* @__PURE__ */ x.jsx(vT, {
      pauseWhenBuffering: b,
      ...g,
      trimAfter: void 0,
      durationInFrames: void 0,
      name: void 0,
      showInTimeline: y,
      trimBefore: void 0,
      _remotionInternalStack: void 0,
      startFrom: void 0,
      endAt: void 0
    });
  const {
    transparent: N,
    toneMapped: M,
    onAutoPlayError: T,
    onVideoFrame: I,
    crossOrigin: L,
    delayRenderRetries: O,
    delayRenderTimeoutInMilliseconds: k,
    ...V
  } = g;
  return /* @__PURE__ */ x.jsx(ov, {
    _remotionInternalStack: h ?? null,
    onDuration: S,
    onlyWarnForMediaSeekingError: !0,
    pauseWhenBuffering: b,
    showInTimeline: y ?? !0,
    onAutoPlayError: T ?? void 0,
    onVideoFrame: I ?? null,
    crossOrigin: L,
    ...V,
    _remotionInternalNativeLoopPassed: !1
  });
}, wT = ({
  src: n,
  acceptableTimeShiftInSeconds: a,
  allowAmplificationDuringRender: i,
  audioStreamIndex: l,
  crossOrigin: u,
  delayRenderRetries: s,
  delayRenderTimeoutInMilliseconds: m,
  loopVolumeCurveBehavior: p,
  muted: h,
  name: y,
  onAutoPlayError: g,
  onError: v,
  onVideoFrame: b,
  pauseWhenBuffering: S,
  playbackRate: C,
  preservePitch: E,
  showInTimeline: A,
  style: N,
  toneFrequency: M,
  toneMapped: T,
  transparent: I,
  trimAfter: L,
  durationInFrames: O,
  trimBefore: k,
  useWebAudioApi: V,
  volume: q,
  _remotionInternalNativeLoopPassed: X,
  endAt: G,
  _remotionInternalStack: J,
  startFrom: Y,
  imageFormat: W,
  ...re
}) => {
  if (W)
    throw new TypeError("The `<OffthreadVideo>` tag does no longer accept `imageFormat`. Use the `transparent` prop if you want to render a transparent video.");
  return /* @__PURE__ */ x.jsx(lv, {
    acceptableTimeShiftInSeconds: a,
    allowAmplificationDuringRender: i ?? !0,
    audioStreamIndex: l ?? 0,
    crossOrigin: u,
    delayRenderRetries: s,
    delayRenderTimeoutInMilliseconds: m,
    loopVolumeCurveBehavior: p ?? "repeat",
    muted: h ?? !1,
    name: y,
    onAutoPlayError: g ?? null,
    onError: v,
    onVideoFrame: b,
    pauseWhenBuffering: Hu(S),
    playbackRate: C ?? 1,
    preservePitch: E,
    toneFrequency: M ?? 1,
    showInTimeline: A ?? !0,
    src: n,
    _remotionInternalStack: J,
    startFrom: Y,
    _remotionInternalNativeLoopPassed: X ?? !1,
    endAt: G,
    style: N,
    toneMapped: T ?? !0,
    transparent: I ?? !1,
    trimAfter: L,
    durationInFrames: O,
    trimBefore: k,
    useWebAudioApi: V ?? !1,
    volume: q,
    ...re
  });
};
Kt(wT);
var ST = "remotion_staticFilesChanged";
function ET() {
  const n = pe.useContext(Xu), a = pe.useContext(Qu), i = pe.useContext(rs), l = pe.useContext(Hi), u = pe.useContext(Ff), s = pe.useContext(kr), m = pe.useContext(Rn), p = pe.useContext(at), h = pe.useContext(ua), y = pe.useContext(Fi), g = pe.useContext(ri), v = pe.useContext(Qf), b = pe.useContext(jf), S = pe.useContext(Ki), C = pe.useContext(ai), E = pe.useContext(Ju), A = pe.useContext(Wu), N = pe.useContext(zp), M = pe.useContext(cl), T = pe.useContext(Iu), I = pe.useContext(Lf), L = pe.useContext(qf), O = pe.useContext(ls), k = pe.useContext(Bi), V = pe.useContext(fl);
  return d.useMemo(() => ({
    cancelRenderContext: n,
    delayRenderContext: a,
    mediaEnabledContext: i,
    compositionManagerCtx: l,
    videoContext: u,
    timelineContext: s,
    setTimelineContext: m,
    sequenceContext: p,
    defaultPremountInSeconds: h,
    timelineTrackContext: y,
    canUseRemotionHooksContext: g,
    preloadContext: v,
    resolveCompositionContext: b,
    renderAssetManagerContext: S,
    sequenceManagerActionsContext: C,
    sequenceManagerRefContext: E,
    sequenceRegistryContext: A,
    sequenceRegistryScopeContext: N,
    sequenceRegistrationContext: M,
    disableSequenceRegistrationContext: T,
    remotionEnvironmentContext: I,
    visualModePropStatusesRefContext: L,
    bufferManagerContext: O,
    logLevelContext: k,
    effectPreviewContext: V
  }), [
    n,
    a,
    i,
    l,
    u,
    p,
    h,
    y,
    m,
    s,
    g,
    v,
    b,
    S,
    C,
    E,
    A,
    N,
    M,
    T,
    I,
    L,
    O,
    k,
    V
  ]);
}
var xT = Vi(zp.Provider), CT = ({
  contexts: n,
  children: a
}) => {
  const [i] = d.useState(() => String(Math.random())), [l, u] = d.useState(cp), s = d.useRef(!1), m = d.useRef(!1), p = d.useRef(!1), h = d.useRef(0), y = n.sequenceRegistryContext, g = n.sequenceRegistryScopeContext, v = d.useRef(y), b = (g == null ? void 0 : g.commitRegistrationRequested) === !0 && y !== null && l, S = d.useCallback((A, N) => {
    m.current && N.length > 0 || (s.current = !0, g == null || g.onCommitSequences(i, A, N));
  }, [g, i]);
  (typeof window > "u" ? pe.useEffect : pe.useLayoutEffect)(() => {
    if (g === null || typeof window > "u")
      return;
    const A = ++h.current;
    p.current = !1, v.current = y;
    const N = () => {
      m.current || (m.current = !0, queueMicrotask(() => {
        g.onCommitSequences(i, [], []), queueMicrotask(() => {
          p.current || u(!1);
        });
      }));
    };
    return window.addEventListener(ji, N), b && queueMicrotask(() => {
      h.current === A && !p.current && !s.current && N();
    }), () => {
      p.current = !0, window.removeEventListener(ji, N), queueMicrotask(() => {
        (v.current !== y || h.current === A && p.current) && g.onCommitSequences(i, [], []);
      });
    };
  }, [g, i, y, b]);
  const E = d.useMemo(() => ({
    type: "sequence-manager",
    id: i,
    onCommit: b ? S : null
  }), [b, S, i]);
  return /* @__PURE__ */ x.jsx(xT, {
    value: g,
    _remotionCommitMetadata: E,
    children: /* @__PURE__ */ x.jsx(ai.Provider, {
      value: n.sequenceManagerActionsContext,
      children: /* @__PURE__ */ x.jsx(Wu.Provider, {
        value: y,
        children: /* @__PURE__ */ x.jsx(Bf.Provider, {
          value: b,
          children: a
        })
      })
    })
  });
}, TT = (n) => {
  const { children: a, contexts: i } = n;
  return /* @__PURE__ */ x.jsx(Xu.Provider, {
    value: i.cancelRenderContext,
    children: /* @__PURE__ */ x.jsx(Qu.Provider, {
      value: i.delayRenderContext,
      children: /* @__PURE__ */ x.jsx(Bi.Provider, {
        value: i.logLevelContext,
        children: /* @__PURE__ */ x.jsx(ri.Provider, {
          value: i.canUseRemotionHooksContext,
          children: /* @__PURE__ */ x.jsx(Qf.Provider, {
            value: i.preloadContext,
            children: /* @__PURE__ */ x.jsx(Hi.Provider, {
              value: i.compositionManagerCtx,
              children: /* @__PURE__ */ x.jsx(Ju.Provider, {
                value: i.sequenceManagerRefContext,
                children: /* @__PURE__ */ x.jsx(Lf.Provider, {
                  value: i.remotionEnvironmentContext,
                  children: /* @__PURE__ */ x.jsx(cl.Provider, {
                    value: i.sequenceRegistrationContext,
                    children: /* @__PURE__ */ x.jsx(Iu.Provider, {
                      value: i.disableSequenceRegistrationContext,
                      children: /* @__PURE__ */ x.jsx(CT, {
                        contexts: i,
                        children: /* @__PURE__ */ x.jsx(qf.Provider, {
                          value: i.visualModePropStatusesRefContext,
                          children: /* @__PURE__ */ x.jsx(Ki.Provider, {
                            value: i.renderAssetManagerContext,
                            children: /* @__PURE__ */ x.jsx(jf.Provider, {
                              value: i.resolveCompositionContext,
                              children: /* @__PURE__ */ x.jsx(kr.Provider, {
                                value: i.timelineContext,
                                children: /* @__PURE__ */ x.jsx(Rn.Provider, {
                                  value: i.setTimelineContext,
                                  children: /* @__PURE__ */ x.jsx(at.Provider, {
                                    value: i.sequenceContext,
                                    children: /* @__PURE__ */ x.jsx(ls.Provider, {
                                      value: i.bufferManagerContext,
                                      children: /* @__PURE__ */ x.jsx(Fi.Provider, {
                                        value: i.timelineTrackContext,
                                        children: /* @__PURE__ */ x.jsx(ua.Provider, {
                                          value: i.defaultPremountInSeconds,
                                          children: /* @__PURE__ */ x.jsx(Ff.Provider, {
                                            value: i.videoContext,
                                            children: /* @__PURE__ */ x.jsx(rs.Provider, {
                                              value: i.mediaEnabledContext,
                                              children: /* @__PURE__ */ x.jsx(fl.Provider, {
                                                value: i.effectPreviewContext,
                                                children: /* @__PURE__ */ x.jsx(qi.Provider, {
                                                  value: !1,
                                                  children: a
                                                })
                                              })
                                            })
                                          })
                                        })
                                      })
                                    })
                                  })
                                })
                              })
                            })
                          })
                        })
                      })
                    })
                  })
                })
              })
            })
          })
        })
      })
    })
  });
}, RT = d.createRef(), ye = {
  MotionBlurContext: Y3,
  useMotionBlurCanvas: K3,
  useReleaseCanvas: Sf,
  getDelayRenderSuspendedTime: n6,
  suspendDelayRenderTimeout: r6,
  bufferingDiagnostics: pr,
  playbackDiagnostics: ju,
  registerMediabunnySink: I7,
  HtmlInCanvasFallback: NS,
  canPremountInHtmlInCanvas: AS,
  useHtmlInCanvasUnsupportedMessage: DS,
  OptimisticEffects: Zc,
  useOptimisticEffects: D3,
  OptimisticSequenceDeletion: gf,
  usePendingSequenceDeletions: Up,
  createElementSourceProxy: B9,
  CommittedMetadataProvider: Df,
  withCommittedMetadata: Vi,
  DefaultPremountContext: ua,
  evaluateSourceNumericValue: Za,
  evaluateSourcePropStatuses: qu,
  AbsoluteFillElement: Gu,
  MaxMediaCacheSizeContext: X9,
  disposeMediabunnyInput: G9,
  getMediabunnyInputResourceKey: Q9,
  globalMediaResourceManager: W9,
  makeMediaResourceManager: KS,
  MEDIABUNNY_DURATION_VALUE_KEY: Z9,
  makeRenderResourceManager: aT,
  RenderResourceManagerContext: iT,
  createRuntimeValueStore: _u,
  useUnsafeVideoConfig: Ui,
  useFrameForVolumeProp: ml,
  useTimelinePosition: Yi,
  useAbsoluteTimelinePosition: o3,
  useIsInsideFreeze: Np,
  useIsInsideNonPremountFreeze: Op,
  useMediaAudioState: vl,
  useEmitVideoFrame: iv,
  evaluateVolume: hl,
  getAbsoluteSrc: Fr,
  getAnimatedImageDurationInSeconds: oS,
  getAssetDisplayName: Qp,
  Timeline: g0,
  validateMediaTrimProps: Wf,
  validateMediaProps: Zf,
  resolveTrimProps: Jf,
  VideoForPreview: ov,
  CompositionManager: Hi,
  CompositionManagerRefContext: zf,
  CompositionSetters: hp,
  VisualModePropStatusesContext: y3,
  VisualModePropStatusesRefContext: qf,
  VisualModePropStatusesSubscriptionContext: jp,
  VisualModeBatchSettersContext: T3,
  VisualModeDragOverridesContext: w3,
  VisualModeDragOverridesRefContext: S3,
  VisualModeSettersContext: C3,
  SequenceManagerProvider: R3,
  SequenceManagerRefContext: Ju,
  SequenceRegistryContext: Wu,
  useActiveFromDragOverrideKeys: X6,
  useDragOverridesForNodePath: E3,
  useSequenceManagerSequences: P6,
  SequenceRegistrationContext: cl,
  DisableSequenceRegistrationProvider: V6,
  CommittedMetadataInternals: yC,
  SequenceOutlineInternals: Ip,
  SequenceOutlineContext: Dp,
  SequenceStackTracesUpdateContext: sT,
  baseSchema: ma,
  sequenceSchema: Ja,
  sequenceTimingSchema: rp,
  SequenceContent: $i,
  DEFAULT_SEQUENCE_ACTIVITY_LIMIT: ll,
  SequenceActivitySettingsContext: Hf,
  SequenceWithoutSchema: Gf,
  sequenceStyleSchema: aw,
  sequenceVisualStyleSchema: sx,
  sequencePremountSchema: fx,
  sequenceCropSchema: rw,
  textSchema: Uu,
  transformSchema: tr,
  premountSchema: tp,
  flattenActiveSchema: Vp,
  getFlatSchemaWithAllKeys: Hp,
  RemotionRootContexts: rT,
  CompositionManagerProvider: H9,
  CompositionRegistryProvider: GS,
  useVideo: ul,
  VideoProvider: Vw,
  getRoot: tT,
  useMediaVolumeState: Jp,
  usePlayerMutedState: TS,
  useMediaInTimeline: Zp,
  useLazyComponent: Yw,
  useLazyComponentWithOwner: m6,
  truthy: Pi,
  SequenceContext: at,
  TimelineTrackContext: Fi,
  TrackWithoutSchema: av,
  PremountContext: M3,
  usePremounting: Vr,
  resolveSequenceDuration: yr,
  useRemotionContexts: ET,
  RemotionContextProvider: TT,
  CSSUtils: Rw,
  setupEnvVariables: fT,
  MediaVolumeContext: nd,
  SetMediaVolumeContext: Wp,
  getRemotionEnvironment: vr,
  SharedAudioContext: Qi,
  SharedAudioContextProvider: hS,
  SharedAudioTagsContext: os,
  SharedAudioTagsContextProvider: pS,
  getAudioSyncAnchorTolerance: P9,
  invalidCompositionErrorMessage: p6,
  invalidFolderNameErrorMessage: RC,
  calculateMediaDuration: Kf,
  isCompositionIdValid: Xw,
  isFolderNameValid: jw,
  getPreviewDomElement: K9,
  compositionsRef: $S,
  portalNode: S0,
  setPortalNodeCurrentScale: DC,
  waitForRoot: nT,
  SetTimelineContext: Rn,
  CanUseRemotionHooksProvider: y0,
  CanUseRemotionHooks: ri,
  DisableInteractivityProvider: x8,
  EnableInteractivityProvider: C8,
  PrefetchProvider: cS,
  DurationsContextProvider: mS,
  IsPlayerContextProvider: NC,
  useIsPlayer: vp,
  EditorPropsProvider: Pw,
  EditorPropsContext: gp,
  usePreload: Xi,
  resolveVideoConfig: QS,
  resolveVideoConfigOrCatch: uT,
  resolveVideoConfigWithMetadataOrCatch: lT,
  ResolveCompositionContext: jf,
  useResolvedVideoConfig: yp,
  resolveCompositionsRef: FC,
  REMOTION_STUDIO_CONTAINER_ELEMENT: YS,
  RenderAssetManager: Ki,
  persistCurrentFrame: n3,
  usePlaybackRate: Mp,
  useTimelineContext: Gi,
  useTimelineSetFrameWithoutSeek: l3,
  isIosSafari: ed,
  WATCH_REMOTION_STATIC_FILES: ST,
  REACT_REFRESH_STARTED_EVENT: j3,
  REACT_REFRESH_FINISHED_EVENT: m8,
  addSequenceStackTraces: Kt,
  useMediaStartsAt: Xp,
  BufferingProvider: SS,
  BufferingContextReact: ls,
  getComponentsToAddStacksTo: e3,
  getSingleChildComponent: Nw,
  getStackForControls: Zu,
  makeOriginalSourceStack: Jw,
  parseOriginalSourceStack: E6,
  REMOTION_INTERNAL_STACK_PROP: Ww,
  setComponentIdentityResolver: SC,
  CurrentScaleContext: Hw,
  PixelDensityContext: pT,
  PreviewSizeContext: Uw,
  calculateScale: VC,
  validateRenderAsset: Sw,
  Log: dt,
  LogLevelContext: Bi,
  useLogLevel: gr,
  playbackLogging: cn,
  timeValueRef: jC,
  compositionSelectorRef: RT,
  RemotionEnvironmentContext: Lf,
  warnAboutTooHighVolume: pl,
  AudioForPreview: RS,
  OBJECTFIT_CONTAIN_CLASS_NAME: ku,
  InnerOffthreadVideo: lv,
  useBasicMediaInTimeline: wS,
  getInputPropsOverride: kw,
  setInputPropsOverride: IC,
  useVideoEnabled: oi,
  useAudioEnabled: Yf,
  useBuffering: Cp,
  TimelinePosition: g0,
  useTimelineSeek: t3,
  DelayRenderContextType: Qu,
  CancelRenderContext: Xu,
  useReportRenderError: sl,
  TimelineContext: kr,
  usePlaying: xp,
  PlaybackPitchContext: J9,
  PlaybackRateContext: Ep,
  AbsoluteTimeContext: Du,
  RenderAssetManagerProvider: u7,
  getEffectiveVisualModeValue: N3,
  CompositionRenderErrorContext: Dw,
  useEffectChainState: is,
  createEffectChainState: nS,
  cleanupEffectChainState: j0,
  runEffectChain: as,
  getEffectChainLink: X8,
  useMemoizedEffects: ns,
  getGpuDevice: eS,
  subscribeToEffectSource: a8,
  useMemoizedEffectDefinitions: ts,
  PreferredEffectBackendContext: aS,
  validatePreferredEffectBackend: up,
  createEffect: l7,
  EffectPreviewContext: fl,
  effectCanvasGeometries: Fu,
  captureEffectPreviewSnapshot: FS,
  createEffectImplementation: o7,
  createCurveSampler: Y9,
  createWebGLContextError: q8,
  createWebGL2ContextError: W3,
  computeEffectiveSchemaValuesDotNotation: k3,
  easingToFn: Cu,
  interpolateKeyframedStatus: es,
  prepareNumericKeyframedStatus: J6,
  setInterpolatePaths: W6,
  makeStaticDragOverride: v8,
  makeKeyframedDragOverride: g8,
  resolveDragOverrideValue: zu,
  getStaticDragOverrideValue: y8,
  OverrideIdsToNodePathsGettersContext: Pp,
  OverrideIdsToNodePathsSettersContext: n8,
  findPropsToDelete: lp,
  makeSequencePropsSubscriptionKey: rn,
  getPropStatusesCtx: f8,
  getEffectPropStatusesCtx: c8,
  hiddenField: Tf,
  durationInFramesField: Bu,
  freezeField: Nf,
  fromField: Mf,
  trimAfterField: mx,
  resolveSequenceCrop: _p,
  useCropStyle: ii
};
Object.assign(ye, { useSyncExternalStore: rr });
var ZS = (n) => pe.Children.toArray(n).reduce((i, l) => l.type === pe.Fragment ? i.concat(ZS(l.props.children)) : (i.push(l), i), []), MT = {
  durationInFrames: oa.baseSchema.durationInFrames,
  name: oa.sequenceSchema.name,
  hidden: oa.sequenceSchema.hidden,
  showInTimeline: oa.sequenceSchema.showInTimeline,
  freeze: oa.baseSchema.freeze,
  trimBefore: oa.sequenceSchema.trimBefore,
  playbackRate: oa.sequenceSchema.playbackRate,
  layout: oa.sequenceSchema.layout
}, AT = d.forwardRef(({ offset: n = 0, className: a = "", _remotionInternalRender: i = null, ...l }, u) => (wC(), i ? i({ ...l, offset: n, className: a || void 0 }, u) : /* @__PURE__ */ x.jsx(fp, {
  children: l.children
}))), WS = oa.withSchema({
  Component: AT,
  componentName: "<Series.Sequence>",
  componentIdentity: "dev.remotion.remotion.Series.Sequence",
  schema: MT,
  supportsEffects: !1
}), NT = Gf, M2 = ({
  durationInFrames: n,
  offset: a,
  index: i,
  childrenLength: l
}) => {
  const u = `index = ${i}, duration = ${n}`;
  (i !== l - 1 || n !== 1 / 0) && ti(n, {
    component: "of a <Series.Sequence /> component",
    allowFloats: !0
  });
  const s = a ?? 0;
  if (Number.isNaN(s))
    throw new TypeError(`The "offset" property of a <Series.Sequence /> must not be NaN, but got NaN (${u}).`);
  if (!Number.isFinite(s))
    throw new TypeError(`The "offset" property of a <Series.Sequence /> must be finite, but got ${s} (${u}).`);
  if (s % 1 !== 0)
    throw new TypeError(`The "offset" property of a <Series.Sequence /> must be finite, but got ${s} (${u}).`);
  return s;
}, OT = (n) => {
  const a = Up(), i = d.useMemo(() => {
    const l = ZS(n.children).filter((s) => !gf.isElementDeleted(s, a)), u = (s, m) => {
      if (s === l.length)
        return null;
      const h = l[s];
      if (typeof h == "string") {
        if (h.trim() === "")
          return u(s + 1, m);
        throw new TypeError(`The <Series /> component only accepts a list of <Series.Sequence /> components as its children, but you passed a string "${h}"`);
      }
      if (h.type !== WS)
        throw new TypeError(`The <Series /> component only accepts a list of <Series.Sequence /> components as its children, but got ${h} instead`);
      const y = h;
      return M2({
        durationInFrames: y.props.durationInFrames,
        offset: y.props.offset,
        index: s,
        childrenLength: l.length
      }), pe.cloneElement(y, {
        _remotionInternalRender: (g, v) => {
          const b = g.durationInFrames, S = b / (g.playbackRate ?? 1);
          if (g.loop)
            throw new Error("<Series.Sequence> does not accept `loop`. Put a looping <Sequence> inside the <Series.Sequence> instead.");
          const {
            durationInFrames: C,
            children: E,
            offset: A,
            controls: N,
            from: M,
            name: T,
            ...I
          } = g, L = M2({
            durationInFrames: b,
            offset: A,
            index: s,
            childrenLength: l.length
          }), O = m + L, k = m + S + L;
          return /* @__PURE__ */ x.jsxs(x.Fragment, {
            children: [
              /* @__PURE__ */ x.jsx(NT, {
                ref: v,
                name: T || "<Series.Sequence>",
                _remotionInternalDocumentationLink: "https://www.remotion.dev/docs/series",
                controls: N ?? void 0,
                from: O,
                durationInFrames: b,
                ...I,
                _remotionInternalTimelineTrack: {
                  role: "clip",
                  seriesOffset: L
                },
                children: /* @__PURE__ */ x.jsx(fp, {
                  children: E
                })
              }),
              u(s + 1, k)
            ]
          });
        }
      });
    };
    return u(0, 0);
  }, [n.children, a]);
  return /* @__PURE__ */ x.jsx(av, {
    layout: "none",
    _remotionInternalDocumentationLink: "https://www.remotion.dev/docs/series",
    ...n,
    name: n.name ?? "<Series>",
    children: /* @__PURE__ */ x.jsx(bC, {
      children: i
    })
  });
}, _T = Object.assign(er({
  Component: OT,
  componentName: "<Series>",
  componentIdentity: "dev.remotion.remotion.Series",
  schema: {
    ...gx,
    ...rp
  },
  supportsEffects: !1
}), {
  Sequence: WS
});
Kt(_T);
var DT = (n) => {
  const a = {
    ...n,
    durationInFrames: 1,
    fps: 1
  };
  return pe.createElement(ff, a);
};
Kt(DT);
var A2 = (n) => Math.round(n * 1e5) / 1e5, e0 = ({
  element: n,
  desiredTime: a,
  logLevel: i,
  mountTime: l
}) => {
  if (bf(n.currentTime, a))
    return {
      wait: Promise.resolve(a),
      cancel: () => {
      }
    };
  let u, s = null;
  const m = new Promise((h) => {
    u = n.requestVideoFrameCallback((y, g) => {
      const v = g.expectedDisplayTime - y;
      if (v <= 0) {
        h(g.mediaTime);
        return;
      }
      setTimeout(() => {
        h(g.mediaTime);
      }, v + 150);
    });
  }), p = new Promise((h) => {
    const y = () => {
      h();
    };
    n.addEventListener("seeked", y, {
      once: !0
    }), s = () => {
      n.removeEventListener("seeked", y);
    };
  });
  return af({
    logLevel: i,
    mediaRef: n,
    time: a,
    why: "Seeking during rendering",
    mountTime: l
  }), {
    wait: Promise.all([m, p]).then(([h]) => h),
    cancel: () => {
      s == null || s(), n.cancelVideoFrameCallback(u);
    }
  };
}, IT = ({
  element: n,
  desiredTime: a,
  fps: i,
  logLevel: l,
  mountTime: u
}) => {
  const s = 1 / i / 2;
  let m = () => {
  };
  return Number.isFinite(n.duration) && n.currentTime >= n.duration && a >= n.duration ? {
    prom: Promise.resolve(),
    cancel: () => {
    }
  } : {
    prom: new Promise((h, y) => {
      const g = e0({
        element: n,
        desiredTime: a + s,
        logLevel: l,
        mountTime: u
      });
      g.wait.then((v) => {
        if (Math.abs(a - v) <= s)
          return h();
        const S = a > v ? 1 : -1, C = e0({
          element: n,
          desiredTime: v + s * S,
          logLevel: l,
          mountTime: u
        });
        m = C.cancel, C.wait.then((E) => {
          const A = Math.abs(a - E);
          if (A2(A) <= A2(s))
            return h();
          const N = e0({
            element: n,
            desiredTime: a + s,
            logLevel: l,
            mountTime: u
          });
          return m = N.cancel, N.wait.then(() => {
            h();
          }).catch((M) => {
            y(M);
          });
        }).catch((E) => {
          y(E);
        });
      }), m = g.cancel;
    }),
    cancel: () => {
      m();
    }
  };
}, zT = ({
  onError: n,
  volume: a,
  allowAmplificationDuringRender: i,
  playbackRate: l,
  onDuration: u,
  toneFrequency: s,
  name: m,
  acceptableTimeShiftInSeconds: p,
  delayRenderRetries: h,
  delayRenderTimeoutInMilliseconds: y,
  loopVolumeCurveBehavior: g,
  audioStreamIndex: v,
  onVideoFrame: b,
  preservePitch: S,
  crossOrigin: C,
  ...E
}, A) => {
  const N = Yi(), M = Mn(), T = ml(g ?? "repeat"), I = Ui(), L = d.useRef(null), O = d.useContext(at), k = d.useContext(ki), V = (O == null ? void 0 : O.playbackRate) ?? 1, q = d.useContext(li), X = Ge(), G = gr(), J = Ku(), { delayRender: Y, continueRender: W } = nr(), { registerRenderAsset: re, unregisterRenderAsset: $ } = d.useContext(Ki), D = d.useMemo(() => `video-${_f(E.src ?? "")}-${O == null ? void 0 : O.cumulatedFrom}-${O == null ? void 0 : O.relativeFrom}-${O == null ? void 0 : O.durationInFrames}`, [
    E.src,
    O == null ? void 0 : O.cumulatedFrom,
    O == null ? void 0 : O.relativeFrom,
    O == null ? void 0 : O.durationInFrames
  ]), z = hl({
    volume: a,
    frame: T,
    mediaVolume: 1
  });
  pl(z);
  const U = Yf(), ee = oi(), { shouldUseAudio: oe } = vl({
    muted: E.muted ?? !1,
    volume: z,
    audioEnabled: U
  });
  if (!I)
    throw new Error("No video config found");
  d.useEffect(() => {
    if (!E.src)
      throw new Error("No src passed");
    if (oe)
      return re({
        type: "video",
        src: Fr(E.src),
        id: D,
        frame: N,
        volume: z,
        mediaFrame: q + (M - q) / V,
        playbackRate: (l ?? 1) * V,
        toneFrequency: s ?? 1,
        audioStartFrame: q,
        audioStreamIndex: v ?? 0,
        preservePitch: S ?? !0
      }), () => $(D);
  }, [
    oe,
    E.src,
    re,
    D,
    $,
    z,
    M,
    N,
    l,
    s,
    q,
    V,
    v,
    S
  ]), d.useImperativeHandle(A, () => L.current, []), iv({
    ref: L,
    onVideoFrame: ee ? b : null
  }), d.useEffect(() => {
    var de, se;
    if (!ee)
      return;
    const { current: ue } = L;
    if (!ue)
      return;
    const _ = Ew({
      frame: M,
      playbackRate: l || 1,
      startFrom: q,
      fps: I.fps
    }), j = Y(`Rendering <Html5Video /> with src="${E.src}" at time ${_}`, {
      retries: h ?? void 0,
      timeoutInMilliseconds: y ?? void 0
    });
    if (((se = (de = window.process) == null ? void 0 : de.env) == null ? void 0 : se.NODE_ENV) === "test") {
      W(j);
      return;
    }
    if (bf(ue.currentTime, _)) {
      if (ue.readyState >= 2) {
        W(j);
        return;
      }
      const ae = () => {
        W(j);
      };
      return ue.addEventListener("loadeddata", ae, { once: !0 }), () => {
        ue.removeEventListener("loadeddata", ae);
      };
    }
    const H = () => {
      W(j);
    }, P = IT({
      element: ue,
      desiredTime: _,
      fps: I.fps,
      logLevel: G,
      mountTime: J
    });
    P.prom.then(() => {
      W(j);
    }), ue.addEventListener("ended", H, { once: !0 });
    const ne = () => {
      var ae;
      if (ue != null && ue.error) {
        if (console.error("Error occurred in video", ue == null ? void 0 : ue.error), n)
          return;
        throw new Jo({
          message: `The browser threw an error while playing the video ${E.src}: Code ${ue.error.code} - ${(ae = ue == null ? void 0 : ue.error) == null ? void 0 : ae.message}. See https://remotion.dev/docs/media-playback-error for help. Pass an onError() prop to handle the error.`,
          src: E.src
        });
      } else
        throw new Jo({
          message: "The browser threw an error",
          src: E.src
        });
    };
    return ue.addEventListener("error", ne, { once: !0 }), () => {
      P.cancel(), ue.removeEventListener("ended", H), ue.removeEventListener("error", ne), W(j);
    };
  }, [
    ee,
    T,
    E.src,
    l,
    I.fps,
    M,
    q,
    n,
    h,
    y,
    G,
    J,
    W,
    Y
  ]);
  const { src: fe } = E;
  return X.isRendering && d.useLayoutEffect(() => {
    var H, P;
    if (((P = (H = window.process) == null ? void 0 : H.env) == null ? void 0 : P.NODE_ENV) === "test" || !ee && !oe)
      return;
    const ue = Y("Loading <Html5Video> duration with src=" + fe, {
      retries: h ?? void 0,
      timeoutInMilliseconds: y ?? void 0
    }), { current: _ } = L, j = () => {
      _ != null && _.duration && u(fe, _.duration), W(ue);
    };
    return _ != null && _.duration ? (u(fe, _.duration), W(ue)) : _ == null || _.addEventListener("loadedmetadata", j, { once: !0 }), () => {
      _ == null || _.removeEventListener("loadedmetadata", j), W(ue);
    };
  }, [
    fe,
    ee,
    oe,
    u,
    h,
    y,
    W,
    Y
  ]), /* @__PURE__ */ x.jsx("video", {
    ref: L,
    disableRemotePlayback: !0,
    ...E,
    crossOrigin: C ?? (k === null ? void 0 : "anonymous")
  });
}, LT = d.forwardRef(zT), jT = (n, a) => {
  const {
    startFrom: i,
    endAt: l,
    trimBefore: u,
    trimAfter: s,
    durationInFrames: m,
    name: p,
    pauseWhenBuffering: h,
    _remotionInternalStack: y,
    _remotionInternalNativeLoopPassed: g,
    showInTimeline: v,
    onAutoPlayError: b,
    onVideoFrame: S,
    ...C
  } = n, { loop: E, ...A } = n, { fps: N } = An(), M = Ge(), T = Hu(h);
  if (M.isClientSideRendering)
    throw new Error("<Html5Video> is not supported in @remotion/web-renderer. Use <Video> from @remotion/media instead. See https://remotion.dev/docs/client-side-rendering/limitations");
  const { durations: I, setDurations: L } = d.useContext(Gp);
  if (typeof a == "string")
    throw new Error("string refs are not supported");
  if (typeof n.src != "string")
    throw new TypeError(`The \`<Html5Video>\` tag requires a string for \`src\`, but got ${JSON.stringify(n.src)} instead.`);
  const O = Xi(n.src), k = d.useMemo(() => dS.bind(null, L), [L]), V = I[Fr(O)] ?? I[Fr(n.src)];
  Wf({ startFrom: i, endAt: l, trimBefore: u, trimAfter: s }), m !== void 0 && ti(m, {
    component: "of the <Html5Video /> component",
    allowFloats: !0
  });
  const { trimBeforeValue: q, trimAfterValue: X } = Jf({
    startFrom: i,
    endAt: l,
    trimBefore: u,
    trimAfter: s
  }), G = $p({
    durationInFrames: m,
    trimAfter: X,
    trimBefore: q
  }), J = G ?? (V === void 0 ? void 0 : V * N);
  return E && J !== void 0 ? Number.isFinite(J) ? /* @__PURE__ */ x.jsx(Xf, {
    durationInFrames: Kf({
      trimAfter: G,
      mediaDurationInFrames: J,
      playbackRate: n.playbackRate ?? 1,
      trimBefore: q
    }),
    layout: "none",
    name: p,
    showInTimeline: !1,
    children: /* @__PURE__ */ x.jsx(lf, {
      ...A,
      ref: a,
      _remotionInternalStack: y,
      _remotionInternalNativeLoopPassed: !0
    })
  }) : /* @__PURE__ */ x.jsx(lf, {
    ...A,
    ref: a,
    _remotionInternalStack: y,
    _remotionInternalNativeLoopPassed: !0
  }) : typeof q < "u" || typeof G < "u" ? /* @__PURE__ */ x.jsx(li.Provider, {
    value: q ?? 0,
    children: /* @__PURE__ */ x.jsx(Nn, {
      layout: "none",
      from: 0 - (q ?? 0),
      showInTimeline: !1,
      durationInFrames: G === void 0 ? void 0 : (q ?? 0) + (G - (q ?? 0)) / (n.playbackRate ?? 1),
      name: p,
      children: /* @__PURE__ */ x.jsx(lf, {
        pauseWhenBuffering: T,
        onVideoFrame: S,
        ...C,
        ref: a,
        showInTimeline: v,
        _remotionInternalStack: y
      })
    })
  }) : (Zf({
    playbackRate: n.playbackRate,
    preservePitch: n.preservePitch,
    volume: n.volume
  }, "Html5Video"), M.isRendering ? /* @__PURE__ */ x.jsx(LT, {
    onDuration: k,
    onVideoFrame: S ?? null,
    ...C,
    ref: a
  }) : /* @__PURE__ */ x.jsx(ov, {
    onlyWarnForMediaSeekingError: !1,
    ...C,
    ref: a,
    onVideoFrame: S ?? null,
    pauseWhenBuffering: T,
    onDuration: k,
    _remotionInternalStack: y ?? null,
    _remotionInternalNativeLoopPassed: g ?? !1,
    showInTimeline: v ?? !0,
    onAutoPlayError: b ?? void 0
  }));
}, lf = d.forwardRef(jT);
Kt(lf);
x6();
var FT = {}, kT = new Proxy(FT, {
  get(n, a) {
    return a === "Bundling" || a === "Rendering" || a === "Log" || a === "Puppeteer" || a === "Output" ? kT : () => {
      console.warn("⚠️  The CLI configuration has been extracted from Remotion Core."), console.warn("Update the import from the config file:"), console.warn(), console.warn("- Delete:"), console.warn('import {Config} from "remotion";'), console.warn("+ Replace:"), console.warn('import {Config} from "@remotion/cli/config";'), console.warn(), console.warn("For more information, see https://www.remotion.dev/docs/4-0-migration."), process.exit(1);
    };
  }
});
Nn.displayName = "Sequence";
Kt(Nn);
y6(Nn);
Kt(ff);
Kt(AC);
if (typeof d.createContext != "function") {
  const n = [
    'Remotion requires React.createContext, but it is "undefined".',
    'If you are in a React Server Component, turn it into a client component by adding "use client" at the top of the file.',
    "",
    "Before:",
    '  import {Player} from "@remotion/player";',
    "",
    "After:",
    '  "use client";',
    '  import {Player} from "@remotion/player";'
  ];
  throw new Error(n.join(`
`));
}
var on = 25, H0 = 16, PT = () => /* @__PURE__ */ x.jsx("svg", {
  width: on,
  height: on,
  viewBox: "0 0 25 25",
  fill: "none",
  children: /* @__PURE__ */ x.jsx("path", {
    d: "M8 6.375C7.40904 8.17576 7.06921 10.2486 7.01438 12.3871C6.95955 14.5255 7.19163 16.6547 7.6875 18.5625C9.95364 18.2995 12.116 17.6164 14.009 16.5655C15.902 15.5147 17.4755 14.124 18.6088 12.5C17.5158 10.8949 15.9949 9.51103 14.1585 8.45082C12.3222 7.3906 10.2174 6.68116 8 6.375Z",
    fill: "white",
    stroke: "white",
    strokeWidth: "6.25",
    strokeLinejoin: "round"
  })
}), VT = () => /* @__PURE__ */ x.jsxs("svg", {
  viewBox: "0 0 100 100",
  width: on,
  height: on,
  children: [
    /* @__PURE__ */ x.jsx("rect", {
      x: "25",
      y: "20",
      width: "20",
      height: "60",
      fill: "#fff",
      ry: "5",
      rx: "5"
    }),
    /* @__PURE__ */ x.jsx("rect", {
      x: "55",
      y: "20",
      width: "20",
      height: "60",
      fill: "#fff",
      ry: "5",
      rx: "5"
    })
  ]
}), HT = ({
  isFullscreen: n
}) => {
  const l = n ? 0 : 3, u = n ? 6 * 1.6 : 6 / 2, s = n ? 6 * 1.6 : 12;
  return /* @__PURE__ */ x.jsxs("svg", {
    viewBox: "0 0 32 32",
    height: H0,
    width: H0,
    children: [
      /* @__PURE__ */ x.jsx("path", {
        d: `
				M ${l} ${s}
				L ${u} ${u}
				L ${s} ${l}
				`,
        stroke: "#fff",
        strokeWidth: 6,
        fill: "none"
      }),
      /* @__PURE__ */ x.jsx("path", {
        d: `
				M ${32 - l} ${s}
				L ${32 - u} ${u}
				L ${32 - s} ${l}
				`,
        stroke: "#fff",
        strokeWidth: 6,
        fill: "none"
      }),
      /* @__PURE__ */ x.jsx("path", {
        d: `
				M ${l} ${32 - s}
				L ${u} ${32 - u}
				L ${s} ${32 - l}
				`,
        stroke: "#fff",
        strokeWidth: 6,
        fill: "none"
      }),
      /* @__PURE__ */ x.jsx("path", {
        d: `
				M ${32 - l} ${32 - s}
				L ${32 - u} ${32 - u}
				L ${32 - s} ${32 - l}
				`,
        stroke: "#fff",
        strokeWidth: 6,
        fill: "none"
      })
    ]
  });
}, UT = () => /* @__PURE__ */ x.jsx("svg", {
  width: on,
  height: on,
  viewBox: "0 0 24 24",
  children: /* @__PURE__ */ x.jsx("path", {
    d: "M3.63 3.63a.996.996 0 000 1.41L7.29 8.7 7 9H4c-.55 0-1 .45-1 1v4c0 .55.45 1 1 1h3l3.29 3.29c.63.63 1.71.18 1.71-.71v-4.17l4.18 4.18c-.49.37-1.02.68-1.6.91-.36.15-.58.53-.58.92 0 .72.73 1.18 1.39.91.8-.33 1.55-.77 2.22-1.31l1.34 1.34a.996.996 0 101.41-1.41L5.05 3.63c-.39-.39-1.02-.39-1.42 0zM19 12c0 .82-.15 1.61-.41 2.34l1.53 1.53c.56-1.17.88-2.48.88-3.87 0-3.83-2.4-7.11-5.78-8.4-.59-.23-1.22.23-1.22.86v.19c0 .38.25.71.61.85C17.18 6.54 19 9.06 19 12zm-8.71-6.29l-.17.17L12 7.76V6.41c0-.89-1.08-1.33-1.71-.7zM16.5 12A4.5 4.5 0 0014 7.97v1.79l2.48 2.48c.01-.08.02-.16.02-.24z",
    fill: "#fff"
  })
}), BT = () => /* @__PURE__ */ x.jsx("svg", {
  width: on,
  height: on,
  viewBox: "0 0 24 24",
  children: /* @__PURE__ */ x.jsx("path", {
    d: "M3 10v4c0 .55.45 1 1 1h3l3.29 3.29c.63.63 1.71.18 1.71-.71V6.41c0-.89-1.08-1.34-1.71-.71L7 9H4c-.55 0-1 .45-1 1zm13.5 2A4.5 4.5 0 0014 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 4.45v.2c0 .38.25.71.6.85C17.18 6.53 19 9.06 19 12s-1.82 5.47-4.4 6.5c-.36.14-.6.47-.6.85v.2c0 .63.63 1.07 1.21.85C18.6 19.11 21 15.84 21 12s-2.4-7.11-5.79-8.4c-.58-.23-1.21.22-1.21.85z",
    fill: "#fff"
  })
}), N2 = "__remotion_buffering_indicator", O2 = "__remotion_buffering_animation", qT = {
  width: on,
  height: on,
  overflow: "hidden",
  lineHeight: "normal",
  fontSize: "inherit"
}, $T = {
  width: 14,
  height: 14,
  overflow: "hidden",
  lineHeight: "normal",
  fontSize: "inherit"
}, GT = ({ type: n, color: a = "white" }) => {
  const i = n === "player" ? qT : $T;
  return /* @__PURE__ */ x.jsxs(x.Fragment, {
    children: [
      /* @__PURE__ */ x.jsx("style", {
        type: "text/css",
        children: `
				@keyframes ${O2} {
          0% {
            rotate: 0deg;
          }
          100% {
            rotate: 360deg;
          }
        }
        
        .${N2} {
            animation: ${O2} 1s linear infinite;
        }        
			`
      }),
      /* @__PURE__ */ x.jsx("div", {
        style: i,
        children: /* @__PURE__ */ x.jsx("svg", {
          viewBox: n === "player" ? "0 0 22 22" : "0 0 18 18",
          style: i,
          className: N2,
          children: /* @__PURE__ */ x.jsx("path", {
            d: n === "player" ? "M 11 4 A 7 7 0 0 1 15.1145 16.66312" : "M 9 2 A 7 7 0 0 1 13.1145 14.66312",
            stroke: a,
            strokeLinecap: "round",
            fill: "none",
            strokeWidth: 3
          })
        })
      })
    ]
  });
}, YT = ({
  currentSize: n,
  width: a,
  height: i,
  compositionWidth: l,
  compositionHeight: u
}) => a !== void 0 && i === void 0 ? {
  aspectRatio: [l, u].join("/")
} : i !== void 0 && a === void 0 ? {
  aspectRatio: [l, u].join("/")
} : n ? {
  width: l,
  height: u
} : {
  width: l,
  height: u
}, JS = ({
  previewSize: n,
  compositionWidth: a,
  compositionHeight: i,
  canvasSize: l
}) => {
  const u = ye.calculateScale({
    canvasSize: l,
    compositionHeight: i,
    compositionWidth: a,
    previewSize: n
  }), s = 0 - (1 - u) / 2, m = s * a, p = s * i, h = a * u, y = i * u, g = l.width / 2 - h / 2, v = l.height / 2 - y / 2;
  return {
    centerX: g,
    centerY: v,
    xCorrection: m,
    yCorrection: p,
    scale: u
  };
}, e4 = ({
  config: n,
  style: a,
  canvasSize: i,
  overflowVisible: l,
  layout: u
}) => n ? {
  position: "relative",
  overflow: l ? "visible" : "hidden",
  ...YT({
    compositionHeight: n.height,
    compositionWidth: n.width,
    currentSize: i,
    height: a == null ? void 0 : a.height,
    width: a == null ? void 0 : a.width
  }),
  opacity: u ? 1 : 0,
  ...a
} : {}, t4 = ({
  config: n,
  layout: a,
  scale: i,
  overflowVisible: l
}) => n ? a ? {
  position: "absolute",
  width: n.width,
  height: n.height,
  display: "flex",
  transform: `scale(${i})`,
  marginLeft: a.xCorrection,
  marginTop: a.yCorrection,
  overflow: l ? "visible" : "hidden"
} : {
  position: "absolute",
  width: n.width,
  height: n.height,
  display: "flex",
  transform: `scale(${i})`,
  overflow: l ? "visible" : "hidden"
} : {}, n4 = ({
  layout: n,
  scale: a,
  config: i,
  overflowVisible: l
}) => {
  if (!i)
    return {};
  if (!n)
    return {
      width: i.width * a,
      height: i.height * a,
      display: "flex",
      flexDirection: "column",
      position: "absolute",
      overflow: l ? "visible" : "hidden"
    };
  const { centerX: u, centerY: s } = n;
  return {
    width: i.width * a,
    height: i.height * a,
    display: "flex",
    flexDirection: "column",
    position: "absolute",
    left: u,
    top: s,
    overflow: l ? "visible" : "hidden"
  };
}, _2 = d.createContext(null), KT = d.createContext(null), r4 = pe.createContext(void 0), a4 = pe.createContext(void 0);
class XT {
  constructor() {
    Ke(this, "listeners", {
      ended: [],
      error: [],
      pause: [],
      play: [],
      ratechange: [],
      scalechange: [],
      seeked: [],
      timeupdate: [],
      frameupdate: [],
      fullscreenchange: [],
      volumechange: [],
      mutechange: [],
      waiting: [],
      resume: []
    });
    Ke(this, "dispatchSeek", (a) => {
      this.dispatchEvent("seeked", {
        frame: a
      });
    });
    Ke(this, "dispatchVolumeChange", (a) => {
      this.dispatchEvent("volumechange", {
        volume: a
      });
    });
    Ke(this, "dispatchPause", () => {
      this.dispatchEvent("pause", void 0);
    });
    Ke(this, "dispatchPlay", () => {
      this.dispatchEvent("play", void 0);
    });
    Ke(this, "dispatchEnded", () => {
      this.dispatchEvent("ended", void 0);
    });
    Ke(this, "dispatchRateChange", (a) => {
      this.dispatchEvent("ratechange", {
        playbackRate: a
      });
    });
    Ke(this, "dispatchScaleChange", (a) => {
      this.dispatchEvent("scalechange", {
        scale: a
      });
    });
    Ke(this, "dispatchError", (a) => {
      this.dispatchEvent("error", {
        error: a
      });
    });
    Ke(this, "dispatchTimeUpdate", (a) => {
      this.dispatchEvent("timeupdate", a);
    });
    Ke(this, "dispatchFrameUpdate", (a) => {
      this.dispatchEvent("frameupdate", a);
    });
    Ke(this, "dispatchFullscreenChange", (a) => {
      this.dispatchEvent("fullscreenchange", a);
    });
    Ke(this, "dispatchMuteChange", (a) => {
      this.dispatchEvent("mutechange", a);
    });
    Ke(this, "dispatchWaiting", (a) => {
      this.dispatchEvent("waiting", a);
    });
    Ke(this, "dispatchResume", (a) => {
      this.dispatchEvent("resume", a);
    });
  }
  addEventListener(a, i) {
    this.listeners[a].push(i);
  }
  removeEventListener(a, i) {
    this.listeners[a] = this.listeners[a].filter((l) => l !== i);
  }
  dispatchEvent(a, i) {
    this.listeners[a].forEach((l) => {
      l({ detail: i });
    });
  }
}
class QT {
  constructor() {
    Ke(this, "listeners", {
      error: [],
      waiting: [],
      resume: []
    });
    Ke(this, "dispatchError", (a) => {
      this.dispatchEvent("error", {
        error: a
      });
    });
    Ke(this, "dispatchWaiting", (a) => {
      this.dispatchEvent("waiting", a);
    });
    Ke(this, "dispatchResume", (a) => {
      this.dispatchEvent("resume", a);
    });
  }
  addEventListener(a, i) {
    this.listeners[a].push(i);
  }
  removeEventListener(a, i) {
    this.listeners[a] = this.listeners[a].filter((l) => l !== i);
  }
  dispatchEvent(a, i) {
    this.listeners[a].forEach((l) => {
      l({ detail: i });
    });
  }
}
var i4 = (n) => {
  const { subscribeBuffering: a } = d.useContext(ye.SetTimelineContext);
  d.useLayoutEffect(() => a((i) => {
    i.buffering ? n.dispatchWaiting({}) : n.dispatchResume({});
  }), [n, a]);
}, ZT = ({ children: n, currentPlaybackRate: a }) => {
  const [i] = d.useState(() => new XT());
  return d.useEffect(() => {
    a && i.dispatchRateChange(a);
  }, [i, a]), i4(i), /* @__PURE__ */ x.jsx(r4.Provider, {
    value: i,
    children: n
  });
}, uv = d.createContext({ inFrame: null, outFrame: null }), D2 = ({ playing: n, buffering: a }) => n && a ? /* @__PURE__ */ x.jsx(GT, {
  type: "player"
}) : n ? /* @__PURE__ */ x.jsx(VT, {}) : /* @__PURE__ */ x.jsx(PT, {}), Ko = 12, I2 = 5, WT = ({
  volume: n,
  isVertical: a,
  onBlur: i,
  inputRef: l,
  setVolume: u
}) => {
  const s = d.useMemo(() => {
    const b = {
      paddingLeft: 5,
      height: on,
      width: Ii,
      display: "inline-flex",
      alignItems: "center"
    };
    return a ? {
      ...b,
      position: "absolute",
      transform: `rotate(-90deg) translateX(${Ii / 2 + on / 2}px)`
    } : {
      ...b
    };
  }, [a]), m = typeof pe.useId > "u" ? "volume-slider" : pe.useId(), [p] = d.useState(() => `__remotion-volume-slider-${_f(m)}`.replace(".", "")), h = d.useCallback((v) => {
    u(parseFloat(v.target.value));
  }, [u]), y = d.useMemo(() => {
    const v = {
      WebkitAppearance: "none",
      backgroundColor: "rgba(255, 255, 255, 0.5)",
      borderRadius: I2 / 2,
      cursor: "pointer",
      height: I2,
      width: Ii,
      backgroundImage: `linear-gradient(
				to right,
				white ${n * 100}%, rgba(255, 255, 255, 0) ${n * 100}%
			)`
    };
    return a ? {
      ...v,
      bottom: on + Ii / 2
    } : v;
  }, [a, n]), g = `
	.${p}::-webkit-slider-thumb {
		-webkit-appearance: none;
		background-color: white;
		border-radius: ${Ko / 2}px;
		box-shadow: 0 0 2px black;
		height: ${Ko}px;
		width: ${Ko}px;
	}

	.${p}::-moz-range-thumb {
		-webkit-appearance: none;
		background-color: white;
		border-radius: ${Ko / 2}px;
		box-shadow: 0 0 2px black;
		height: ${Ko}px;
		width: ${Ko}px;
	}
`;
  return /* @__PURE__ */ x.jsxs("div", {
    style: s,
    children: [
      /* @__PURE__ */ x.jsx("style", {
        dangerouslySetInnerHTML: {
          __html: g
        }
      }),
      /* @__PURE__ */ x.jsx("input", {
        ref: l,
        "aria-label": "Change volume",
        className: p,
        max: 1,
        min: 0,
        onBlur: i,
        onChange: h,
        step: 0.01,
        type: "range",
        value: n,
        style: y
      })
    ]
  });
}, JT = (n) => /* @__PURE__ */ x.jsx(WT, {
  ...n
}), sv = (n, a) => {
  const [i, l] = d.useState(!1);
  return d.useEffect(() => {
    const { current: u } = n;
    if (!u)
      return;
    let s;
    const m = () => {
      a && (clearTimeout(s), s = setTimeout(() => {
        l(!1);
      }, a === !0 ? 3e3 : a));
    }, p = () => {
      l(!0), m();
    }, h = () => {
      l(!1), clearTimeout(s);
    }, y = () => {
      l(!0), m();
    };
    return u.addEventListener("mouseenter", p), u.addEventListener("mouseleave", h), u.addEventListener("mousemove", y), () => {
      u.removeEventListener("mouseenter", p), u.removeEventListener("mouseleave", h), u.removeEventListener("mousemove", y), clearTimeout(s);
    };
  }, [a, n]), i;
}, Ii = 100, eR = ({ displayVerticalVolumeSlider: n, renderMuteButton: a, renderVolumeSlider: i }) => {
  const [l, u] = ye.usePlayerMutedState(), [s, m] = ye.useMediaVolumeState(), [p, h] = d.useState(!1), y = d.useRef(null), g = d.useRef(null), v = sv(y, !1), b = d.useCallback(() => {
    setTimeout(() => {
      g.current && document.activeElement !== g.current && h(!1);
    }, 10);
  }, []), S = s === 0, C = d.useCallback(() => {
    if (S) {
      m(1), u(!1);
      return;
    }
    u((I) => !I);
  }, [S, u, m]), E = d.useMemo(() => ({
    display: "inline-flex",
    background: "none",
    border: "none",
    justifyContent: "center",
    alignItems: "center",
    touchAction: "none",
    ...n && { position: "relative" }
  }), [n]), A = d.useMemo(() => ({
    display: "inline",
    width: on,
    height: on,
    cursor: "pointer",
    appearance: "none",
    background: "none",
    border: "none",
    padding: 0
  }), []), N = d.useCallback(({ muted: I, volume: L }) => {
    const O = I || L === 0;
    return /* @__PURE__ */ x.jsx("button", {
      "aria-label": O ? "Unmute sound" : "Mute sound",
      title: O ? "Unmute sound" : "Mute sound",
      onClick: C,
      onBlur: b,
      onFocus: () => h(!0),
      style: A,
      type: "button",
      children: O ? /* @__PURE__ */ x.jsx(UT, {}) : /* @__PURE__ */ x.jsx(BT, {})
    });
  }, [b, C, A]), M = d.useMemo(() => a ? a({ muted: l, volume: s }) : N({ muted: l, volume: s }), [l, s, N, a]), T = d.useMemo(() => (p || v) && !l && !ye.isIosSafari() ? (i ?? JT)({
    isVertical: n,
    volume: s,
    onBlur: () => h(!1),
    inputRef: g,
    setVolume: m
  }) : null, [
    n,
    p,
    v,
    l,
    s,
    i,
    m
  ]);
  return /* @__PURE__ */ x.jsxs("div", {
    ref: y,
    style: E,
    children: [
      M,
      T
    ]
  });
};
function tR(n) {
  const [a, i] = d.useState(n), l = d.useRef(null);
  return d.useEffect(() => {
    const u = (s) => {
      l.current && !l.current.contains(s.target) && i(!1);
    };
    return document.addEventListener("pointerup", u, !0), () => {
      document.removeEventListener("pointerup", u, !0);
    };
  }, []), { ref: l, isComponentVisible: a, setIsComponentVisible: i };
}
var nR = 35, rR = 70, aR = {
  height: 30,
  paddingRight: 15,
  paddingLeft: 12,
  display: "flex",
  flexDirection: "row",
  alignItems: "center"
}, iR = {
  width: 22,
  display: "flex",
  alignItems: "center"
}, oR = {
  width: 14,
  height: 14,
  color: "black"
}, lR = () => /* @__PURE__ */ x.jsx("svg", {
  viewBox: "0 0 512 512",
  style: oR,
  children: /* @__PURE__ */ x.jsx("path", {
    fill: "currentColor",
    d: "M435.848 83.466L172.804 346.51l-96.652-96.652c-4.686-4.686-12.284-4.686-16.971 0l-28.284 28.284c-4.686 4.686-4.686 12.284 0 16.971l133.421 133.421c4.686 4.686 12.284 4.686 16.971 0l299.813-299.813c4.686-4.686 4.686-12.284 0-16.971l-28.284-28.284c-4.686-4.686-12.284-4.686-16.97 0z"
  })
}), uR = (n) => {
  const a = n.toString();
  return a.includes(".") ? a : a + ".0";
}, sR = ({ rate: n, onSelect: a, selectedRate: i, keyboardSelectedRate: l }) => {
  const u = d.useCallback((v) => {
    v.stopPropagation(), v.preventDefault(), a(n);
  }, [a, n]), [s, m] = d.useState(!1), p = d.useCallback(() => {
    m(!0);
  }, []), h = d.useCallback(() => {
    m(!1);
  }, []), y = l === n, g = d.useMemo(() => ({
    ...aR,
    backgroundColor: s || y ? "#eee" : "transparent"
  }), [s, y]);
  return /* @__PURE__ */ x.jsxs("div", {
    onPointerEnter: p,
    onPointerLeave: h,
    tabIndex: 0,
    style: g,
    onClick: u,
    children: [
      /* @__PURE__ */ x.jsx("div", {
        style: iR,
        children: n === i ? /* @__PURE__ */ x.jsx(lR, {}) : null
      }),
      uR(n),
      "x"
    ]
  }, n);
}, cR = ({ setIsComponentVisible: n, playbackRates: a, canvasSize: i }) => {
  const { setPlaybackRate: l, playbackRate: u } = ye.usePlaybackRate(), [s, m] = d.useState(u);
  d.useEffect(() => {
    const y = (g) => {
      if (!(g.ctrlKey || g.metaKey || g.altKey))
        if (g.key === "ArrowUp") {
          g.preventDefault();
          const v = a.findIndex((b) => b === s);
          if (v === 0)
            return;
          m(v === -1 ? a[0] : a[v - 1]);
        } else if (g.key === "ArrowDown") {
          g.preventDefault();
          const v = a.findIndex((b) => b === s);
          if (v === a.length - 1)
            return;
          m(v === -1 ? a[a.length - 1] : a[v + 1]);
        } else g.key === "Enter" ? (g.preventDefault(), l(s), n(!1)) : g.key === "Escape" ? (g.preventDefault(), n(!1)) : g.key === "Tab" && n(!1);
    };
    return window.addEventListener("keydown", y), () => {
      window.removeEventListener("keydown", y);
    };
  }, [
    a,
    s,
    l,
    n
  ]);
  const p = d.useCallback((y) => {
    l(y), n(!1);
  }, [n, l]), h = d.useMemo(() => ({
    position: "absolute",
    right: 0,
    width: 125,
    maxHeight: i.height - rR - nR,
    bottom: 35,
    background: "#fff",
    borderRadius: 4,
    overflow: "auto",
    color: "black",
    textAlign: "left"
  }), [i.height]);
  return /* @__PURE__ */ x.jsx("div", {
    style: h,
    children: a.map((y) => /* @__PURE__ */ x.jsx(sR, {
      selectedRate: u,
      onSelect: p,
      rate: y,
      keyboardSelectedRate: s
    }, y))
  });
}, fR = {
  fontSize: 13,
  fontWeight: "bold",
  color: "white",
  border: "2px solid white",
  borderRadius: 20,
  paddingLeft: 8,
  paddingRight: 8,
  paddingTop: 2,
  paddingBottom: 2
}, U0 = {
  appearance: "none",
  backgroundColor: "transparent",
  border: "none",
  cursor: "pointer",
  paddingLeft: 0,
  paddingRight: 0,
  paddingTop: 6,
  paddingBottom: 6,
  height: 37,
  display: "inline-flex",
  marginBottom: 0,
  marginTop: 0,
  alignItems: "center"
}, dR = {
  ...U0,
  position: "relative"
}, mR = ({ playbackRates: n, canvasSize: a }) => {
  const { ref: i, isComponentVisible: l, setIsComponentVisible: u } = tR(!1), { playbackRate: s } = ye.usePlaybackRate(), m = d.useCallback((p) => {
    p.stopPropagation(), p.preventDefault(), u((h) => !h);
  }, [u]);
  return /* @__PURE__ */ x.jsx("div", {
    ref: i,
    children: /* @__PURE__ */ x.jsxs("button", {
      type: "button",
      "aria-label": "Change playback rate",
      style: dR,
      onClick: m,
      children: [
        /* @__PURE__ */ x.jsxs("div", {
          style: fR,
          children: [
            s,
            "x"
          ]
        }),
        l && /* @__PURE__ */ x.jsx(cR, {
          canvasSize: a,
          playbackRates: n,
          setIsComponentVisible: u
        })
      ]
    })
  });
}, od = () => {
  var D;
  const n = ye.Timeline.useTimelineSeekFrame(), {
    setPlaying: a,
    frameRef: i,
    audioAndVideoTags: l,
    isPlaying: u,
    isBuffering: s
  } = d.useContext(ye.SetTimelineContext), m = d.useContext(ye.SharedAudioContext), p = d.useContext(ye.SharedAudioTagsContext), { playerMuted: h, mediaVolume: y } = d.useContext(ye.MediaVolumeContext), g = h || y === 0, v = Ge(), b = ye.useVideo(), S = (b == null ? void 0 : b.id) ?? null, C = (b == null ? void 0 : b.durationInFrames) ?? null, E = ye.useUnsafeVideoConfig(), { inFrame: A, outFrame: N } = d.useContext(uv), M = ((D = d.useContext(ye.PlaybackRateContext)) == null ? void 0 : D.playbackRate) ?? 1, T = d.useContext(r4), I = d.useRef(0), L = d.useRef(null), O = d.useRef(!1);
  if (!T)
    throw new TypeError("Expected Player event emitter context");
  const k = d.useCallback(() => {
    if (S === null || C === null)
      return L.current ?? (typeof window > "u" ? 0 : window.remotion_initialFrame ?? 0);
    const z = i.current[S] ?? (v.isPlayer ? 0 : ye.Timeline.getFrameForComposition(S));
    return ye.Timeline.clampFrameToCompositionRange(z, C);
  }, [v.isPlayer, i, S, C]), V = d.useCallback((z) => {
    const U = E ? ye.TimelinePosition.clampFrameToCompositionRange(z, E.durationInFrames) : Math.max(0, z);
    L.current = U, b != null && b.id && (n((ee) => ee[b.id] === U ? ee : { ...ee, [b.id]: U }), i.current[b.id] !== U && (i.current = {
      ...i.current,
      [b.id]: U
    })), T.dispatchSeek(U);
  }, [E, T, i, n, b == null ? void 0 : b.id]), q = d.useCallback((z) => {
    const U = O.current;
    if (O.current = !1, u())
      return;
    const ee = A ?? 0, oe = N ?? ((E == null ? void 0 : E.durationInFrames) ?? 1) - 1, fe = M < 0;
    k() === (fe ? ee : oe) && V(fe ? oe : ee), g || (U ? m == null || m.resumeAsAutoPlay() : m == null || m.resume(), p && p.numberOfAudioTags > 0 && z && p.playAllAudios()), l.current.forEach((ue) => ue.play("player play() was called and playing audio from a click")), a(!0), I.current = k(), T.dispatchPlay();
  }, [
    l,
    m,
    p,
    E == null ? void 0 : E.durationInFrames,
    A,
    N,
    M,
    T,
    k,
    g,
    u,
    V,
    a
  ]), X = d.useCallback(() => {
    O.current = !0, q();
  }, [q]), G = d.useCallback(() => {
    u() && (a(!1), T.dispatchPause(), m == null || m.suspend());
  }, [m, T, u, a]), J = d.useCallback(() => {
    u() && (a(!1), L.current = I.current, E && (n((z) => ({
      ...z,
      [E.id]: I.current
    })), i.current = {
      ...i.current,
      [E.id]: I.current
    }, T.dispatchPause()));
  }, [E, T, i, u, a, n]), Y = ((E == null ? void 0 : E.durationInFrames) ?? 1) - 1, W = d.useCallback((z) => {
    if (!S)
      return null;
    if (u())
      return;
    const U = i.current[S] ?? window.remotion_initialFrame ?? 0, ee = Math.max(0, U - z);
    U !== ee && (n((oe) => oe[S] === ee ? oe : { ...oe, [S]: ee }), i.current = {
      ...i.current,
      [S]: ee
    });
  }, [i, u, n, S]), re = d.useCallback((z) => {
    if (!S)
      return null;
    if (u())
      return;
    const U = i.current[S] ?? window.remotion_initialFrame ?? 0, ee = Math.min(Y, U + z);
    U !== ee && (n((oe) => oe[S] === ee ? oe : { ...oe, [S]: ee }), i.current = {
      ...i.current,
      [S]: ee
    });
  }, [i, Y, u, n, S]), $ = d.useCallback((z) => {
    u() ? G() : q(z);
  }, [G, q, u]);
  return d.useMemo(() => ({
    frameBack: W,
    frameForward: re,
    emitter: T,
    play: q,
    playAsAutoPlay: X,
    pause: G,
    seek: V,
    getCurrentFrame: k,
    isPlaying: u,
    isBuffering: s,
    pauseAndReturnToPlayStart: J,
    toggle: $
  }), [
    T,
    W,
    re,
    k,
    u,
    G,
    J,
    q,
    X,
    s,
    V,
    $
  ]);
}, t0 = [], n0 = (n) => n ? "current" in n ? n.current : n : null, cv = (n, a) => {
  const [i, l] = d.useState(() => {
    const m = n0(n);
    if (!m)
      return null;
    const p = m.getClientRects();
    return p[0] ? {
      width: p[0].width,
      height: p[0].height,
      left: p[0].x,
      top: p[0].y,
      windowSize: {
        height: window.innerHeight,
        width: window.innerWidth
      }
    } : null;
  }), u = d.useMemo(() => typeof ResizeObserver > "u" ? null : new ResizeObserver((m) => {
    const { contentRect: p, target: h } = m[0], y = h.getClientRects();
    if (!(y != null && y[0])) {
      l(null);
      return;
    }
    const g = p.width === 0 ? 1 : y[0].width / p.width, v = p.height === 0 ? 1 : y[0].height / p.height, b = a.shouldApplyCssTransforms || g === 0 ? y[0].width : y[0].width * (1 / g), S = a.shouldApplyCssTransforms || v === 0 ? y[0].height : y[0].height * (1 / v);
    l((C) => C && C.width === b && C.height === S && C.left === y[0].x && C.top === y[0].y && C.windowSize.height === window.innerHeight && C.windowSize.width === window.innerWidth ? C : {
      width: b,
      height: S,
      left: y[0].x,
      top: y[0].y,
      windowSize: {
        height: window.innerHeight,
        width: window.innerWidth
      }
    });
  }), [a.shouldApplyCssTransforms]), s = d.useCallback(() => {
    const m = n0(n);
    if (!m)
      return;
    const p = m.getClientRects();
    if (!p[0]) {
      l(null);
      return;
    }
    l((h) => h && h.width === p[0].width && h.height === p[0].height && h.left === p[0].x && h.top === p[0].y && h.windowSize.height === window.innerHeight && h.windowSize.width === window.innerWidth ? h : {
      width: p[0].width,
      height: p[0].height,
      left: p[0].x,
      top: p[0].y,
      windowSize: {
        height: window.innerHeight,
        width: window.innerWidth
      }
    });
  }, [n]);
  return d.useEffect(() => {
    s();
  }, [s]), d.useEffect(() => {
    if (!u)
      return;
    const m = n0(n);
    return m && u.observe(m), () => {
      m && u.unobserve(m);
    };
  }, [u, n]), d.useEffect(() => {
    if (a.triggerOnWindowResize)
      return window.addEventListener("resize", s), () => {
        window.removeEventListener("resize", s);
      };
  }, [a.triggerOnWindowResize, s]), d.useEffect(() => (t0.push(s), () => {
    t0 = t0.filter((m) => m !== s);
  }), [s]), d.useMemo(() => i ? { ...i, refresh: s } : null, [i, s]);
}, z2 = (n, a, i) => Math.round(ni(n, [0, i], [0, a - 1], {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp"
})), el = 5, yu = 12, B0 = 4, hR = {
  userSelect: "none",
  WebkitUserSelect: "none",
  paddingTop: B0,
  paddingBottom: B0,
  boxSizing: "border-box",
  cursor: "pointer",
  position: "relative",
  touchAction: "none"
}, pR = {
  height: el,
  backgroundColor: "rgba(255, 255, 255, 0.25)",
  width: "100%",
  borderRadius: el / 2
}, vR = (n) => {
  let a = n;
  for (; a.parentElement; )
    a = a.parentElement;
  return a;
}, gR = ({ durationInFrames: n, onSeekEnd: a, onSeekStart: i, inFrame: l, outFrame: u }) => {
  const s = d.useRef(null), m = sv(s, !1), p = cv(s, {
    triggerOnWindowResize: !0,
    shouldApplyCssTransforms: !0
  }), { seek: h, play: y, pause: g, isPlaying: v } = od(), b = ye.Timeline.useTimelinePosition(), [S, C] = d.useState({
    dragging: !1
  }), E = (p == null ? void 0 : p.width) ?? 0, A = d.useCallback((O) => {
    var X;
    if (O.button !== 0)
      return;
    const k = (X = s.current) == null ? void 0 : X.getBoundingClientRect().left, V = z2(O.clientX - k, n, E), q = v();
    g(), h(V), C({
      dragging: !0,
      wasPlaying: q
    }), i();
  }, [n, E, v, g, h, i]), N = d.useCallback((O) => {
    var q;
    if (!p)
      throw new Error("Player has no size");
    if (!S.dragging)
      return;
    const k = (q = s.current) == null ? void 0 : q.getBoundingClientRect().left, V = z2(O.clientX - k, n, p.width);
    h(V);
  }, [S.dragging, n, h, p]), M = d.useCallback(() => {
    C({
      dragging: !1
    }), S.dragging && (S.wasPlaying ? y() : g(), a());
  }, [S, a, g, y]);
  d.useEffect(() => {
    if (!S.dragging)
      return;
    const O = vR(s.current);
    return O.addEventListener("pointermove", N), O.addEventListener("pointerup", M), () => {
      O.removeEventListener("pointermove", N), O.removeEventListener("pointerup", M);
    };
  }, [S.dragging, N, M]);
  const T = d.useMemo(() => ({
    height: yu,
    width: yu,
    borderRadius: yu / 2,
    position: "absolute",
    top: B0 - yu / 2 + 5 / 2,
    backgroundColor: "white",
    left: Math.max(0, b / Math.max(1, n - 1) * E - yu / 2),
    boxShadow: "0 0 2px black",
    opacity: Number(m || S.dragging)
  }), [m, S.dragging, n, b, E]), I = d.useMemo(() => ({
    height: el,
    backgroundColor: "rgba(255, 255, 255, 1)",
    width: (b - (l ?? 0)) / (n - 1) * E,
    marginLeft: (l ?? 0) / (n - 1) * E,
    borderRadius: el / 2
  }), [n, b, l, E]), L = d.useMemo(() => ({
    height: el,
    backgroundColor: "rgba(255, 255, 255, 0.25)",
    width: ((u ?? n - 1) - (l ?? 0)) / (n - 1) * 100 + "%",
    marginLeft: (l ?? 0) / (n - 1) * 100 + "%",
    borderRadius: el / 2,
    position: "absolute"
  }), [n, l, u]);
  return /* @__PURE__ */ x.jsxs("div", {
    ref: s,
    onPointerDown: A,
    style: hR,
    children: [
      /* @__PURE__ */ x.jsxs("div", {
        style: pR,
        children: [
          /* @__PURE__ */ x.jsx("div", {
            style: L
          }),
          /* @__PURE__ */ x.jsx("div", {
            style: I
          })
        ]
      }),
      /* @__PURE__ */ x.jsx("div", {
        style: T
      })
    ]
  });
}, L2 = (n) => {
  const a = Math.floor(n / 60), i = Math.floor(n - a * 60);
  return `${String(a)}:${String(i).padStart(2, "0")}`;
}, yR = ({ durationInFrames: n, maxTimeLabelWidth: a, fps: i }) => {
  const l = ye.Timeline.useTimelinePosition(), u = d.useMemo(() => ({
    color: "white",
    fontFamily: "sans-serif",
    fontSize: 14,
    maxWidth: a === null ? void 0 : a,
    overflow: "hidden",
    textOverflow: "ellipsis"
  }), [a]), m = l === n - 1 ? l + 1 : l;
  return /* @__PURE__ */ x.jsxs("div", {
    style: u,
    children: [
      L2(m / i),
      " / ",
      L2(n / i)
    ]
  });
}, bR = 10, q0 = 12, wR = ({
  allowFullscreen: n,
  playerWidth: a
}) => d.useMemo(() => {
  const l = on, u = on, s = n ? H0 : 0, m = u + l + s + q0 * 2 + bR * 2, p = a - m, h = Math.max(p, 0), y = h - Ii, v = (y < Ii ? h : y) + m + Ii, b = a < v;
  return {
    maxTimeLabelWidth: h === 0 ? null : h,
    displayVerticalVolumeSlider: b
  };
}, [n, a]), SR = [
  0,
  0.013,
  0.049,
  0.104,
  0.175,
  0.259,
  0.352,
  0.45,
  0.55,
  0.648,
  0.741,
  0.825,
  0.896,
  0.951,
  0.987
], ER = [
  0,
  8.1,
  15.5,
  22.5,
  29,
  35.3,
  41.2,
  47.1,
  52.9,
  58.8,
  64.7,
  71,
  77.5,
  84.5,
  91.9
], xR = 1 / 0.7, CR = {
  boxSizing: "border-box",
  position: "absolute",
  bottom: 0,
  width: "100%",
  paddingTop: 40,
  paddingBottom: 10,
  backgroundImage: `linear-gradient(to bottom,${SR.map((n, a) => `hsla(0, 0%, 0%, ${n}) ${ER[a] * xR}%`).join(", ")}, hsl(0, 0%, 0%) 100%)`,
  backgroundSize: "auto 145px",
  display: "flex",
  paddingRight: q0,
  paddingLeft: q0,
  flexDirection: "column",
  transition: "opacity 0.3s"
}, TR = {
  display: "flex",
  flexDirection: "row",
  width: "100%",
  alignItems: "center",
  justifyContent: "center",
  userSelect: "none",
  WebkitUserSelect: "none"
}, RR = {
  display: "flex",
  flexDirection: "row",
  userSelect: "none",
  WebkitUserSelect: "none",
  alignItems: "center"
}, bu = {
  width: 12
}, MR = {
  height: 8
}, AR = {
  flex: 1
}, NR = {}, OR = ({
  durationInFrames: n,
  isFullscreen: a,
  fps: i,
  showVolumeControls: l,
  onFullscreenButtonClick: u,
  allowFullscreen: s,
  onExitFullscreenButtonClick: m,
  spaceKeyToPlayOrPause: p,
  onSeekEnd: h,
  onSeekStart: y,
  inFrame: g,
  outFrame: v,
  initiallyShowControls: b,
  canvasSize: S,
  renderPlayPauseButton: C,
  renderFullscreenButton: E,
  alwaysShowControls: A,
  showPlaybackRateControl: N,
  containerRef: M,
  buffering: T,
  hideControlsWhenPointerDoesntMove: I,
  onPointerDown: L,
  onDoubleClick: O,
  renderMuteButton: k,
  renderVolumeSlider: V,
  playing: q,
  toggle: X,
  renderCustomControls: G
}) => {
  const J = d.useRef(null), [Y, W] = d.useState(!1), re = sv(M, I), { maxTimeLabelWidth: $, displayVerticalVolumeSlider: D } = wR({
    allowFullscreen: s,
    playerWidth: (S == null ? void 0 : S.width) ?? 0
  }), [z, U] = d.useState(() => {
    if (typeof b == "boolean")
      return b;
    if (typeof b == "number") {
      if (b % 1 !== 0)
        throw new Error("initiallyShowControls must be an integer or a boolean");
      if (Number.isNaN(b))
        throw new Error("initiallyShowControls must not be NaN");
      if (!Number.isFinite(b))
        throw new Error("initiallyShowControls must be finite");
      if (b <= 0)
        throw new Error("initiallyShowControls must be a positive integer");
      return b;
    }
    throw new TypeError("initiallyShowControls must be a number or a boolean");
  }), ee = d.useMemo(() => ({
    ...CR,
    opacity: Number(re || !q || z || A)
  }), [re, z, q, A]);
  d.useEffect(() => {
    J.current && p && J.current.focus({
      preventScroll: !0
    });
  }, [q, p]), d.useEffect(() => {
    W((typeof document < "u" && (document.fullscreenEnabled || document.webkitFullscreenEnabled)) ?? !1);
  }, []), d.useEffect(() => {
    if (z === !1)
      return;
    const ne = setTimeout(() => {
      U(!1);
    }, z === !0 ? 2e3 : z);
    return () => {
      clearInterval(ne);
    };
  }, [z]);
  const oe = d.useMemo(() => {
    if (N === !0)
      return [0.5, 0.8, 1, 1.2, 1.5, 1.8, 2, 2.5, 3];
    if (Array.isArray(N)) {
      for (const P of N) {
        if (typeof P != "number")
          throw new Error("Every item in showPlaybackRateControl must be a number");
        if (P <= 0)
          throw new Error("Every item in showPlaybackRateControl must be positive");
      }
      return N;
    }
    return null;
  }, [N]), fe = G ? G() : null, ue = d.useRef(null), _ = d.useRef(null), j = d.useCallback((P) => {
    (P.target === ue.current || P.target === _.current) && (L == null || L(P));
  }, [L]), H = d.useCallback((P) => {
    (P.target === ue.current || P.target === _.current) && (O == null || O(P));
  }, [O]);
  return /* @__PURE__ */ x.jsxs("div", {
    ref: ue,
    style: ee,
    onPointerDown: j,
    onDoubleClick: H,
    children: [
      /* @__PURE__ */ x.jsxs("div", {
        ref: _,
        style: TR,
        children: [
          /* @__PURE__ */ x.jsxs("div", {
            style: RR,
            children: [
              /* @__PURE__ */ x.jsx("button", {
                ref: J,
                type: "button",
                style: U0,
                onClick: X,
                "aria-label": q ? "Pause video" : "Play video",
                title: q ? "Pause video" : "Play video",
                children: C === null ? /* @__PURE__ */ x.jsx(D2, {
                  buffering: T,
                  playing: q
                }) : C({
                  playing: q,
                  isBuffering: T
                }) ?? /* @__PURE__ */ x.jsx(D2, {
                  buffering: T,
                  playing: q
                })
              }),
              l ? /* @__PURE__ */ x.jsxs(x.Fragment, {
                children: [
                  /* @__PURE__ */ x.jsx("div", {
                    style: bu
                  }),
                  /* @__PURE__ */ x.jsx(eR, {
                    renderMuteButton: k,
                    renderVolumeSlider: V,
                    displayVerticalVolumeSlider: D
                  })
                ]
              }) : null,
              /* @__PURE__ */ x.jsx("div", {
                style: bu
              }),
              /* @__PURE__ */ x.jsx(yR, {
                durationInFrames: n,
                fps: i,
                maxTimeLabelWidth: $
              }),
              /* @__PURE__ */ x.jsx("div", {
                style: bu
              })
            ]
          }),
          /* @__PURE__ */ x.jsx("div", {
            style: AR
          }),
          fe,
          fe && oe && S ? /* @__PURE__ */ x.jsx("div", {
            style: bu
          }) : null,
          oe && S && /* @__PURE__ */ x.jsx(mR, {
            canvasSize: S,
            playbackRates: oe
          }),
          oe && Y && s ? /* @__PURE__ */ x.jsx("div", {
            style: bu
          }) : null,
          /* @__PURE__ */ x.jsx("div", {
            style: NR,
            children: Y && s ? /* @__PURE__ */ x.jsx("button", {
              type: "button",
              "aria-label": a ? "Exit fullscreen" : "Enter Fullscreen",
              title: a ? "Exit fullscreen" : "Enter Fullscreen",
              style: U0,
              onClick: a ? m : u,
              children: E === null ? /* @__PURE__ */ x.jsx(HT, {
                isFullscreen: a
              }) : E({ isFullscreen: a })
            }) : null
          })
        ]
      }),
      /* @__PURE__ */ x.jsx("div", {
        style: MR
      }),
      /* @__PURE__ */ x.jsx(gR, {
        onSeekEnd: h,
        onSeekStart: y,
        durationInFrames: n,
        inFrame: g,
        outFrame: v
      })
    ]
  });
}, _R = pe.createContext(null), DR = ({
  browserMediaControlsBehavior: n,
  videoConfig: a,
  playbackRate: i
}) => {
  const l = ye.usePlaying(), { pause: u, play: s, emitter: m, getCurrentFrame: p, seek: h } = od(), y = d.useRef(!1);
  d.useEffect(() => {
    l && (y.current = !0), navigator.mediaSession && n.mode !== "do-nothing" && (l ? navigator.mediaSession.playbackState = "playing" : y.current && (navigator.mediaSession.playbackState = "paused"));
  }, [n.mode, l]), d.useEffect(() => {
    if (!navigator.mediaSession || n.mode === "do-nothing")
      return;
    const g = () => {
      a && navigator.mediaSession && navigator.mediaSession.setPositionState({
        duration: a.durationInFrames / a.fps,
        playbackRate: i,
        position: p() / a.fps
      });
    };
    return m.addEventListener("timeupdate", g), () => {
      m.removeEventListener("timeupdate", g);
    };
  }, [
    n.mode,
    m,
    p,
    i,
    a
  ]), d.useEffect(() => {
    if (navigator.mediaSession && n.mode !== "do-nothing")
      return navigator.mediaSession.setActionHandler("play", () => {
        n.mode === "register-media-session" && s();
      }), navigator.mediaSession.setActionHandler("pause", () => {
        n.mode === "register-media-session" && u();
      }), navigator.mediaSession.setActionHandler("seekto", (g) => {
        n.mode === "register-media-session" && g.seekTime !== void 0 && a && h(Math.round(g.seekTime * a.fps));
      }), navigator.mediaSession.setActionHandler("seekbackward", () => {
        n.mode === "register-media-session" && a && h(Math.max(0, Math.round(p() - 10 * a.fps)));
      }), navigator.mediaSession.setActionHandler("seekforward", () => {
        n.mode === "register-media-session" && a && h(Math.min(a.durationInFrames - 1, Math.round(p() + 10 * a.fps)));
      }), navigator.mediaSession.setActionHandler("previoustrack", () => {
        n.mode === "register-media-session" && h(0);
      }), () => {
        navigator.mediaSession.metadata = null, navigator.mediaSession.setActionHandler("play", null), navigator.mediaSession.setActionHandler("pause", null), navigator.mediaSession.setActionHandler("seekto", null), navigator.mediaSession.setActionHandler("seekbackward", null), navigator.mediaSession.setActionHandler("seekforward", null), navigator.mediaSession.setActionHandler("previoustrack", null);
      };
  }, [
    n.mode,
    p,
    u,
    s,
    h,
    a
  ]);
}, j2 = ({
  time: n,
  currentFrame: a,
  playbackSpeed: i,
  fps: l,
  actualLastFrame: u,
  actualFirstFrame: s,
  framesAdvanced: m,
  shouldLoop: p
}) => {
  const y = (i < 0 ? Math.ceil : Math.floor)(n * i / (1e3 / l)) - m, g = y + a, v = a > u || a < s, b = g > u || g < s, S = !p && b && !v;
  if (p && b && !v) {
    const C = u - s + 1, E = (g - s) % C;
    return {
      nextFrame: s + (E + C) % C,
      framesToAdvance: y,
      hasEnded: S
    };
  }
  return i > 0 ? b ? {
    nextFrame: s,
    framesToAdvance: y,
    hasEnded: S
  } : { nextFrame: g, framesToAdvance: y, hasEnded: S } : b ? { nextFrame: u, framesToAdvance: y, hasEnded: S } : { nextFrame: g, framesToAdvance: y, hasEnded: S };
}, F2 = () => typeof document > "u" ? !1 : document.visibilityState === "hidden", IR = () => {
  const n = d.useRef(F2());
  return d.useEffect(() => {
    const a = () => {
      n.current = F2();
    };
    return document.addEventListener("visibilitychange", a), () => {
      document.removeEventListener("visibilitychange", a);
    };
  }, []), n;
}, zR = ({
  audioContext: n,
  audioSyncAnchor: a,
  absoluteTimeInSeconds: i,
  globalPlaybackRate: l,
  logLevel: u,
  force: s
}) => {
  const m = n.currentTime - i / l, p = m - a.value;
  return ye.getAudioSyncAnchorTolerance(n), Math.abs(p) < Number.EPSILON ? !1 : (ye.Log.verbose({ logLevel: u, tag: "audio-scheduling" }, "Anchor forcibly changed from %s to %s with shift %s", a.value, m, p), a.value = m, !0);
}, LR = (n) => {
  if (n === "closed")
    return !1;
  if (n === "suspended" || n === "running-to-suspended" || n === "interrupted" || n === "running" || n === "suspended-to-running")
    return !0;
  throw new Error(`Unexpected audio context state: ${n}`);
}, jR = ({
  loop: n,
  playbackRate: a,
  moveToBeginningWhenEnded: i,
  inFrame: l,
  outFrame: u,
  browserMediaControlsBehavior: s,
  getCurrentFrame: m,
  muted: p
}) => {
  const h = ye.useUnsafeVideoConfig(), y = (h == null ? void 0 : h.fps) ?? null, g = (h == null ? void 0 : h.durationInFrames) ?? null, v = (h == null ? void 0 : h.id) ?? null, b = ye.Timeline.useTimelinePosition(), S = ye.usePlaying(), { pause: C, emitter: E, isPlaying: A } = od(), N = ye.Timeline.useTimelineSetFrameWithoutSeek(), M = d.useContext(ye.SharedAudioContext), { setPlayerMuted: T } = d.useContext(ye.SetMediaVolumeContext), { isBuffering: I, subscribeBuffering: L, seek: O } = d.useContext(ye.SetTimelineContext), k = ye.useLogLevel(), V = IR(), q = d.useRef(0), X = (O == null ? void 0 : O.revision.current) ?? null, G = d.useRef(X), J = d.useRef(0), Y = J.current, W = d.useRef(null), re = d.useRef(null);
  DR({
    browserMediaControlsBehavior: s,
    playbackRate: a,
    videoConfig: h
  });
  const $ = d.useCallback((D) => {
    if (!(M != null && M.audioContext) || y === null || p)
      return !1;
    let z = m();
    const U = W.current;
    if (S && U !== null && g !== null && U.compositionId === v && U.fps === y && U.playbackRate === a) {
      const oe = l ?? 0, fe = u ?? g - 1, ue = performance.now() - U.startedTime, { nextFrame: _, hasEnded: j } = j2({
        time: ue,
        currentFrame: U.frame,
        playbackSpeed: a,
        fps: y,
        actualFirstFrame: oe,
        actualLastFrame: fe,
        framesAdvanced: U.framesAdvanced,
        shouldLoop: n
      });
      if (z = j && !i ? a > 0 ? fe : oe : _, D && !j) {
        const H = ue * a / (1e3 / y);
        z += H - Math.trunc(H);
      }
    }
    const ee = zR({
      audioContext: M.audioContext,
      audioSyncAnchor: M.audioSyncAnchor,
      absoluteTimeInSeconds: z / y,
      globalPlaybackRate: a,
      logLevel: k,
      force: !0
    });
    return ee && M.audioSyncAnchorEmitter.dispatch("changed"), ee;
  }, [
    v,
    g,
    y,
    m,
    l,
    k,
    n,
    i,
    p,
    u,
    a,
    S,
    M
  ]);
  d.useLayoutEffect(() => {
    const D = {
      audioContext: (M == null ? void 0 : M.audioContext) ?? null,
      compositionId: v,
      fps: y,
      playbackRate: a,
      muted: p,
      playing: S,
      seekRevision: X,
      jumpRevision: Y
    }, z = re.current;
    if (re.current = D, G.current = X, z !== null && Object.keys(D).every((oe) => D[oe] === z[oe]))
      return;
    const U = W.current;
    U !== null && U.seekRevision !== X && (U.frame = m(), U.seekRevision = X), !$(!1) && S && !p && (M != null && M._experimentalKeepAudioContextAlive) && M.audioSyncAnchorEmitter.dispatch("changed");
  }, [
    v,
    y,
    a,
    p,
    M,
    m,
    Y,
    S,
    X,
    $
  ]), d.useLayoutEffect(() => {
    if (!M || y === null || g === null)
      return;
    const D = () => {
      M.setPlaybackEnd(!S || p ? 0 : !n && a > 0 ? M.audioSyncAnchor.value + ((u ?? g - 1) + 1) / y / a : null, () => p || n || a <= 0 || !M.audioContext ? null : S ? M.audioSyncAnchor.value + ((u ?? g - 1) + 1) / y / a : M.audioContext.currentTime + ((u ?? g - 1) + 1 - m()) / y / a);
    };
    D();
    const z = M.audioSyncAnchorEmitter.subscribe(D);
    return () => z.remove();
  }, [
    M,
    y,
    g,
    S,
    p,
    n,
    a,
    u,
    m
  ]), d.useLayoutEffect(() => {
    const D = M == null ? void 0 : M.audioContext;
    if (!D || y === null || p)
      return;
    const z = () => {
      const U = M == null ? void 0 : M.getAudioContextState();
      U === "running" && (M != null && M.getIsResumingAudioContext()) || U && LR(U) && $(!1);
    };
    return D == null || D.addEventListener("statechange", z), () => {
      D == null || D.removeEventListener("statechange", z);
    };
  }, [y, m, p, M, $]), d.useEffect(() => {
    var ve, we;
    if (y === null || g === null || v === null) {
      W.current = null;
      return;
    }
    if (!S) {
      W.current = null, (ve = M == null ? void 0 : M.suspend) == null || ve.call(M);
      return;
    }
    p && ((we = M == null ? void 0 : M.suspend) == null || we.call(M));
    const D = W.current, U = D === null || D.compositionId !== v || D.fps !== y || D.playbackRate !== a ? {
      compositionId: v,
      startedTime: performance.now(),
      framesAdvanced: 0,
      frame: m(),
      seekRevision: (O == null ? void 0 : O.revision.current) ?? null,
      fps: y,
      playbackRate: a
    } : D;
    U.frame = ye.Timeline.clampFrameToCompositionRange(U.frame, g), W.current = U;
    let ee = !1, oe = null, fe = !1, ue = null, _ = null;
    const j = () => {
      oe !== null && (U.startedTime += performance.now() - oe, oe = null);
    }, H = () => {
      ue !== null && (ue.type === "raf" ? cancelAnimationFrame(ue.id) : clearTimeout(ue.id), ue = null);
    }, P = () => {
      ee = !0, H(), _ == null || _(), _ = null;
    }, ne = () => {
      var Le, Ae;
      if (ue = null, ee)
        return;
      if (!A()) {
        (Le = M == null ? void 0 : M.suspend) == null || Le.call(M);
        return;
      }
      if (I()) {
        de();
        return;
      }
      !p && !fe && ((Ae = M == null ? void 0 : M.resume) == null || Ae.call(M));
      const xe = performance.now() - U.startedTime, je = u ?? g - 1, Ce = l ?? 0, Re = (O == null ? void 0 : O.revision.current) ?? null;
      Re !== U.seekRevision && (U.frame = m(), U.seekRevision = Re, G.current !== Re && ($(!1), G.current = Re, re.current !== null && (re.current.seekRevision = Re)));
      const Pe = U.frame, { nextFrame: Ne, framesToAdvance: Qe, hasEnded: mt } = j2({
        time: xe,
        currentFrame: Pe,
        playbackSpeed: a,
        fps: y,
        actualFirstFrame: Ce,
        actualLastFrame: je,
        framesAdvanced: U.framesAdvanced,
        shouldLoop: n
      });
      U.framesAdvanced += Qe;
      const ge = mt && !i ? a > 0 ? je : Ce : Ne, Oe = ge !== Pe + Qe;
      if (Oe && !mt && J.current++, U.frame = ge, ge !== Pe ? N((Me) => ({ ...Me, [v]: ge })) : Oe && !mt && ($(!1), re.current !== null && (re.current.jumpRevision = J.current)), mt) {
        P(), C(), E.dispatchEnded();
        return;
      }
      de();
    }, de = () => {
      var je, Ce;
      if (ee)
        return;
      const xe = fe ? null : ((je = M == null ? void 0 : M.getIsResumingAudioContext) == null ? void 0 : je.call(M)) ?? null;
      if (xe !== null && !p) {
        oe = performance.now(), xe.then((Re) => {
          ee || (Re === "failed" && (fe = !0, M == null || M.suspend(), T(!0)), j(), de());
        });
        return;
      }
      if (I()) {
        !p && !fe && ((Ce = M == null ? void 0 : M.suspend) == null || Ce.call(M)), oe = performance.now(), _ = L((Re) => {
          Re.buffering || (_ == null || _(), _ = null, !ee && (j(), $(!0), !p && !fe && (M != null && M._experimentalKeepAudioContextAlive) && M.resume(), de()));
        });
        return;
      }
      if (V.current) {
        ue = {
          type: "timeout",
          id: setTimeout(ne, 1e3 / y)
        };
        return;
      }
      ue = { type: "raf", id: requestAnimationFrame(ne) };
    }, se = O == null ? void 0 : O.subscribe(() => {
      U.startedTime = performance.now(), U.framesAdvanced = 0, oe !== null && (oe = U.startedTime);
    }), ae = L((xe) => {
      xe.buffering && oe === null && !ee && (H(), de());
    });
    de();
    const ce = () => {
      ue !== null && (H(), ne());
    };
    return window.addEventListener("visibilitychange", ce), () => {
      window.removeEventListener("visibilitychange", ce), se == null || se(), ae(), j(), P();
    };
  }, [
    v,
    g,
    y,
    n,
    C,
    S,
    N,
    E,
    a,
    l,
    u,
    i,
    V,
    m,
    I,
    A,
    M,
    T,
    L,
    O,
    p,
    $
  ]), d.useEffect(() => {
    const D = performance.now(), z = D - q.current;
    if (z >= 250) {
      E.dispatchTimeUpdate({ frame: b }), q.current = D;
      return;
    }
    const U = setTimeout(() => {
      E.dispatchTimeUpdate({ frame: b }), q.current = performance.now();
    }, 250 - z);
    return () => clearTimeout(U);
  }, [E, b]), d.useEffect(() => {
    E.dispatchFrameUpdate({ frame: b });
  }, [E, b]);
}, fv = (n) => n ?? "__remotion-player", FR = (n, a) => {
  switch (a.type) {
    case "buffer-start":
      return n.type !== "idle" ? { state: n, effect: null } : a.delayInMilliseconds === 0 ? { state: { type: "showing" }, effect: null } : { state: { type: "pending" }, effect: "start-timer" };
    case "buffer-end":
      return n.type === "idle" ? { state: n, effect: null } : {
        state: { type: "idle" },
        effect: n.type === "pending" ? "clear-timer" : null
      };
    case "delay-elapsed":
      return n.type === "pending" ? { state: { type: "showing" }, effect: null } : { state: n, effect: null };
    default:
      throw new Error("Unhandled buffer indicator event: " + JSON.stringify(a));
  }
}, kR = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  flex: 1,
  height: "100%",
  width: "100%"
}, PR = typeof window > "u" ? pe.useEffect : pe.useLayoutEffect, VR = ({
  children: n,
  renderingOwner: a,
  isReplacingComponent: i
}) => {
  const [l, u] = d.useState(null), s = pe.useRef(null), m = (g, v, b) => {
    const { generation: S } = g;
    queueMicrotask(() => {
      if (!g.active || s.current !== g || !b && S !== g.generation)
        return;
      const C = g.generation;
      u((E) => (E == null ? void 0 : E.owner) === g && E.generation === C ? E : { owner: g, generation: C, error: v });
    });
  }, p = () => {
    const g = {
      renderingOwner: a,
      active: !1,
      firstError: null,
      generation: 0,
      onCancel: (v) => {
        const b = !g.active && g.generation === 0;
        !g.active && !b || g.firstError !== null || (g.firstError = v, b || m(g, v, !1));
      }
    };
    return g;
  }, [h, y] = d.useState(p);
  if (PR(() => (h.active = !0, s.current = h, h.generation === 0 && h.firstError !== null && m(h, h.firstError, !0), () => {
    h.active = !1, h.generation++, h.firstError = null, s.current === h && (s.current = null);
  }), [h]), Object.is(h.renderingOwner, a) || y(p()), !i && Object.is(h.renderingOwner, a) && (l == null ? void 0 : l.owner) === h && l.generation === h.generation)
    throw l.error;
  return /* @__PURE__ */ x.jsx(ye.CancelRenderContext.Provider, {
    value: h.onCancel,
    children: n
  });
};
class o4 extends pe.Component {
  constructor() {
    super(...arguments);
    Ke(this, "state", { hasError: null });
  }
  static getDerivedStateFromError(i) {
    return { hasError: i };
  }
  componentDidCatch(i) {
    this.props.onError(i);
  }
  render() {
    return this.state.hasError ? /* @__PURE__ */ x.jsx("div", {
      style: kR,
      children: this.props.errorFallback({
        error: this.state.hasError
      })
    }) : /* @__PURE__ */ x.jsx(VR, {
      renderingOwner: this.props.renderingOwner,
      isReplacingComponent: this.props.isReplacingComponent,
      children: this.props.children
    });
  }
}
var HR = async () => {
  if (typeof window > "u" || typeof window.crypto > "u" || typeof window.crypto.subtle > "u")
    return null;
  try {
    const n = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(window.location.hostname));
    return Array.from(new Uint8Array(n)).map((a) => a.toString(16).padStart(2, "0")).join("");
  } catch {
    return null;
  }
}, r0 = {
  backgroundColor: "red",
  position: "absolute",
  padding: 12,
  fontFamily: "Arial"
}, UR = [
  "28d262b44cc61fa750f1686b16ad0604dabfe193fbc263eec05c89b7ad4c2cd6",
  "4db1b0a94be33165dfefcb3ba03d04c7a2666dd27c496d3dc9fa41858e94925e",
  "fbc48530bbf245da790f63675e84e06bab38c3b114fab07eb350025119922bdc",
  "7baf10a8932757b1b3a22b3fce10a048747ac2f8eaf638603487e3705b07eb83",
  "8a6c21a598d8c667272b5207c051b85997bf5b45d5fb712378be3f27cd72c6a6",
  "a2f7aaac9c50a9255e7fc376110c4e0bfe153722dc66ed3c5d3bf2a135f65518"
], k2 = !1, BR = () => {
  const [n, a] = pe.useState(!1);
  return d.useEffect(() => {
    k2 || (k2 = !0, HR().then((i) => {
      i && UR.includes(i) && a(!0);
    }).catch(() => {
    }));
  }, []), d.useEffect(() => {
    if (!n)
      return;
    const i = () => {
      if (!document.querySelector(".warning-banner")) {
        const s = document.createElement("div");
        s.className = "warning-banner", Object.assign(s.style, r0, {
          zIndex: "9999",
          cssText: `${r0.cssText} !important;`
        }), s.innerHTML = `
	        <a href="https://github.com/remotion-dev/remotion/pull/4589" style="color: white;">
	          Remotion Unlicensed – Contact hi@remotion.dev
	        </a>
	      `, document.body.appendChild(s);
      }
    }, l = new MutationObserver(() => i());
    return l.observe(document.body, { childList: !0, subtree: !0 }), () => {
      l.disconnect();
    };
  }, [n]), n ? /* @__PURE__ */ x.jsx("div", {
    style: r0,
    className: "warning-banner",
    children: /* @__PURE__ */ x.jsx("a", {
      style: { color: "white" },
      href: "https://github.com/remotion-dev/remotion/pull/4589",
      children: "Remotion Unlicensed – Contact hi@remotion.dev"
    })
  }) : null;
}, l4 = typeof document > "u", qR = (n) => {
  let a = !1;
  return {
    promise: new Promise((l, u) => {
      n.then((s) => {
        if (a) {
          u({ isCanceled: a, value: s });
          return;
        }
        l(s);
      }).catch((s) => {
        u({ isCanceled: a, error: s });
      });
    }),
    cancel: () => {
      a = !0;
    }
  };
}, $R = (n) => new Promise((a) => setTimeout(a, n)), GR = () => {
  const n = d.useRef([]), a = d.useCallback((s) => {
    n.current = [...n.current, s];
  }, []), i = d.useCallback((s) => {
    n.current = n.current.filter((m) => m !== s);
  }, []), l = d.useCallback(() => n.current.map((s) => s.cancel()), []);
  return d.useMemo(() => ({
    appendPendingPromise: a,
    removePendingPromise: i,
    clearPendingPromises: l
  }), [a, l, i]);
}, YR = (n, a, i) => {
  const l = GR(), u = d.useCallback(async (h) => {
    if (h instanceof PointerEvent ? h.pointerType === "touch" : h.nativeEvent.pointerType === "touch") {
      n(h);
      return;
    }
    l.clearPendingPromises();
    const y = qR($R(200));
    l.appendPendingPromise(y);
    try {
      await y.promise, l.removePendingPromise(y), n(h);
    } catch (g) {
      const v = g;
      if (l.removePendingPromise(y), !v.isCanceled)
        throw v.error;
    }
  }, [l, n]), s = d.useCallback(() => {
    document.addEventListener("pointerup", (h) => {
      u(h);
    }, {
      once: !0
    });
  }, [u]), m = d.useCallback(() => {
    l.clearPendingPromises(), a();
  }, [l, a]);
  return d.useMemo(() => i ? { handlePointerDown: s, handleDoubleClick: m } : { handlePointerDown: n, handleDoubleClick: () => {
  } }, [i, m, s, n]);
}, $0 = pe.version.split(".")[0];
if ($0 === "0")
  throw new Error(`Version ${$0} of "react" is not supported by Remotion`);
var KR = parseInt($0, 10) >= 18, XR = ({
  controls: n,
  style: a,
  loop: i,
  autoPlay: l,
  allowFullscreen: u,
  inputProps: s,
  clickToPlay: m,
  showVolumeControls: p,
  doubleClickToFullscreen: h,
  spaceKeyToPlayOrPause: y,
  errorFallback: g,
  renderingOwner: v,
  isReplacingComponent: b,
  playbackRate: S,
  renderLoading: C,
  renderPoster: E,
  className: A,
  moveToBeginningWhenEnded: N,
  showPosterWhenUnplayed: M,
  showPosterWhenEnded: T,
  showPosterWhenPaused: I,
  showPosterWhenBuffering: L,
  showPosterWhenBufferingAndPaused: O,
  initiallyShowControls: k,
  renderFullscreen: V,
  renderPlayPauseButton: q,
  renderMuteButton: X,
  renderVolumeSlider: G,
  renderCustomControls: J,
  alwaysShowControls: Y,
  showPlaybackRateControl: W,
  posterFillMode: re,
  bufferStateDelayInMilliseconds: $,
  hideControlsWhenPointerDoesntMove: D,
  overflowVisible: z,
  browserMediaControlsBehavior: U,
  overrideInternalClassName: ee,
  noSuspense: oe
}, fe) => {
  const { inFrame: ue, outFrame: _ } = d.useContext(uv), j = ye.useUnsafeVideoConfig(), H = ye.useVideo(), P = d.useRef(null), ne = cv(P, {
    triggerOnWindowResize: !1,
    shouldApplyCssTransforms: !1
  }), [de, se] = d.useState(!1), [ae, ce] = d.useState(l), [ve, we] = d.useState(() => !1), [xe, je] = d.useState(!1), [Ce, Re] = d.useState(!1), Pe = d.useMemo(() => typeof document > "u" ? !1 : !!(document.fullscreenEnabled || document.webkitFullscreenEnabled), []), Ne = od(), Qe = ye.usePlaying(), mt = ye.Timeline.useTimelinePosition(), ge = d.useCallback((Ve) => {
    Ne.isPlaying() || (Re(!0), Ne.play(Ve));
  }, [Ne]), [Oe, Le] = ye.usePlayerMutedState(), [Ae, Me] = ye.useMediaVolumeState(), Ht = d.useContext(_2), ht = d.useRef(null);
  d.useEffect(() => {
    Ne.emitter.dispatchVolumeChange(Ae);
  }, [Ne.emitter, Ae]);
  const Ct = Oe || Ae === 0;
  d.useEffect(() => {
    Ne.emitter.dispatchMuteChange({
      isMuted: Ct
    });
  }, [Ne.emitter, Ct]), jR({
    loop: i,
    playbackRate: S,
    moveToBeginningWhenEnded: N,
    inFrame: ue,
    outFrame: _,
    getCurrentFrame: Ne.getCurrentFrame,
    browserMediaControlsBehavior: U,
    muted: Ct
  }), d.useEffect(() => {
    de && !Qe && (se(!1), ge());
  }, [de, ge, Qe]), d.useEffect(() => {
    const { current: Ve } = P;
    if (!Ve)
      return;
    const Fe = () => {
      const Ot = document.fullscreenElement === Ve || document.webkitFullscreenElement === Ve;
      we(Ot);
    };
    return document.addEventListener("fullscreenchange", Fe), document.addEventListener("webkitfullscreenchange", Fe), () => {
      document.removeEventListener("fullscreenchange", Fe), document.removeEventListener("webkitfullscreenchange", Fe);
    };
  }, []);
  const Mt = d.useCallback((Ve) => {
    Ne.isPlaying() ? Ne.pause() : ge(Ve);
  }, [ge, Ne]), Bt = d.useCallback(() => {
    if (!u)
      throw new Error("allowFullscreen is false");
    if (!Pe)
      throw new Error("Browser doesnt support fullscreen");
    if (!P.current)
      throw new Error("No player ref found");
    P.current.webkitRequestFullScreen ? P.current.webkitRequestFullScreen() : P.current.requestFullscreen();
  }, [u, Pe]), it = d.useCallback(() => {
    document.webkitExitFullscreen ? document.webkitExitFullscreen() : document.exitFullscreen();
  }, []);
  d.useEffect(() => {
    const { current: Ve } = P;
    if (!Ve)
      return;
    const Fe = () => {
      const Ot = document.webkitFullscreenElement ?? document.fullscreenElement;
      Ot && Ot === P.current ? Ne.emitter.dispatchFullscreenChange({
        isFullscreen: !0
      }) : Ne.emitter.dispatchFullscreenChange({
        isFullscreen: !1
      });
    };
    return Ve.addEventListener("webkitfullscreenchange", Fe), Ve.addEventListener("fullscreenchange", Fe), () => {
      Ve.removeEventListener("webkitfullscreenchange", Fe), Ve.removeEventListener("fullscreenchange", Fe);
    };
  }, [Ne.emitter]);
  const ot = (j == null ? void 0 : j.durationInFrames) ?? 1, pt = d.useMemo(() => !j || !ne ? null : JS({
    canvasSize: ne,
    compositionHeight: j.height,
    compositionWidth: j.width,
    previewSize: "auto"
  }), [ne, j]), Ze = (pt == null ? void 0 : pt.scale) ?? 1, ln = d.useMemo(() => ({ rootRef: ht, scale: Ze }), [Ze]), At = d.useRef(!1);
  d.useEffect(() => {
    if (!At.current) {
      At.current = !0;
      return;
    }
    Ne.emitter.dispatchScaleChange(Ze);
  }, [Ne.emitter, Ze]);
  const { subscribeBuffering: wt, isBuffering: bn } = d.useContext(ye.SetTimelineContext), [ar, vt] = d.useState({
    type: "idle"
  }), gt = ar.type === "showing";
  d.useEffect(() => {
    let Ve = { type: "idle" }, Fe = null;
    const Ot = (Sr) => {
      const { state: qt, effect: yt } = FR(Ve, Sr);
      yt === "start-timer" ? Fe = setTimeout(() => {
        Fe = null, Ot({ type: "delay-elapsed" });
      }, $) : yt === "clear-timer" && Fe !== null && (clearTimeout(Fe), Fe = null), qt.type !== Ve.type && (Ve = qt, vt(qt));
    }, or = wt((Sr) => {
      Ot(Sr.buffering ? {
        type: "buffer-start",
        delayInMilliseconds: $
      } : { type: "buffer-end" });
    });
    return bn() && Ot({
      type: "buffer-start",
      delayInMilliseconds: $
    }), () => {
      or(), Fe !== null && clearTimeout(Fe), vt({ type: "idle" });
    };
  }, [$, bn, wt]), d.useImperativeHandle(fe, () => {
    const Ve = {
      play: ge,
      pause: () => {
        se(!1), Ne.pause();
      },
      toggle: Mt,
      getContainerNode: () => P.current,
      getCurrentFrame: Ne.getCurrentFrame,
      isPlaying: Ne.isPlaying,
      seekTo: (Fe) => {
        const Ot = ot - 1, or = Math.max(0, Math.min(Ot, Fe));
        Ne.isPlaying() && (se(or !== Ot || i), Ne.pause()), or === Ot && !i && Ne.emitter.dispatchEnded(), Ne.seek(or);
      },
      isFullscreen: () => {
        const { current: Fe } = P;
        return Fe ? document.fullscreenElement === Fe || document.webkitFullscreenElement === Fe : !1;
      },
      requestFullscreen: Bt,
      exitFullscreen: it,
      getVolume: () => Oe ? 0 : Ae,
      setVolume: (Fe) => {
        if (typeof Fe != "number")
          throw new TypeError(`setVolume() takes a number, got value of type ${typeof Fe}`);
        if (isNaN(Fe))
          throw new TypeError("setVolume() got a number that is NaN. Volume must be between 0 and 1.");
        if (Fe < 0 || Fe > 1)
          throw new TypeError(`setVolume() got a number that is out of range. Must be between 0 and 1, got ${Fe}`);
        Me(Fe);
      },
      isMuted: () => Ct,
      mute: () => {
        Le(!0);
      },
      unmute: () => {
        Le(!1);
      },
      getScale: () => Ze,
      pauseAndReturnToPlayStart: () => {
        Ne.pauseAndReturnToPlayStart();
      }
    };
    return Object.assign(Ne.emitter, Ve);
  }, [
    ot,
    it,
    i,
    Oe,
    Ct,
    Ae,
    Ne,
    ge,
    Bt,
    Le,
    Me,
    Mt,
    Ze
  ]);
  const st = H ? H.component : null, Dt = d.useMemo(() => e4({
    canvasSize: ne,
    config: j,
    style: a,
    overflowVisible: z,
    layout: pt
  }), [ne, j, pt, z, a]), St = d.useMemo(() => n4({ config: j, layout: pt, scale: Ze, overflowVisible: z }), [j, pt, z, Ze]), fn = d.useMemo(() => t4({
    config: j,
    layout: pt,
    scale: Ze,
    overflowVisible: z
  }), [j, pt, z, Ze]), It = Ne.pause, Nt = Ne.emitter.dispatchError, un = d.useCallback((Ve) => {
    It(), Nt(Ve);
  }, [Nt, It]), zt = d.useCallback((Ve) => {
    Ve.stopPropagation(), Bt();
  }, [Bt]), Zi = d.useCallback((Ve) => {
    Ve.stopPropagation(), it();
  }, [it]), ha = d.useCallback((Ve) => {
    (Ve instanceof MouseEvent ? Ve.button === 2 : Ve.nativeEvent.button) || Mt(Ve);
  }, [Mt]), Wi = d.useCallback(() => {
    je(!0);
  }, []), ir = d.useCallback(() => {
    je(!1);
  }, []), On = d.useCallback(() => {
    ve ? it() : Bt();
  }, [it, ve, Bt]), { handlePointerDown: wn, handleDoubleClick: Xt } = YR(ha, On, h && u && Pe);
  d.useEffect(() => {
    ae && (Re(!0), Ne.playAsAutoPlay(), ce(!1));
  }, [Ne, ae]);
  const Hr = d.useMemo(() => C ? C({
    height: Dt.height,
    width: Dt.width,
    isBuffering: gt
  }) : null, [Dt.height, Dt.width, C, gt]), br = d.useMemo(() => ({
    type: "scale",
    scale: Ze
  }), [Ze]);
  if (!j)
    return null;
  const Vn = E ? E({
    height: re === "player-size" ? Dt.height : j.height,
    width: re === "player-size" ? Dt.width : j.width,
    isBuffering: gt
  }) : null;
  if (Vn === void 0)
    throw new TypeError("renderPoster() must return a React element, but undefined was returned");
  const pa = Vn && [
    I && !Qe && !xe,
    T && mt === ot - 1 && !Qe,
    M && !Ce && !Qe,
    L && gt && Qe,
    O && gt && !Qe
  ].some(Boolean), { left: Ji, top: va, width: wr, height: eo, ...ga } = St, dn = /* @__PURE__ */ x.jsxs(x.Fragment, {
    children: [
      /* @__PURE__ */ x.jsxs("div", {
        style: St,
        onPointerDown: m ? wn : void 0,
        onDoubleClick: h ? Xt : void 0,
        children: [
          /* @__PURE__ */ x.jsxs("div", {
            ref: ht,
            style: fn,
            className: fv(ee),
            children: [
              st ? /* @__PURE__ */ x.jsx(o4, {
                onError: un,
                errorFallback: g,
                renderingOwner: v,
                isReplacingComponent: b,
                children: /* @__PURE__ */ x.jsx(ye.CurrentScaleContext.Provider, {
                  value: br,
                  children: /* @__PURE__ */ x.jsx(_2.Provider, {
                    value: null,
                    children: /* @__PURE__ */ x.jsx(st, {
                      ...(H == null ? void 0 : H.props) ?? {},
                      ...s ?? {}
                    })
                  })
                })
              }) : null,
              pa && re === "composition-size" ? /* @__PURE__ */ x.jsx("div", {
                style: {
                  ...ga,
                  width: j.width,
                  height: j.height
                },
                onPointerDown: m ? wn : void 0,
                onDoubleClick: h ? Xt : void 0,
                children: Vn
              }) : null
            ]
          }),
          /* @__PURE__ */ x.jsx(BR, {}),
          /* @__PURE__ */ x.jsx(KT.Provider, {
            value: ln,
            children: Ht
          })
        ]
      }),
      pa && re === "player-size" ? /* @__PURE__ */ x.jsx("div", {
        style: St,
        onPointerDown: m ? wn : void 0,
        onDoubleClick: h ? Xt : void 0,
        children: Vn
      }) : null,
      n ? /* @__PURE__ */ x.jsx(OR, {
        fps: j.fps,
        playing: Qe,
        toggle: Mt,
        durationInFrames: j.durationInFrames,
        containerRef: P,
        onFullscreenButtonClick: zt,
        isFullscreen: ve,
        allowFullscreen: u,
        showVolumeControls: p,
        onExitFullscreenButtonClick: Zi,
        spaceKeyToPlayOrPause: y,
        onSeekEnd: ir,
        onSeekStart: Wi,
        inFrame: ue,
        outFrame: _,
        initiallyShowControls: k,
        canvasSize: ne,
        renderFullscreenButton: V,
        renderPlayPauseButton: q,
        alwaysShowControls: Y,
        showPlaybackRateControl: W,
        buffering: gt,
        hideControlsWhenPointerDoesntMove: D,
        onDoubleClick: h ? Xt : void 0,
        onPointerDown: m ? wn : void 0,
        renderMuteButton: X,
        renderVolumeSlider: G,
        renderCustomControls: J
      }) : null
    ]
  });
  return oe || l4 && !KR ? /* @__PURE__ */ x.jsx("div", {
    ref: P,
    style: Dt,
    className: A,
    children: dn
  }) : /* @__PURE__ */ x.jsx("div", {
    ref: P,
    style: Dt,
    className: A,
    children: /* @__PURE__ */ x.jsx(d.Suspense, {
      fallback: Hr,
      children: dn
    })
  });
}, QR = d.forwardRef(XR), u4 = "remotion.volumePreference", ZR = (n, a, i) => {
  if (!(typeof window > "u"))
    try {
      window.localStorage.setItem(i ?? u4, String(n));
    } catch (l) {
      ye.Log.error({ logLevel: a, tag: null }, "Could not persist volume", l);
    }
}, WR = (n) => {
  if (typeof window > "u")
    return 1;
  try {
    const a = window.localStorage.getItem(n ?? u4);
    return a ? Number(a) : 1;
  } catch {
    return 1;
  }
}, dv = "player-comp", s4 = ({
  children: n,
  timelineContext: a,
  playbackRateContext: i,
  preservePitch: l,
  fps: u,
  compositionHeight: s,
  compositionWidth: m,
  durationInFrames: p,
  component: h,
  numberOfSharedAudioTags: y,
  initiallyMuted: g,
  logLevel: v,
  audioLatencyHint: b,
  preferredEffectBackend: S,
  sampleRate: C,
  volumePersistenceKey: E,
  initialVolume: A,
  inputProps: N,
  audioEnabled: M,
  _experimentalKeepAudioContextAlive: T
}) => {
  const I = A === void 0, L = d.useMemo(() => ({
    compositions: [
      {
        component: h,
        durationInFrames: p,
        height: s,
        width: m,
        fps: u,
        id: dv,
        order: null,
        folderName: null,
        parentFolderName: null,
        schema: null,
        calculateMetadata: null,
        stack: null
      }
    ],
    folders: [],
    currentAssetMetadata: null,
    currentCompositionMetadata: {
      defaultCodec: null,
      defaultOutName: null,
      defaultPixelFormat: null,
      defaultProResProfile: null,
      defaultSampleRate: null,
      defaultVideoImageFormat: null,
      durationInFrames: p,
      fps: u,
      height: s,
      width: m,
      props: N
    },
    canvasContent: { type: "composition", compositionId: "player-comp" }
  }), [
    h,
    p,
    s,
    m,
    u,
    N
  ]), [O, k] = d.useState(() => g), [V, q] = d.useState(() => I ? WR(E ?? null) : A), X = d.useMemo(() => ({
    playerMuted: O,
    mediaVolume: V
  }), [O, V]), G = d.useRef(!1), J = G.current || M && !O && V > 0;
  G.current = J;
  const Y = d.useCallback((D) => {
    q(D), I && ZR(D, v, E ?? null);
  }, [I, v, E]), W = d.useMemo(() => ({
    setPlayerMuted: k,
    setMediaVolume: Y
  }), [Y]), re = d.useMemo(() => ({
    logLevel: v,
    mountTime: Date.now()
  }), [v]), $ = d.useMemo(() => ({
    isPlayer: !0,
    isRendering: !1,
    isStudio: !1,
    isClientSideRendering: !1,
    isReadOnlyStudio: !1
  }), []);
  return /* @__PURE__ */ x.jsx(ye.RemotionEnvironmentContext.Provider, {
    value: $,
    children: /* @__PURE__ */ x.jsx(ye.LogLevelContext.Provider, {
      value: re,
      children: /* @__PURE__ */ x.jsx(ye.CanUseRemotionHooksProvider, {
        children: /* @__PURE__ */ x.jsx(ye.AbsoluteTimeContext.Provider, {
          value: a,
          children: /* @__PURE__ */ x.jsx(ye.PlaybackRateContext.Provider, {
            value: i,
            children: /* @__PURE__ */ x.jsx(ye.PlaybackPitchContext.Provider, {
              value: l,
              children: /* @__PURE__ */ x.jsx(ye.TimelineContext.Provider, {
                value: a,
                children: /* @__PURE__ */ x.jsx(ye.CompositionManager.Provider, {
                  value: L,
                  children: /* @__PURE__ */ x.jsx(ye.VideoProvider, {
                    children: /* @__PURE__ */ x.jsx(ye.PrefetchProvider, {
                      children: /* @__PURE__ */ x.jsx(ye.DurationsContextProvider, {
                        children: /* @__PURE__ */ x.jsx(ye.MediaVolumeContext.Provider, {
                          value: X,
                          children: /* @__PURE__ */ x.jsx(ye.SetMediaVolumeContext.Provider, {
                            value: W,
                            children: /* @__PURE__ */ x.jsx(ye.BufferingProvider, {
                              children: /* @__PURE__ */ x.jsx(ye.SharedAudioContextProvider, {
                                audioLatencyHint: b,
                                audioEnabled: J,
                                previewSampleRate: C,
                                _experimentalKeepAudioContextAlive: T,
                                children: /* @__PURE__ */ x.jsx(ye.SharedAudioTagsContextProvider, {
                                  numberOfAudioTags: y,
                                  children: /* @__PURE__ */ x.jsx(ye.PreferredEffectBackendContext.Provider, {
                                    value: ye.validatePreferredEffectBackend(S),
                                    children: n
                                  })
                                })
                              })
                            })
                          })
                        })
                      })
                    })
                  })
                })
              })
            })
          })
        })
      })
    })
  });
}, P2 = !1, JR = (n, a) => {
  n || P2 || (P2 = !0, ye.Log.warn({ logLevel: a, tag: null }, "Note: Some companies are required to obtain a license to use Remotion. See: https://remotion.dev/license\nPass the `acknowledgeRemotionLicense` prop to `<Player />` function to make this message disappear."));
}, V2 = (n, a) => {
  if (typeof n > "u" || n === null)
    return n ?? null;
  if (typeof n != "number")
    throw new TypeError(`"${a}" must be a number, but is ${JSON.stringify(n)}`);
  if (Number.isNaN(n))
    throw new TypeError(`"${a}" must not be NaN, but is ${JSON.stringify(n)}`);
  if (!Number.isFinite(n))
    throw new TypeError(`"${a}" must be finite, but is ${JSON.stringify(n)}`);
  if (n % 1 !== 0)
    throw new TypeError(`"${a}" must be an integer, but is ${JSON.stringify(n)}`);
  return n;
}, eM = ({
  inFrame: n,
  durationInFrames: a,
  outFrame: i
}) => {
  const l = V2(n, "inFrame"), u = V2(i, "outFrame");
  if (!(l === null && u === null)) {
    if (l !== null && l > a - 1)
      throw new Error("inFrame must be less than (durationInFrames - 1), but is " + l);
    if (u !== null && u > a - 1)
      throw new Error("outFrame must be less than (durationInFrames - 1), but is " + u);
    if (l !== null && l < 0)
      throw new Error("inFrame must be greater than 0, but is " + l);
    if (u !== null && u <= 0)
      throw new Error(`outFrame must be greater than 0, but is ${u}. If you want to render a single frame, use <Thumbnail /> instead.`);
    if (u !== null && l !== null && u <= l)
      throw new Error("outFrame must be greater than inFrame, but is " + u + " <= " + l);
  }
}, tM = ({
  initialFrame: n,
  durationInFrames: a
}) => {
  if (typeof a != "number")
    throw new Error(`\`durationInFrames\` must be a number, but is ${JSON.stringify(a)}`);
  if (!(typeof n > "u")) {
    if (typeof n != "number")
      throw new Error(`\`initialFrame\` must be a number, but is ${JSON.stringify(n)}`);
    if (Number.isNaN(n))
      throw new Error("`initialFrame` must be a number, but is NaN");
    if (!Number.isFinite(n))
      throw new Error("`initialFrame` must be a number, but is Infinity");
    if (n % 1 !== 0)
      throw new Error(`\`initialFrame\` must be an integer, but is ${JSON.stringify(n)}`);
    if (n > a - 1)
      throw new Error(`\`initialFrame\` must be less or equal than \`durationInFrames - 1\`, but is ${JSON.stringify(n)}`);
  }
}, nM = (n) => {
  if (n !== void 0) {
    if (n > 10)
      throw new Error(`The highest possible playback rate is 10. You passed: ${n}`);
    if (n < -10)
      throw new Error(`The lowest possible playback rate is -10. You passed: ${n}`);
    if (n === 0)
      throw new Error("A playback rate of 0 is not supported.");
  }
}, rM = ol.validateFps, H2 = ol.validateDimension, aM = ol.validateDurationInFrames, iM = ol.validateDefaultAndInputProps, oM = (n) => "component" in n ? n.component : null, lM = ({ onTimelineSequenceChange: n }) => {
  const a = pe.useContext(ye.SequenceRegistryContext);
  return d.useLayoutEffect(() => {
    if (a === null)
      throw new Error("Timeline sequence observer requires a sequence registry");
    const i = () => n(a.getSnapshot()), l = a.subscribe(i);
    return i(), l;
  }, [n, a]), null;
}, uM = ({
  durationInFrames: n,
  compositionHeight: a,
  compositionWidth: i,
  fps: l,
  inputProps: u,
  style: s,
  controls: m = !1,
  loop: p = !1,
  autoPlay: h = !1,
  showVolumeControls: y = !0,
  allowFullscreen: g = !0,
  clickToPlay: v,
  doubleClickToFullscreen: b = !1,
  spaceKeyToPlayOrPause: S = !0,
  moveToBeginningWhenEnded: C = !0,
  numberOfSharedAudioTags: E = 5,
  errorFallback: A = () => "⚠️",
  playbackRate: N = 1,
  preservePitch: M = !1,
  renderLoading: T,
  className: I,
  showPosterWhenUnplayed: L,
  showPosterWhenEnded: O,
  showPosterWhenPaused: k,
  showPosterWhenBuffering: V,
  showPosterWhenBufferingAndPaused: q,
  initialFrame: X,
  renderPoster: G,
  inFrame: J,
  outFrame: Y,
  initiallyShowControls: W,
  renderFullscreenButton: re,
  renderPlayPauseButton: $,
  renderVolumeSlider: D,
  renderCustomControls: z,
  alwaysShowControls: U = !1,
  initiallyMuted: ee = !1,
  showPlaybackRateControl: oe = !1,
  posterFillMode: fe = "player-size",
  bufferStateDelayInMilliseconds: ue,
  defaultPremountInSeconds: _ = ol.DEFAULT_PREMOUNT_IN_SECONDS,
  hideControlsWhenPointerDoesntMove: j = !0,
  overflowVisible: H = !1,
  renderMuteButton: P,
  browserMediaControlsBehavior: ne,
  overrideInternalClassName: de,
  logLevel: se = "info",
  noSuspense: ae,
  acknowledgeRemotionLicense: ce,
  audioLatencyHint: ve = "playback",
  preferredEffectBackend: we = "auto",
  sampleRate: xe = 48e3,
  volumePersistenceKey: je,
  initialVolume: Ce,
  _experimentalKeepAudioContextAlive: Re = !1,
  ...Pe
}, Ne) => {
  ol.validateDefaultPremountInSeconds(_), typeof window < "u" && (window.remotion_isPlayer = !0);
  const Qe = pe.useContext(_R);
  if (Pe.defaultProps !== void 0)
    throw new Error("The <Player /> component does not accept `defaultProps`, but some were passed. Use `inputProps` instead.");
  const mt = oM(Pe);
  if ((mt == null ? void 0 : mt.type) === ff)
    throw new TypeError("'component' should not be an instance of <Composition/>. Pass the React component directly, and set the duration, fps and dimensions as separate props. See https://www.remotion.dev/docs/player/examples for an example.");
  if (mt === ff)
    throw new TypeError("'component' must not be the 'Composition' component. Pass your own React component directly, and set the duration, fps and dimensions as separate props. See https://www.remotion.dev/docs/player/examples for an example.");
  d.useState(() => JR(!!ce, se));
  const {
    component: ge,
    renderingOwner: Oe,
    isReplacingComponent: Le
  } = ye.useLazyComponentWithOwner({
    compProps: Pe,
    componentName: "Player",
    noSuspense: !!ae
  }), Ae = ge;
  tM({ initialFrame: X, durationInFrames: n });
  const [Me, Ht] = d.useState(() => ({
    [dv]: X ?? 0
  })), ht = ye.useTimelineSeek(Ht), Ct = d.useRef(Me);
  Ct.current = Me;
  const Mt = d.useRef(null), Bt = d.useRef([]), it = d.useMemo(() => ye.createRuntimeValueStore({ playing: !1 }), []), ot = d.useMemo(() => ye.createRuntimeValueStore({ buffering: !1 }), []), pt = d.useCallback(() => it.store.getSnapshot().playing, [it]), Ze = d.useCallback(() => ot.store.getSnapshot().buffering, [ot]), [ln, At] = d.useState(N);
  if (typeof a != "number")
    throw new TypeError(`'compositionHeight' must be a number but got '${typeof a}' instead`);
  if (typeof i != "number")
    throw new TypeError(`'compositionWidth' must be a number but got '${typeof i}' instead`);
  if (H2(a, "compositionHeight", "of the <Player /> component"), H2(i, "compositionWidth", "of the <Player /> component"), aM(n, {
    component: "of the <Player/> component",
    allowFloats: !1
  }), rM(l, "as a prop of the <Player/> component", !1), iM(u, "inputProps", null), eM({
    durationInFrames: n,
    inFrame: J,
    outFrame: Y
  }), typeof m != "boolean" && typeof m < "u")
    throw new TypeError(`'controls' must be a boolean or undefined but got '${typeof m}' instead`);
  if (typeof M != "boolean")
    throw new TypeError(`'preservePitch' must be a boolean but got '${typeof M}' instead`);
  if (typeof h != "boolean" && typeof h < "u")
    throw new TypeError(`'autoPlay' must be a boolean or undefined but got '${typeof h}' instead`);
  if (typeof p != "boolean" && typeof p < "u")
    throw new TypeError(`'loop' must be a boolean or undefined but got '${typeof p}' instead`);
  if (typeof b != "boolean" && typeof b < "u")
    throw new TypeError(`'doubleClickToFullscreen' must be a boolean or undefined but got '${typeof b}' instead`);
  if (typeof y != "boolean" && typeof y < "u")
    throw new TypeError(`'showVolumeControls' must be a boolean or undefined but got '${typeof y}' instead`);
  if (typeof g != "boolean" && typeof g < "u")
    throw new TypeError(`'allowFullscreen' must be a boolean or undefined but got '${typeof g}' instead`);
  if (typeof v != "boolean" && typeof v < "u")
    throw new TypeError(`'clickToPlay' must be a boolean or undefined but got '${typeof v}' instead`);
  if (typeof S != "boolean" && typeof S < "u")
    throw new TypeError(`'spaceKeyToPlayOrPause' must be a boolean or undefined but got '${typeof S}' instead`);
  if (typeof xe != "number" || !Number.isFinite(xe) || Number.isNaN(xe) || xe <= 0 || xe % 1 !== 0)
    throw new TypeError(`'sampleRate' must be a positive integer but got '${xe}' instead`);
  if (typeof Ce < "u" && typeof Ce != "number")
    throw new TypeError(`'initialVolume' must be a number or undefined but got '${typeof Ce}' instead`);
  if (typeof Ce == "number" && (!Number.isFinite(Ce) || Number.isNaN(Ce) || Ce < 0 || Ce > 1))
    throw new TypeError(`'initialVolume' must be between 0 and 1 but got '${Ce}' instead`);
  if (typeof E != "number" || E % 1 !== 0 || !Number.isFinite(E) || Number.isNaN(E) || E < 0)
    throw new TypeError(`'numberOfSharedAudioTags' must be an integer but got '${E}' instead`);
  nM(ln), d.useEffect(() => {
    At(N);
  }, [N]), d.useImperativeHandle(Ne, () => Mt.current, []), d.useState(() => {
    ye.playbackLogging({
      logLevel: se,
      message: `[player] Mounting <Player>. User agent = ${typeof navigator > "u" ? "server" : navigator.userAgent}`,
      tag: "player",
      mountTime: Date.now()
    });
  });
  const wt = d.useMemo(() => ({
    frame: Me,
    isPlaying: pt,
    isInsideFreeze: !1,
    audioAndVideoTags: Bt
  }), [Me, pt]), bn = d.useMemo(() => ({
    playbackRate: ln,
    setPlaybackRate: At
  }), [ln]), ar = d.useMemo(() => ({
    setFrameWithoutSeek: Ht,
    seek: ht,
    setPlaying: (St) => {
      const fn = it.store.getSnapshot().playing, It = typeof St == "function" ? St(fn) : St;
      fn !== It && it.setSnapshot({ playing: It });
    },
    setBuffering: (St) => {
      Ze() !== St && ot.setSnapshot({ buffering: St });
    },
    subscribePlaying: it.store.subscribe,
    subscribeBuffering: ot.store.subscribe,
    isPlaying: pt,
    isBuffering: Ze,
    frameRef: Ct,
    audioAndVideoTags: Bt
  }), [
    ot,
    ht,
    Ht,
    Ct,
    it,
    Ze,
    pt
  ]);
  typeof window < "u" && d.useLayoutEffect(() => {
    ye.CSSUtils.injectCSS(ye.CSSUtils.makeDefaultPreviewCSS(`.${fv(de)}`, "#fff"));
  }, [de]);
  const vt = d.useMemo(() => ({ inFrame: J ?? null, outFrame: Y ?? null }), [J, Y]), gt = d.useMemo(() => u ?? {}, [u]), st = d.useMemo(() => ne ?? {
    mode: "prevent-media-session"
  }, [ne]), Dt = /* @__PURE__ */ x.jsx(ye.IsPlayerContextProvider, {
    children: /* @__PURE__ */ x.jsx(ye.SetTimelineContext.Provider, {
      value: ar,
      children: /* @__PURE__ */ x.jsx(s4, {
        timelineContext: wt,
        playbackRateContext: bn,
        preservePitch: M,
        component: Ae,
        compositionHeight: a,
        compositionWidth: i,
        durationInFrames: n,
        fps: l,
        numberOfSharedAudioTags: E,
        initiallyMuted: ee,
        logLevel: se,
        audioLatencyHint: ve,
        preferredEffectBackend: we,
        sampleRate: xe,
        _experimentalKeepAudioContextAlive: Re,
        volumePersistenceKey: je,
        initialVolume: Ce,
        inputProps: gt,
        audioEnabled: !0,
        children: /* @__PURE__ */ x.jsx(ZT, {
          currentPlaybackRate: ln,
          children: /* @__PURE__ */ x.jsx(QR, {
            ref: Mt,
            posterFillMode: fe,
            renderLoading: T,
            autoPlay: !!h,
            loop: !!p,
            controls: !!m,
            errorFallback: A,
            renderingOwner: Oe,
            isReplacingComponent: Le,
            style: s,
            inputProps: gt,
            allowFullscreen: !!g,
            moveToBeginningWhenEnded: !!C,
            clickToPlay: typeof v == "boolean" ? v : !!m,
            showVolumeControls: !!y,
            doubleClickToFullscreen: !!b,
            spaceKeyToPlayOrPause: !!S,
            playbackRate: ln,
            className: I ?? void 0,
            showPosterWhenUnplayed: !!L,
            showPosterWhenEnded: !!O,
            showPosterWhenPaused: !!k,
            showPosterWhenBuffering: !!V,
            showPosterWhenBufferingAndPaused: !!q,
            renderPoster: G,
            initiallyShowControls: W ?? !0,
            renderFullscreen: re ?? null,
            renderPlayPauseButton: $ ?? null,
            renderMuteButton: P ?? null,
            renderVolumeSlider: D ?? null,
            renderCustomControls: z ?? null,
            alwaysShowControls: U,
            showPlaybackRateControl: oe,
            bufferStateDelayInMilliseconds: ue ?? 300,
            hideControlsWhenPointerDoesntMove: j,
            overflowVisible: H,
            browserMediaControlsBehavior: st,
            overrideInternalClassName: de ?? void 0,
            noSuspense: !!ae
          })
        })
      })
    })
  });
  return /* @__PURE__ */ x.jsx(uv.Provider, {
    value: vt,
    children: /* @__PURE__ */ x.jsx(ye.DefaultPremountContext.Provider, {
      value: _,
      children: Qe ? /* @__PURE__ */ x.jsx(ye.SequenceRegistrationContext.Provider, {
        value: !0,
        children: /* @__PURE__ */ x.jsxs(ye.SequenceManagerProvider, {
          children: [
            /* @__PURE__ */ x.jsx(lM, {
              onTimelineSequenceChange: Qe
            }),
            Dt
          ]
        })
      }) : Dt
    })
  });
}, sM = d.forwardRef, cM = sM(uM), fM = () => {
  const n = d.useContext(a4);
  if (!n)
    throw new TypeError("Expected Player event emitter context");
  return d.useMemo(() => ({
    emitter: n
  }), [n]);
}, G0 = pe.version.split(".")[0];
if (G0 === "0")
  throw new Error(`Version ${G0} of "react" is not supported by Remotion`);
var dM = parseInt(G0, 10) >= 18, mM = ({
  style: n,
  inputProps: a,
  errorFallback: i,
  renderingOwner: l,
  isReplacingComponent: u,
  renderLoading: s,
  className: m,
  overflowVisible: p,
  noSuspense: h,
  overrideInternalClassName: y
}, g) => {
  const v = ye.useUnsafeVideoConfig(), b = ye.useVideo(), S = d.useRef(null), C = cv(S, {
    triggerOnWindowResize: !1,
    shouldApplyCssTransforms: !1
  }), E = d.useMemo(() => !v || !C ? null : JS({
    canvasSize: C,
    compositionHeight: v.height,
    compositionWidth: v.width,
    previewSize: "auto"
  }), [C, v]), A = (E == null ? void 0 : E.scale) ?? 1, N = fM();
  i4(N.emitter), d.useImperativeHandle(g, () => {
    const X = {
      getContainerNode: () => S.current,
      getScale: () => A
    };
    return Object.assign(N.emitter, X);
  }, [A, N.emitter]);
  const M = b ? b.component : null, T = d.useMemo(() => e4({
    config: v,
    style: n,
    canvasSize: C,
    overflowVisible: p,
    layout: E
  }), [C, v, E, p, n]), I = d.useMemo(() => n4({ config: v, layout: E, scale: A, overflowVisible: p }), [v, E, p, A]), L = d.useMemo(() => t4({
    config: v,
    layout: E,
    scale: A,
    overflowVisible: p
  }), [v, E, p, A]), O = d.useCallback((X) => {
    N.emitter.dispatchError(X);
  }, [N.emitter]), k = d.useMemo(() => s ? s({
    height: T.height,
    width: T.width,
    isBuffering: !1
  }) : null, [T.height, T.width, s]), V = d.useMemo(() => ({
    type: "scale",
    scale: A
  }), [A]);
  if (!v)
    return null;
  const q = /* @__PURE__ */ x.jsx("div", {
    style: I,
    children: /* @__PURE__ */ x.jsx("div", {
      style: L,
      className: fv(y),
      children: M ? /* @__PURE__ */ x.jsx(o4, {
        onError: O,
        errorFallback: i,
        renderingOwner: l,
        isReplacingComponent: u,
        children: /* @__PURE__ */ x.jsx(ye.CurrentScaleContext.Provider, {
          value: V,
          children: /* @__PURE__ */ x.jsx(M, {
            ...(b == null ? void 0 : b.props) ?? {},
            ...a ?? {}
          })
        })
      }) : null
    })
  });
  return h || l4 && !dM ? /* @__PURE__ */ x.jsx("div", {
    ref: S,
    style: T,
    className: m,
    children: q
  }) : /* @__PURE__ */ x.jsx("div", {
    ref: S,
    style: T,
    className: m,
    children: /* @__PURE__ */ x.jsx(d.Suspense, {
      fallback: k,
      children: q
    })
  });
}, hM = d.forwardRef(mM), pM = ({
  frameToDisplay: n,
  style: a,
  inputProps: i,
  compositionHeight: l,
  compositionWidth: u,
  durationInFrames: s,
  fps: m,
  className: p,
  errorFallback: h = () => "⚠️",
  renderLoading: y,
  overflowVisible: g = !1,
  overrideInternalClassName: v,
  logLevel: b = "info",
  preferredEffectBackend: S = "auto",
  noSuspense: C,
  ...E
}, A) => {
  typeof window < "u" && d.useLayoutEffect(() => {
    window.remotion_isPlayer = !0;
  }, []);
  const N = d.useRef(null), M = d.useRef([]), T = d.useMemo(() => ye.createRuntimeValueStore({ buffering: !1 }), []), I = d.useMemo(() => ({
    isPlaying: () => !1,
    isInsideFreeze: !1,
    frame: {
      [dv]: n
    },
    audioAndVideoTags: M
  }), [n]), L = d.useMemo(() => ({
    playbackRate: 1,
    setPlaybackRate: () => {
      throw new Error("thumbnail");
    }
  }), []), O = d.useRef(I.frame);
  O.current = I.frame;
  const k = d.useMemo(() => ({
    setFrameWithoutSeek: () => {
    },
    seek: null,
    setPlaying: () => {
    },
    setBuffering: (W) => {
      T.store.getSnapshot().buffering !== W && T.setSnapshot({ buffering: W });
    },
    subscribePlaying: () => () => {
    },
    subscribeBuffering: T.store.subscribe,
    isPlaying: () => !1,
    isBuffering: () => T.store.getSnapshot().buffering,
    frameRef: O,
    audioAndVideoTags: M
  }), [T]);
  d.useImperativeHandle(A, () => N.current, []);
  const {
    component: V,
    renderingOwner: q,
    isReplacingComponent: X
  } = ye.useLazyComponentWithOwner({
    compProps: E,
    componentName: "Thumbnail",
    noSuspense: !!C
  }), G = V, [J] = d.useState(() => new QT()), Y = d.useMemo(() => i ?? {}, [i]);
  return /* @__PURE__ */ x.jsx(ye.IsPlayerContextProvider, {
    children: /* @__PURE__ */ x.jsx(ye.SetTimelineContext.Provider, {
      value: k,
      children: /* @__PURE__ */ x.jsx(s4, {
        timelineContext: I,
        playbackRateContext: L,
        preservePitch: !1,
        component: G,
        compositionHeight: l,
        compositionWidth: u,
        durationInFrames: s,
        fps: m,
        numberOfSharedAudioTags: 0,
        initiallyMuted: !0,
        logLevel: b,
        audioLatencyHint: "playback",
        preferredEffectBackend: S,
        sampleRate: 48e3,
        inputProps: Y,
        audioEnabled: !1,
        _experimentalKeepAudioContextAlive: !1,
        children: /* @__PURE__ */ x.jsx(a4.Provider, {
          value: J,
          children: /* @__PURE__ */ x.jsx(hM, {
            ref: N,
            className: p,
            errorFallback: h,
            renderingOwner: q,
            isReplacingComponent: X,
            inputProps: Y,
            renderLoading: y,
            style: a,
            overflowVisible: g,
            overrideInternalClassName: v,
            noSuspense: !!C
          })
        })
      })
    })
  });
}, vM = d.forwardRef;
vM(pM);
const an = "Inter, Segoe UI, sans-serif", gM = () => {
  const n = Mn(), a = [
    ["Task", "Did it finish"],
    ["Goal", "Did it stay"],
    ["Handover", "Safe to give"]
  ];
  return /* @__PURE__ */ x.jsx(dl, { style: { background: "transparent", fontFamily: an }, children: /* @__PURE__ */ x.jsxs("svg", { width: "420", height: "180", viewBox: "0 0 420 180", children: [
    /* @__PURE__ */ x.jsx("text", { x: "8", y: "22", fill: "#0b7ec8", fontSize: "12", fontWeight: "700", fontFamily: an, letterSpacing: "1.2", children: "AGENT REVIEW" }),
    a.map((i, l) => {
      const u = 48 + l * 42, s = ni(n, [8 + l * 14, 22 + l * 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      return /* @__PURE__ */ x.jsxs("g", { opacity: s, children: [
        /* @__PURE__ */ x.jsx("rect", { x: "8", y: u, width: "400", height: "36", rx: "10", fill: "#f3f8fd" }),
        /* @__PURE__ */ x.jsx("circle", { cx: "30", cy: u + 18, r: "8", fill: "#0b7ec8" }),
        /* @__PURE__ */ x.jsx("path", { d: `M26 ${u + 18} l3 3 l6 -6`, fill: "none", stroke: "#fff", strokeWidth: "1.8", strokeLinecap: "round" }),
        /* @__PURE__ */ x.jsx("text", { x: "48", y: u + 23, fill: "#0a2540", fontSize: "15", fontWeight: "650", fontFamily: an, children: i[0] }),
        /* @__PURE__ */ x.jsx("text", { x: "392", y: u + 23, textAnchor: "end", fill: "#425466", fontSize: "13", fontFamily: an, children: i[1] })
      ] }, i[0]);
    })
  ] }) });
}, yM = () => {
  const n = Mn(), a = Array.from({ length: 26 }, (i, l) => 16 + Math.abs(Math.sin(l * 0.62 + n * 0.07)) * 48);
  return /* @__PURE__ */ x.jsx(dl, { style: { background: "transparent", fontFamily: an }, children: /* @__PURE__ */ x.jsxs("svg", { width: "420", height: "150", viewBox: "0 0 420 150", children: [
    a.map((i, l) => /* @__PURE__ */ x.jsx("rect", { x: 18 + l * 15, y: 62 - i / 2, width: "7", height: i, rx: "3.5", fill: l % 4 === 0 ? "#635bff" : "#b9d7f2" }, l)),
    /* @__PURE__ */ x.jsx("text", { x: "70", y: "128", textAnchor: "middle", fill: "#0b7ec8", fontSize: "14", fontWeight: "700", fontFamily: an, children: "SST" }),
    /* @__PURE__ */ x.jsx("text", { x: "210", y: "128", textAnchor: "middle", fill: "#635bff", fontSize: "14", fontWeight: "700", fontFamily: an, children: "LLM" }),
    /* @__PURE__ */ x.jsx("text", { x: "350", y: "128", textAnchor: "middle", fill: "#0d8a62", fontSize: "14", fontWeight: "700", fontFamily: an, children: "TTS" })
  ] }) });
}, Au = (n, a, i) => ni(n, [a, i], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }), bM = () => {
  const n = Mn(), a = [
    { name: "Cashback", from: "#0c6b45", to: "#27c488", x: 18, mark: "arc" },
    { name: "Rewards", from: "#3a2ec4", to: "#8d7cff", x: 170, mark: "ring" },
    { name: "Savings", from: "#0a3d68", to: "#2aa0e0", x: 322, mark: "band" }
  ], i = Au(n, 0, 14), l = Au(n, 36, 58);
  return /* @__PURE__ */ x.jsx(dl, { style: { background: "transparent", fontFamily: an }, children: /* @__PURE__ */ x.jsxs("svg", { width: "480", height: "220", viewBox: "0 0 480 220", children: [
    /* @__PURE__ */ x.jsx("defs", { children: a.map((u) => /* @__PURE__ */ x.jsxs("linearGradient", { id: `face-${u.name}`, x1: "0", y1: "0", x2: "1", y2: "1", children: [
      /* @__PURE__ */ x.jsx("stop", { offset: "0", stopColor: u.from }),
      /* @__PURE__ */ x.jsx("stop", { offset: "1", stopColor: u.to })
    ] }, u.name)) }),
    /* @__PURE__ */ x.jsx("text", { x: "240", y: "20", textAnchor: "middle", fill: "#635bff", fontSize: "12", fontWeight: "700", fontFamily: an, letterSpacing: "1.5", opacity: i, children: "PICKED FOR REWARDS" }),
    a.map((u, s) => {
      const m = s === 1, p = 36 - (m ? l * 6 : 0), h = 140, y = 88;
      return /* @__PURE__ */ x.jsxs("g", { opacity: i * (m ? 1 : 1 - l * 0.28), children: [
        /* @__PURE__ */ x.jsx("rect", { x: u.x, y: p, width: h, height: y, rx: "12", fill: `url(#face-${u.name})` }),
        /* @__PURE__ */ x.jsx("rect", { x: u.x + 14, y: p + 16, width: "22", height: "16", rx: "3", fill: "#e2b15a" }),
        /* @__PURE__ */ x.jsx("rect", { x: u.x + 14, y: p + 21, width: "22", height: "2", fill: "#c9852a", opacity: "0.7" }),
        /* @__PURE__ */ x.jsx("rect", { x: u.x + 14, y: p + 26, width: "22", height: "2", fill: "#c9852a", opacity: "0.7" }),
        u.mark === "arc" ? /* @__PURE__ */ x.jsx("path", { d: `M${u.x + 108} ${p + 18} a 16 16 0 1 1 -8 28`, fill: "none", stroke: "#fff", strokeWidth: "2", opacity: "0.55" }) : null,
        u.mark === "ring" ? /* @__PURE__ */ x.jsx("circle", { cx: u.x + 112, cy: p + 28, r: "10", fill: "none", stroke: "#ffe08a", strokeWidth: "2" }) : null,
        u.mark === "band" ? /* @__PURE__ */ x.jsx("rect", { x: u.x, y: p + 44, width: h, height: "8", fill: "#fff", opacity: "0.22" }) : null,
        /* @__PURE__ */ x.jsx("text", { x: u.x + 14, y: p + 74, fill: "#fff", fontSize: "13", fontWeight: "700", fontFamily: an, children: u.name }),
        /* @__PURE__ */ x.jsx("rect", { x: u.x, y: p, width: h, height: y, rx: "12", fill: "none", stroke: m ? "#e2b15a" : "transparent", strokeWidth: "2.5", opacity: m ? l : 0 }),
        m ? /* @__PURE__ */ x.jsx("text", { x: u.x + h / 2, y: p + y + 22, textAnchor: "middle", fill: "#635bff", fontSize: "12", fontWeight: "700", fontFamily: an, opacity: l, children: "This one" }) : null
      ] }, u.name);
    })
  ] }) });
}, wM = () => {
  const n = Mn(), a = Au(n, 36, 52), i = Au(n, 88, 104), l = Au(n, 148, 166);
  return /* @__PURE__ */ x.jsx(dl, { style: { background: "transparent", fontFamily: an }, children: /* @__PURE__ */ x.jsxs("svg", { width: "480", height: "210", viewBox: "0 0 480 210", children: [
    /* @__PURE__ */ x.jsx("rect", { x: "20", y: "16", width: "440", height: "178", rx: "16", fill: "#0c1b33" }),
    /* @__PURE__ */ x.jsxs("text", { x: "40", y: "52", fill: "#8ea0b8", fontSize: "15", fontFamily: "ui-monospace, Menlo, Consolas, monospace", children: [
      "function step(n) ",
      "{"
    ] }),
    /* @__PURE__ */ x.jsx("text", { x: "56", y: "86", fill: "#f0b4ae", fontSize: "15", fontFamily: "ui-monospace, Menlo, Consolas, monospace", opacity: 1 - l, children: "return step(n)" }),
    /* @__PURE__ */ x.jsx("text", { x: "56", y: "86", fill: "#8ee0c2", fontSize: "15", fontFamily: "ui-monospace, Menlo, Consolas, monospace", opacity: l, children: "return step(n - 1)" }),
    /* @__PURE__ */ x.jsx("text", { x: "40", y: "120", fill: "#8ea0b8", fontSize: "15", fontFamily: "ui-monospace, Menlo, Consolas, monospace", children: "}" }),
    /* @__PURE__ */ x.jsx("text", { x: "40", y: "164", fill: "#f0b4ae", fontSize: "14", fontWeight: "700", fontFamily: an, opacity: a * (1 - i), children: "Stuck" }),
    /* @__PURE__ */ x.jsx("text", { x: "40", y: "158", fill: "#c9c2ff", fontSize: "13", fontWeight: "700", fontFamily: an, opacity: i * (1 - l), children: "Hint" }),
    /* @__PURE__ */ x.jsx("text", { x: "40", y: "178", fill: "#d7e2f2", fontSize: "13", fontFamily: an, opacity: i * (1 - l), children: "Take the smaller step." }),
    /* @__PURE__ */ x.jsx("text", { x: "40", y: "164", fill: "#8ee0c2", fontSize: "14", fontWeight: "700", fontFamily: an, opacity: l, children: "Retry" })
  ] }) });
};
var SM = [
  [],
  [],
  [
    -0.5773502691896257,
    0.5773502691896257
  ],
  [
    0,
    -0.7745966692414834,
    0.7745966692414834
  ],
  [
    -0.33998104358485626,
    0.33998104358485626,
    -0.8611363115940526,
    0.8611363115940526
  ],
  [
    0,
    -0.5384693101056831,
    0.5384693101056831,
    -0.906179845938664,
    0.906179845938664
  ],
  [
    0.6612093864662645,
    -0.6612093864662645,
    -0.2386191860831969,
    0.2386191860831969,
    -0.932469514203152,
    0.932469514203152
  ],
  [
    0,
    0.4058451513773972,
    -0.4058451513773972,
    -0.7415311855993945,
    0.7415311855993945,
    -0.9491079123427585,
    0.9491079123427585
  ],
  [
    -0.1834346424956498,
    0.1834346424956498,
    -0.525532409916329,
    0.525532409916329,
    -0.7966664774136267,
    0.7966664774136267,
    -0.9602898564975363,
    0.9602898564975363
  ],
  [
    0,
    -0.8360311073266358,
    0.8360311073266358,
    -0.9681602395076261,
    0.9681602395076261,
    -0.3242534234038089,
    0.3242534234038089,
    -0.6133714327005904,
    0.6133714327005904
  ],
  [
    -0.14887433898163122,
    0.14887433898163122,
    -0.4333953941292472,
    0.4333953941292472,
    -0.6794095682990244,
    0.6794095682990244,
    -0.8650633666889845,
    0.8650633666889845,
    -0.9739065285171717,
    0.9739065285171717
  ],
  [
    0,
    -0.26954315595234496,
    0.26954315595234496,
    -0.5190961292068118,
    0.5190961292068118,
    -0.7301520055740494,
    0.7301520055740494,
    -0.8870625997680953,
    0.8870625997680953,
    -0.978228658146057,
    0.978228658146057
  ],
  [
    -0.1252334085114689,
    0.1252334085114689,
    -0.3678314989981802,
    0.3678314989981802,
    -0.5873179542866175,
    0.5873179542866175,
    -0.7699026741943047,
    0.7699026741943047,
    -0.9041172563704749,
    0.9041172563704749,
    -0.9815606342467192,
    0.9815606342467192
  ],
  [
    0,
    -0.2304583159551348,
    0.2304583159551348,
    -0.44849275103644687,
    0.44849275103644687,
    -0.6423493394403402,
    0.6423493394403402,
    -0.8015780907333099,
    0.8015780907333099,
    -0.9175983992229779,
    0.9175983992229779,
    -0.9841830547185881,
    0.9841830547185881
  ],
  [
    -0.10805494870734367,
    0.10805494870734367,
    -0.31911236892788974,
    0.31911236892788974,
    -0.5152486363581541,
    0.5152486363581541,
    -0.6872929048116855,
    0.6872929048116855,
    -0.827201315069765,
    0.827201315069765,
    -0.9284348836635735,
    0.9284348836635735,
    -0.9862838086968123,
    0.9862838086968123
  ],
  [
    0,
    -0.20119409399743451,
    0.20119409399743451,
    -0.3941513470775634,
    0.3941513470775634,
    -0.5709721726085388,
    0.5709721726085388,
    -0.7244177313601701,
    0.7244177313601701,
    -0.8482065834104272,
    0.8482065834104272,
    -0.937273392400706,
    0.937273392400706,
    -0.9879925180204854,
    0.9879925180204854
  ],
  [
    -0.09501250983763744,
    0.09501250983763744,
    -0.2816035507792589,
    0.2816035507792589,
    -0.45801677765722737,
    0.45801677765722737,
    -0.6178762444026438,
    0.6178762444026438,
    -0.755404408355003,
    0.755404408355003,
    -0.8656312023878318,
    0.8656312023878318,
    -0.9445750230732326,
    0.9445750230732326,
    -0.9894009349916499,
    0.9894009349916499
  ],
  [
    0,
    -0.17848418149584785,
    0.17848418149584785,
    -0.3512317634538763,
    0.3512317634538763,
    -0.5126905370864769,
    0.5126905370864769,
    -0.6576711592166907,
    0.6576711592166907,
    -0.7815140038968014,
    0.7815140038968014,
    -0.8802391537269859,
    0.8802391537269859,
    -0.9506755217687678,
    0.9506755217687678,
    -0.9905754753144174,
    0.9905754753144174
  ],
  [
    -0.0847750130417353,
    0.0847750130417353,
    -0.2518862256915055,
    0.2518862256915055,
    -0.41175116146284263,
    0.41175116146284263,
    -0.5597708310739475,
    0.5597708310739475,
    -0.6916870430603532,
    0.6916870430603532,
    -0.8037049589725231,
    0.8037049589725231,
    -0.8926024664975557,
    0.8926024664975557,
    -0.9558239495713977,
    0.9558239495713977,
    -0.9915651684209309,
    0.9915651684209309
  ],
  [
    0,
    -0.16035864564022537,
    0.16035864564022537,
    -0.31656409996362983,
    0.31656409996362983,
    -0.46457074137596094,
    0.46457074137596094,
    -0.600545304661681,
    0.600545304661681,
    -0.7209661773352294,
    0.7209661773352294,
    -0.8227146565371428,
    0.8227146565371428,
    -0.9031559036148179,
    0.9031559036148179,
    -0.96020815213483,
    0.96020815213483,
    -0.9924068438435844,
    0.9924068438435844
  ],
  [
    -0.07652652113349734,
    0.07652652113349734,
    -0.22778585114164507,
    0.22778585114164507,
    -0.37370608871541955,
    0.37370608871541955,
    -0.5108670019508271,
    0.5108670019508271,
    -0.636053680726515,
    0.636053680726515,
    -0.7463319064601508,
    0.7463319064601508,
    -0.8391169718222188,
    0.8391169718222188,
    -0.912234428251326,
    0.912234428251326,
    -0.9639719272779138,
    0.9639719272779138,
    -0.9931285991850949,
    0.9931285991850949
  ],
  [
    0,
    -0.1455618541608951,
    0.1455618541608951,
    -0.2880213168024011,
    0.2880213168024011,
    -0.4243421202074388,
    0.4243421202074388,
    -0.5516188358872198,
    0.5516188358872198,
    -0.6671388041974123,
    0.6671388041974123,
    -0.7684399634756779,
    0.7684399634756779,
    -0.8533633645833173,
    0.8533633645833173,
    -0.9200993341504008,
    0.9200993341504008,
    -0.9672268385663063,
    0.9672268385663063,
    -0.9937521706203895,
    0.9937521706203895
  ],
  [
    -0.06973927331972223,
    0.06973927331972223,
    -0.20786042668822127,
    0.20786042668822127,
    -0.34193582089208424,
    0.34193582089208424,
    -0.469355837986757,
    0.469355837986757,
    -0.5876404035069116,
    0.5876404035069116,
    -0.6944872631866827,
    0.6944872631866827,
    -0.7878168059792081,
    0.7878168059792081,
    -0.8658125777203002,
    0.8658125777203002,
    -0.926956772187174,
    0.926956772187174,
    -0.9700604978354287,
    0.9700604978354287,
    -0.9942945854823992,
    0.9942945854823992
  ],
  [
    0,
    -0.1332568242984661,
    0.1332568242984661,
    -0.26413568097034495,
    0.26413568097034495,
    -0.3903010380302908,
    0.3903010380302908,
    -0.5095014778460075,
    0.5095014778460075,
    -0.6196098757636461,
    0.6196098757636461,
    -0.7186613631319502,
    0.7186613631319502,
    -0.8048884016188399,
    0.8048884016188399,
    -0.8767523582704416,
    0.8767523582704416,
    -0.9329710868260161,
    0.9329710868260161,
    -0.9725424712181152,
    0.9725424712181152,
    -0.9947693349975522,
    0.9947693349975522
  ],
  [
    -0.06405689286260563,
    0.06405689286260563,
    -0.1911188674736163,
    0.1911188674736163,
    -0.3150426796961634,
    0.3150426796961634,
    -0.4337935076260451,
    0.4337935076260451,
    -0.5454214713888396,
    0.5454214713888396,
    -0.6480936519369755,
    0.6480936519369755,
    -0.7401241915785544,
    0.7401241915785544,
    -0.820001985973903,
    0.820001985973903,
    -0.8864155270044011,
    0.8864155270044011,
    -0.9382745520027328,
    0.9382745520027328,
    -0.9747285559713095,
    0.9747285559713095,
    -0.9951872199970213,
    0.9951872199970213
  ]
], EM = [
  [],
  [],
  [1, 1],
  [
    0.8888888888888888,
    0.5555555555555556,
    0.5555555555555556
  ],
  [
    0.6521451548625461,
    0.6521451548625461,
    0.34785484513745385,
    0.34785484513745385
  ],
  [
    0.5688888888888889,
    0.47862867049936647,
    0.47862867049936647,
    0.23692688505618908,
    0.23692688505618908
  ],
  [
    0.3607615730481386,
    0.3607615730481386,
    0.46791393457269104,
    0.46791393457269104,
    0.17132449237917036,
    0.17132449237917036
  ],
  [
    0.4179591836734694,
    0.3818300505051189,
    0.3818300505051189,
    0.27970539148927664,
    0.27970539148927664,
    0.1294849661688697,
    0.1294849661688697
  ],
  [
    0.362683783378362,
    0.362683783378362,
    0.31370664587788727,
    0.31370664587788727,
    0.22238103445337448,
    0.22238103445337448,
    0.10122853629037626,
    0.10122853629037626
  ],
  [
    0.3302393550012598,
    0.1806481606948574,
    0.1806481606948574,
    0.08127438836157441,
    0.08127438836157441,
    0.31234707704000286,
    0.31234707704000286,
    0.26061069640293544,
    0.26061069640293544
  ],
  [
    0.29552422471475287,
    0.29552422471475287,
    0.26926671930999635,
    0.26926671930999635,
    0.21908636251598204,
    0.21908636251598204,
    0.1494513491505806,
    0.1494513491505806,
    0.06667134430868814,
    0.06667134430868814
  ],
  [
    0.2729250867779006,
    0.26280454451024665,
    0.26280454451024665,
    0.23319376459199048,
    0.23319376459199048,
    0.18629021092773426,
    0.18629021092773426,
    0.1255803694649046,
    0.1255803694649046,
    0.05566856711617366,
    0.05566856711617366
  ],
  [
    0.24914704581340277,
    0.24914704581340277,
    0.2334925365383548,
    0.2334925365383548,
    0.20316742672306592,
    0.20316742672306592,
    0.16007832854334622,
    0.16007832854334622,
    0.10693932599531843,
    0.10693932599531843,
    0.04717533638651183,
    0.04717533638651183
  ],
  [
    0.2325515532308739,
    0.22628318026289723,
    0.22628318026289723,
    0.2078160475368885,
    0.2078160475368885,
    0.17814598076194574,
    0.17814598076194574,
    0.13887351021978725,
    0.13887351021978725,
    0.09212149983772845,
    0.09212149983772845,
    0.04048400476531588,
    0.04048400476531588
  ],
  [
    0.2152638534631578,
    0.2152638534631578,
    0.2051984637212956,
    0.2051984637212956,
    0.18553839747793782,
    0.18553839747793782,
    0.15720316715819355,
    0.15720316715819355,
    0.12151857068790319,
    0.12151857068790319,
    0.08015808715976021,
    0.08015808715976021,
    0.03511946033175186,
    0.03511946033175186
  ],
  [
    0.2025782419255613,
    0.19843148532711158,
    0.19843148532711158,
    0.1861610000155622,
    0.1861610000155622,
    0.16626920581699392,
    0.16626920581699392,
    0.13957067792615432,
    0.13957067792615432,
    0.10715922046717194,
    0.10715922046717194,
    0.07036604748810812,
    0.07036604748810812,
    0.03075324199611727,
    0.03075324199611727
  ],
  [
    0.1894506104550685,
    0.1894506104550685,
    0.18260341504492358,
    0.18260341504492358,
    0.16915651939500254,
    0.16915651939500254,
    0.14959598881657674,
    0.14959598881657674,
    0.12462897125553388,
    0.12462897125553388,
    0.09515851168249279,
    0.09515851168249279,
    0.062253523938647894,
    0.062253523938647894,
    0.027152459411754096,
    0.027152459411754096
  ],
  [
    0.17944647035620653,
    0.17656270536699264,
    0.17656270536699264,
    0.16800410215645004,
    0.16800410215645004,
    0.15404576107681028,
    0.15404576107681028,
    0.13513636846852548,
    0.13513636846852548,
    0.11188384719340397,
    0.11188384719340397,
    0.08503614831717918,
    0.08503614831717918,
    0.0554595293739872,
    0.0554595293739872,
    0.02414830286854793,
    0.02414830286854793
  ],
  [
    0.1691423829631436,
    0.1691423829631436,
    0.16427648374583273,
    0.16427648374583273,
    0.15468467512626524,
    0.15468467512626524,
    0.14064291467065065,
    0.14064291467065065,
    0.12255520671147846,
    0.12255520671147846,
    0.10094204410628717,
    0.10094204410628717,
    0.07642573025488905,
    0.07642573025488905,
    0.0497145488949698,
    0.0497145488949698,
    0.02161601352648331,
    0.02161601352648331
  ],
  [
    0.1610544498487837,
    0.15896884339395434,
    0.15896884339395434,
    0.15276604206585967,
    0.15276604206585967,
    0.1426067021736066,
    0.1426067021736066,
    0.12875396253933621,
    0.12875396253933621,
    0.11156664554733399,
    0.11156664554733399,
    0.09149002162245,
    0.09149002162245,
    0.06904454273764123,
    0.06904454273764123,
    0.0448142267656996,
    0.0448142267656996,
    0.019461788229726478,
    0.019461788229726478
  ],
  [
    0.15275338713072584,
    0.15275338713072584,
    0.14917298647260374,
    0.14917298647260374,
    0.14209610931838204,
    0.14209610931838204,
    0.13168863844917664,
    0.13168863844917664,
    0.11819453196151841,
    0.11819453196151841,
    0.10193011981724044,
    0.10193011981724044,
    0.08327674157670475,
    0.08327674157670475,
    0.06267204833410907,
    0.06267204833410907,
    0.04060142980038694,
    0.04060142980038694,
    0.017614007139152118,
    0.017614007139152118
  ],
  [
    0.14608113364969041,
    0.14452440398997005,
    0.14452440398997005,
    0.13988739479107315,
    0.13988739479107315,
    0.13226893863333747,
    0.13226893863333747,
    0.12183141605372853,
    0.12183141605372853,
    0.10879729916714838,
    0.10879729916714838,
    0.09344442345603386,
    0.09344442345603386,
    0.0761001136283793,
    0.0761001136283793,
    0.057134425426857205,
    0.057134425426857205,
    0.036953789770852494,
    0.036953789770852494,
    0.016017228257774335,
    0.016017228257774335
  ],
  [
    0.13925187285563198,
    0.13925187285563198,
    0.13654149834601517,
    0.13654149834601517,
    0.13117350478706238,
    0.13117350478706238,
    0.12325237681051242,
    0.12325237681051242,
    0.11293229608053922,
    0.11293229608053922,
    0.10041414444288096,
    0.10041414444288096,
    0.08594160621706773,
    0.08594160621706773,
    0.06979646842452049,
    0.06979646842452049,
    0.052293335152683286,
    0.052293335152683286,
    0.03377490158481415,
    0.03377490158481415,
    0.0146279952982722,
    0.0146279952982722
  ],
  [
    0.13365457218610619,
    0.1324620394046966,
    0.1324620394046966,
    0.12890572218808216,
    0.12890572218808216,
    0.12304908430672953,
    0.12304908430672953,
    0.11499664022241136,
    0.11499664022241136,
    0.10489209146454141,
    0.10489209146454141,
    0.09291576606003515,
    0.09291576606003515,
    0.07928141177671895,
    0.07928141177671895,
    0.06423242140852585,
    0.06423242140852585,
    0.04803767173108467,
    0.04803767173108467,
    0.030988005856979445,
    0.030988005856979445,
    0.013411859487141771,
    0.013411859487141771
  ],
  [
    0.12793819534675216,
    0.12793819534675216,
    0.1258374563468283,
    0.1258374563468283,
    0.12167047292780339,
    0.12167047292780339,
    0.1155056680537256,
    0.1155056680537256,
    0.10744427011596563,
    0.10744427011596563,
    0.09761865210411388,
    0.09761865210411388,
    0.08619016153195327,
    0.08619016153195327,
    0.0733464814110803,
    0.0733464814110803,
    0.05929858491543678,
    0.05929858491543678,
    0.04427743881741981,
    0.04427743881741981,
    0.028531388628933663,
    0.028531388628933663,
    0.0123412297999872,
    0.0123412297999872
  ]
], xM = (n, a, i) => {
  const l = (1 - i) * (1 - i) * (1 - i) * n[0] + 3 * (1 - i) * (1 - i) * i * n[1] + 3 * (1 - i) * i * i * n[2] + i * i * i * n[3], u = (1 - i) * (1 - i) * (1 - i) * a[0] + 3 * (1 - i) * (1 - i) * i * a[1] + 3 * (1 - i) * i * i * a[2] + i * i * i * a[3];
  return { x: l, y: u };
}, a0 = ({
  sx: n,
  sy: a,
  t: i
}) => {
  const l = 3 * (n[1] - n[0]), u = 3 * (n[2] - n[1]), s = 3 * (n[3] - n[2]), m = 3 * (a[1] - a[0]), p = 3 * (a[2] - a[1]), h = 3 * (a[3] - a[2]);
  let y;
  const g = 20, v = i / 2;
  let b = 0;
  for (let S = 0; S < g; S++) {
    y = v * SM[g][S] + v;
    const C = 1 - y, E = C * C * l + 2 * C * y * u + y * y * s, A = C * C * m + 2 * C * y * p + y * y * h;
    b += EM[g][S] * Math.sqrt(E * E + A * A);
  }
  return v * b;
}, CM = (n, a, i) => {
  const l = (1 - i) * (1 - i) * n[0] + 2 * (1 - i) * i * n[1] + i * i * n[2], u = (1 - i) * (1 - i) * a[0] + 2 * (1 - i) * i * a[1] + i * i * a[2];
  return { x: l, y: u };
}, TM = (n, a, i) => {
  const l = 3 * (n[1] - n[0]), u = 3 * (n[2] - n[1]), s = 3 * (n[3] - n[2]), m = 3 * (a[1] - a[0]), p = 3 * (a[2] - a[1]), h = 3 * (a[3] - a[2]), y = 1 - i;
  return {
    x: y * y * l + 2 * y * i * u + i * i * s,
    y: y * y * m + 2 * y * i * p + i * i * h
  };
}, i0 = (n, a, i) => {
  i === void 0 && (i = 1);
  const l = n[0] - 2 * n[1] + n[2], u = a[0] - 2 * a[1] + a[2], s = 2 * n[1] - 2 * n[0], m = 2 * a[1] - 2 * a[0], p = 4 * (l * l + u * u), h = 4 * (l * s + u * m), y = s * s + m * m;
  if (p === 0)
    return i * Math.sqrt((n[2] - n[0]) ** 2 + (a[2] - a[0]) ** 2);
  const g = h / (2 * p), v = y / p, b = i + g, S = v - g * g, C = b * b + S > 0 ? Math.sqrt(b * b + S) : 0, E = g * g + S > 0 ? Math.sqrt(g * g + S) : 0, A = g + Math.sqrt(g * g + S) === 0 ? 0 : S * Math.log(Math.abs((b + C) / (g + E)));
  return Math.sqrt(p) / 2 * (b * C - g * E + A);
}, RM = (n, a, i) => ({
  x: (1 - i) * 2 * (n[1] - n[0]) + i * 2 * (n[2] - n[1]),
  y: (1 - i) * 2 * (a[1] - a[0]) + i * 2 * (a[2] - a[1])
}), Ef = ({
  length: n,
  totalLength: a,
  func: i
}) => {
  let l = 1, u = n / a, s = (n - i(u)) / a, m = 0;
  for (; l > 1e-3; ) {
    const p = i(u + s), h = Math.abs(n - p) / a;
    if (h < l)
      l = h, u += s;
    else {
      const y = i(u - s), g = Math.abs(n - y) / a;
      g < l ? (l = g, u -= s) : s /= 2;
    }
    if (m++, m > 500)
      break;
  }
  return u;
}, Bc = ({
  startX: n,
  startY: a,
  cpx: i,
  cpy: l,
  x: u,
  y: s
}) => {
  const m = { x: n, y: a }, p = { x: i, y: l }, h = { x: u, y: s }, y = i0([m.x, p.x, h.x, 0], [m.y, p.y, h.y, 0], 1);
  return {
    getPointAtLength: (C) => {
      const E = [m.x, p.x, h.x, 0], A = [m.y, p.y, h.y, 0], N = Ef({
        length: C,
        totalLength: y,
        func: (M) => i0(E, A, M)
      });
      return CM(E, A, N);
    },
    getTangentAtLength: (C) => {
      const E = [m.x, p.x, h.x, 0], A = [m.y, p.y, h.y, 0], N = Ef({
        length: C,
        totalLength: y,
        func: (L) => i0(E, A, L)
      }), M = RM(E, A, N), T = Math.sqrt(M.x * M.x + M.y * M.y);
      let I;
      return T > 0 ? I = { x: M.x / T, y: M.y / T } : I = { x: 0, y: 0 }, I;
    },
    getTotalLength: () => y,
    getC: () => h,
    type: "quadratic-bezier",
    getD: () => ({ x: 0, y: 0 })
  };
}, Xo = ({
  startX: n,
  startY: a,
  cp1x: i,
  cp1y: l,
  cp2x: u,
  cp2y: s,
  x: m,
  y: p
}) => {
  const h = { x: n, y: a }, y = { x: i, y: l }, g = { x: u, y: s }, v = { x: m, y: p }, b = a0({
    sx: [h.x, y.x, g.x, v.x],
    sy: [h.y, y.y, g.y, v.y],
    t: 1
  });
  return {
    getPointAtLength: (M) => {
      const T = [h.x, y.x, g.x, v.x], I = [h.y, y.y, g.y, v.y], L = Ef({
        length: M,
        totalLength: b,
        func: (O) => a0({ sx: T, sy: I, t: O })
      });
      return xM(T, I, L);
    },
    getTangentAtLength: (M) => {
      const T = [h.x, y.x, g.x, v.x], I = [h.y, y.y, g.y, v.y], L = Ef({
        length: M,
        totalLength: b,
        func: (q) => a0({ sx: T, sy: I, t: q })
      }), O = TM(T, I, L), k = Math.sqrt(O.x * O.x + O.y * O.y);
      let V;
      return k > 0 ? V = { x: O.x / k, y: O.y / k } : V = { x: 0, y: 0 }, V;
    },
    getTotalLength: () => b,
    getC: () => g,
    getD: () => v,
    type: "cubic-bezier"
  };
}, Zn = ({
  x0: n,
  x1: a,
  y0: i,
  y1: l
}) => ({
  getTotalLength: () => Math.sqrt((n - a) ** 2 + (i - l) ** 2),
  getPointAtLength: (u) => {
    let s = u / Math.sqrt((n - a) ** 2 + (i - l) ** 2);
    s = Number.isNaN(s) ? 1 : s;
    const m = (a - n) * s, p = (l - i) * s;
    return { x: n + m, y: i + p };
  },
  getTangentAtLength: () => {
    const u = Math.sqrt((a - n) * (a - n) + (l - i) * (l - i));
    return { x: (a - n) / u, y: (l - i) / u };
  },
  type: "linear"
}), c4 = {
  a: 7,
  A: 7,
  C: 6,
  c: 6,
  H: 1,
  h: 1,
  L: 2,
  l: 2,
  M: 2,
  m: 2,
  Q: 4,
  q: 4,
  S: 4,
  s: 4,
  T: 2,
  t: 2,
  V: 1,
  v: 1,
  Z: 0,
  z: 0
}, MM = (n, a) => {
  const i = [], l = c4[a];
  if (n.length % l !== 0)
    throw new Error(`Expected number of arguments of SVG instruction "${a} ${n.join(" ")}" to be a multiple of ${l}`);
  for (let u = 0; u < n.length; u += l)
    i.push(n.slice(u, u + l));
  return i;
}, Vt = (n, a, i) => MM(n, a).map((l) => i(l)), AM = /([astvzqmhlc])([^astvzqmhlc]*)/gi, NM = /-?[0-9]*\.?[0-9]+(?:e[-+]?\d+)?/gi, OM = /[\s,]*([-+]?(?:[0-9]+\.?[0-9]*|\.[0-9]+)(?:e[-+]?\d+)?)/iy, _M = /[\s,]*([01])/y, DM = (n, a) => {
  let i;
  if (a === "A" || a === "a") {
    i = [];
    let u, s = 0;
    do {
      const p = i.length % 7 === 3 || i.length % 7 === 4 ? _M : OM;
      p.lastIndex = s, u = p.exec(n), u && (i.push(u[1]), s = p.lastIndex);
    } while (u);
    const m = n.slice(s);
    if (!/^[\s,]*$/.test(m))
      throw new Error(`Malformed path data: ${a} has an invalid value at "${m.trim()}"`);
  } else
    i = n.match(NM);
  if (!i || i.length === 0) {
    if (a === "Z" || a === "z")
      return [];
    throw new Error(`Malformed path data: ${a} was expected to have numbers afterwards`);
  }
  const l = c4[a];
  if (i.length % l !== 0)
    throw new Error(`Malformed path data: ${a} was expected to have a multiple of ${l} numbers, but got "${a} ${i.join(" ")} instead"`);
  return i.map(Number);
}, IM = (n) => {
  const a = n.match(AM);
  if (!a)
    throw new Error(`No path elements found in string ${n}`);
  return a.map((i) => {
    const l = i.charAt(0), u = DM(i.substring(1), l);
    if (l === "M" && u.length > 2) {
      const s = [];
      return s.push({
        type: l,
        x: u[0],
        y: u[1]
      }), s.push(...Vt(u.slice(2), "L", (m) => ({
        type: "L",
        x: m[0],
        y: m[1]
      }))), s;
    }
    if (l === "m" && u.length > 2) {
      const s = [];
      return s.push({
        type: l,
        dx: u[0],
        dy: u[1]
      }), s.push(...Vt(u.slice(2), "l", (m) => ({
        type: "l",
        dx: m[0],
        dy: m[1]
      }))), s;
    }
    if (l === "Z" || l === "z")
      return [
        {
          type: "Z"
        }
      ];
    if (l === "A")
      return Vt(u, l, (s) => ({
        type: l,
        rx: s[0],
        ry: s[1],
        xAxisRotation: s[2],
        largeArcFlag: s[3] === 1,
        sweepFlag: s[4] === 1,
        x: s[5],
        y: s[6]
      }));
    if (l === "a")
      return Vt(u, l, (s) => ({
        type: l,
        rx: s[0],
        ry: s[1],
        xAxisRotation: s[2],
        largeArcFlag: s[3] === 1,
        sweepFlag: s[4] === 1,
        dx: s[5],
        dy: s[6]
      }));
    if (l === "C")
      return Vt(u, l, (s) => ({
        type: l,
        cp1x: s[0],
        cp1y: s[1],
        cp2x: s[2],
        cp2y: s[3],
        x: s[4],
        y: s[5]
      }));
    if (l === "c")
      return Vt(u, l, (s) => ({
        type: l,
        cp1dx: s[0],
        cp1dy: s[1],
        cp2dx: s[2],
        cp2dy: s[3],
        dx: s[4],
        dy: s[5]
      }));
    if (l === "S")
      return Vt(u, l, (s) => ({
        type: l,
        cpx: s[0],
        cpy: s[1],
        x: s[2],
        y: s[3]
      }));
    if (l === "s")
      return Vt(u, l, (s) => ({
        type: l,
        cpdx: s[0],
        cpdy: s[1],
        dx: s[2],
        dy: s[3]
      }));
    if (l === "H")
      return Vt(u, l, (s) => ({
        type: l,
        x: s[0]
      }));
    if (l === "h")
      return Vt(u, l, (s) => ({
        type: l,
        dx: s[0]
      }));
    if (l === "V")
      return Vt(u, l, (s) => ({
        type: l,
        y: s[0]
      }));
    if (l === "v")
      return Vt(u, l, (s) => ({
        type: l,
        dy: s[0]
      }));
    if (l === "L")
      return Vt(u, l, (s) => ({
        type: l,
        x: s[0],
        y: s[1]
      }));
    if (l === "M")
      return Vt(u, l, (s) => ({
        type: l,
        x: s[0],
        y: s[1]
      }));
    if (l === "m")
      return Vt(u, l, (s) => ({
        type: l,
        dx: s[0],
        dy: s[1]
      }));
    if (l === "l")
      return Vt(u, l, (s) => ({
        type: l,
        dx: s[0],
        dy: s[1]
      }));
    if (l === "Q")
      return Vt(u, l, (s) => ({
        type: l,
        cpx: s[0],
        cpy: s[1],
        x: s[2],
        y: s[3]
      }));
    if (l === "q")
      return Vt(u, l, (s) => ({
        type: l,
        cpdx: s[0],
        cpdy: s[1],
        dx: s[2],
        dy: s[3]
      }));
    if (l === "T")
      return Vt(u, l, (s) => ({
        type: l,
        x: s[0],
        y: s[1]
      }));
    if (l === "t")
      return Vt(u, l, (s) => ({
        type: l,
        dx: s[0],
        dy: s[1]
      }));
    throw new Error(`Invalid path element ${i}`);
  }, []).flat(1);
}, zM = (n, a) => (n % a + a) % a, LM = (n) => n * (Math.PI / 180), U2 = (n, a) => Math.sqrt((a.x - n.x) ** 2 + (a.y - n.y) ** 2), jM = (n, a, i) => Math.min(Math.max(n, a), i), B2 = (n, a) => {
  const i = n.x * a.x + n.y * a.y, l = Math.sqrt((n.x ** 2 + n.y ** 2) * (a.x ** 2 + a.y ** 2));
  return (n.x * a.y - n.y * a.x < 0 ? -1 : 1) * Math.acos(Math.max(-1, Math.min(1, i / l)));
}, q2 = ({
  p0: n,
  rx: a,
  ry: i,
  xAxisRotation: l,
  largeArcFlag: u,
  sweepFlag: s,
  p1: m,
  t: p
}) => {
  a = Math.abs(a), i = Math.abs(i), l = zM(l, 360);
  const h = LM(l);
  if (n.x === m.x && n.y === m.y)
    return { x: n.x, y: n.y, ellipticalArcAngle: 0 };
  if (a === 0 || i === 0)
    return {
      x: n.x + (m.x - n.x) * p,
      y: n.y + (m.y - n.y) * p,
      ellipticalArcAngle: 0
    };
  const y = (n.x - m.x) / 2, g = (n.y - m.y) / 2, v = {
    x: Math.cos(h) * y + Math.sin(h) * g,
    y: -Math.sin(h) * y + Math.cos(h) * g
  }, b = v.x ** 2 / a ** 2 + v.y ** 2 / i ** 2;
  b > 1 && (a *= Math.sqrt(b), i *= Math.sqrt(b));
  const S = a ** 2 * i ** 2 - a ** 2 * v.y ** 2 - i ** 2 * v.x ** 2, C = a ** 2 * v.y ** 2 + i ** 2 * v.x ** 2;
  let E = S / C;
  E = E < 0 ? 0 : E;
  const A = (u === s ? -1 : 1) * Math.sqrt(E), N = {
    x: A * (a * v.y / i),
    y: A * (-(i * v.x) / a)
  }, M = {
    x: Math.cos(h) * N.x - Math.sin(h) * N.y + (n.x + m.x) / 2,
    y: Math.sin(h) * N.x + Math.cos(h) * N.y + (n.y + m.y) / 2
  }, T = {
    x: (v.x - N.x) / a,
    y: (v.y - N.y) / i
  }, I = B2({
    x: 1,
    y: 0
  }, T), L = {
    x: (-v.x - N.x) / a,
    y: (-v.y - N.y) / i
  };
  let O = B2(T, L);
  !s && O > 0 ? O -= 2 * Math.PI : s && O < 0 && (O += 2 * Math.PI), O %= 2 * Math.PI;
  const k = I + O * p, V = a * Math.cos(k), q = i * Math.sin(k);
  return {
    x: Math.cos(h) * V - Math.sin(h) * q + M.x,
    y: Math.sin(h) * V + Math.cos(h) * q + M.y,
    ellipticalArcStartAngle: I,
    ellipticalArcEndAngle: I + O,
    ellipticalArcAngle: k,
    ellipticalArcCenter: M,
    resultantRx: a,
    resultantRy: i
  };
}, FM = (n, a) => {
  n = n || 500;
  let i = 0;
  const l = [], u = [];
  let s = a(0), m;
  for (let p = 0; p < n; p++) {
    const h = jM(p * (1 / n), 0, 1);
    m = a(h), i += U2(s, m), u.push([s, m]), l.push({
      t: h,
      arcLength: i
    }), s = m;
  }
  return m = a(1), u.push([s, m]), i += U2(s, m), l.push({
    t: 1,
    arcLength: i
  }), {
    arcLength: i,
    arcLengthMap: l,
    approximationLines: u
  };
}, $2 = ({
  x0: n,
  y0: a,
  rx: i,
  ry: l,
  xAxisRotate: u,
  LargeArcFlag: s,
  SweepFlag: m,
  x1: p,
  y1: h
}) => {
  const g = FM(300, (b) => q2({
    p0: { x: n, y: a },
    rx: i,
    ry: l,
    xAxisRotation: u,
    largeArcFlag: s,
    sweepFlag: m,
    p1: { x: p, y: h },
    t: b
  })).arcLength, v = (b) => {
    b < 0 ? b = 0 : b > g && (b = g);
    const S = q2({
      p0: { x: n, y: a },
      rx: i,
      ry: l,
      xAxisRotation: u,
      largeArcFlag: s,
      sweepFlag: m,
      p1: { x: p, y: h },
      t: b / g
    });
    return { x: S.x, y: S.y };
  };
  return {
    getPointAtLength: v,
    getTangentAtLength: (b) => {
      b < 0 ? b = 0 : b > g && (b = g);
      const S = 0.05, C = v(b);
      let E;
      b < 0 ? b = 0 : b > g && (b = g), b < g - S ? E = v(b + S) : E = v(b - S);
      const A = E.x - C.x, N = E.y - C.y, M = Math.sqrt(A * A + N * N), I = -(b < g - S ? 1 : -1);
      return { x: I * A / M, y: I * N / M };
    },
    getTotalLength: () => g,
    type: "arc"
  };
}, kM = (n) => {
  let a = 0;
  const i = [], l = [];
  let u = null, s = [0, 0], m = [0, 0], p, h = [0, 0];
  const y = [];
  for (let g = 0; g < n.length; g++) {
    const v = n[g];
    if (v.type !== "m" && v.type !== "M" && y.length > 0 && y[y.length - 1].push(v), v.type === "M" && (s = [v.x, v.y], h = [s[0], s[1]], y.push([v]), l.push(null), g === 0 && (u = { x: v.x, y: v.y })), v.type === "m" && (s = [v.dx + s[0], v.dy + s[1]], h = [s[0], s[1]], y.push([{ type: "M", x: s[0], y: s[1] }]), l.push(null)), v.type === "L" && (a += Math.sqrt((s[0] - v.x) ** 2 + (s[1] - v.y) ** 2), l.push(Zn({
      x0: s[0],
      x1: v.x,
      y0: s[1],
      y1: v.y
    })), s = [v.x, v.y]), v.type === "l" && (a += Math.sqrt(v.dx ** 2 + v.dy ** 2), l.push(Zn({
      x0: s[0],
      x1: v.dx + s[0],
      y0: s[1],
      y1: v.dy + s[1]
    })), s = [v.dx + s[0], v.dy + s[1]]), v.type === "H" && (a += Math.abs(s[0] - v.x), l.push(Zn({
      x0: s[0],
      x1: v.x,
      y0: s[1],
      y1: s[1]
    })), s[0] = v.x), v.type === "h" ? (a += Math.abs(v.dx), l.push(Zn({
      x0: s[0],
      x1: s[0] + v.dx,
      y0: s[1],
      y1: s[1]
    })), s[0] = v.dx + s[0]) : v.type === "V" && (a += Math.abs(s[1] - v.y), l.push(Zn({
      x0: s[0],
      x1: s[0],
      y0: s[1],
      y1: v.y
    })), s[1] = v.y), v.type === "v" ? (a += Math.abs(v.dy), l.push(Zn({
      x0: s[0],
      x1: s[0],
      y0: s[1],
      y1: s[1] + v.dy
    })), s[1] = v.dy + s[1]) : v.type === "Z" && (a += Math.sqrt((h[0] - s[0]) ** 2 + (h[1] - s[1]) ** 2), l.push(Zn({
      x0: s[0],
      x1: h[0],
      y0: s[1],
      y1: h[1]
    })), s = [h[0], h[1]]), v.type === "C" ? (p = Xo({
      startX: s[0],
      startY: s[1],
      cp1x: v.cp1x,
      cp1y: v.cp1y,
      cp2x: v.cp2x,
      cp2y: v.cp2y,
      x: v.x,
      y: v.y
    }), a += p.getTotalLength(), s = [v.x, v.y], l.push(p)) : v.type === "c" && (p = Xo({
      startX: s[0],
      startY: s[1],
      cp1x: s[0] + v.cp1dx,
      cp1y: s[1] + v.cp1dy,
      cp2x: s[0] + v.cp2dx,
      cp2y: s[1] + v.cp2dy,
      x: s[0] + v.dx,
      y: s[1] + v.dy
    }), p.getTotalLength() > 0 ? (a += p.getTotalLength(), l.push(p), s = [v.dx + s[0], v.dy + s[1]]) : l.push(Zn({ x0: s[0], x1: s[0], y0: s[1], y1: s[1] }))), v.type === "S") {
      const b = n[g - 1], S = b.type === "C" || b.type === "c" || b.type === "S" || b.type === "s";
      if (g > 0 && S) {
        if (p) {
          const C = p.getC();
          p = Xo({
            startX: s[0],
            startY: s[1],
            cp1x: 2 * s[0] - C.x,
            cp1y: 2 * s[1] - C.y,
            cp2x: v.cpx,
            cp2y: v.cpy,
            x: v.x,
            y: v.y
          });
        }
      } else
        p = Xo({
          startX: s[0],
          startY: s[1],
          cp1x: s[0],
          cp1y: s[1],
          cp2x: v.cpx,
          cp2y: v.cpy,
          x: v.x,
          y: v.y
        });
      p && (a += p.getTotalLength(), s = [v.x, v.y], l.push(p));
    }
    if (v.type === "s") {
      const b = n[g - 1], S = b.type === "C" || b.type === "c" || b.type === "S" || b.type === "s";
      if (g > 0 && S) {
        if (p) {
          const C = p.getC(), E = p.getD();
          p = Xo({
            startX: s[0],
            startY: s[1],
            cp1x: s[0] + E.x - C.x,
            cp1y: s[1] + E.y - C.y,
            cp2x: s[0] + v.cpdx,
            cp2y: s[1] + v.cpdy,
            x: s[0] + v.dx,
            y: s[1] + v.dy
          });
        }
      } else
        p = Xo({
          startX: s[0],
          startY: s[1],
          cp1x: s[0],
          cp1y: s[1],
          cp2x: s[0] + v.cpdx,
          cp2y: s[1] + v.cpdy,
          x: s[0] + v.dx,
          y: s[1] + v.dy
        });
      p && (a += p.getTotalLength(), s = [v.dx + s[0], v.dy + s[1]], l.push(p));
    }
    if (v.type === "Q") {
      if (s[0] === v.cpx && s[1] === v.cpy) {
        const b = Zn({
          x0: v.cpx,
          x1: v.x,
          y0: v.cpy,
          y1: v.y
        });
        a += b.getTotalLength(), l.push(b);
      } else
        p = Bc({
          startX: s[0],
          startY: s[1],
          cpx: v.cpx,
          cpy: v.cpy,
          x: v.x,
          y: v.y
        }), a += p.getTotalLength(), l.push(p);
      s = [v.x, v.y], m = [v.cpx, v.cpy];
    }
    if (v.type === "q") {
      if (v.cpdx === 0 && v.cpdy === 0) {
        const b = Zn({
          x0: s[0],
          x1: s[0] + v.dx,
          y0: s[1],
          y1: s[1] + v.dy
        });
        a += b.getTotalLength(), l.push(b);
      } else
        p = Bc({
          startX: s[0],
          startY: s[1],
          cpx: s[0] + v.cpdx,
          cpy: s[1] + v.cpdy,
          x: s[0] + v.dx,
          y: s[1] + v.dy
        }), a += p.getTotalLength(), l.push(p);
      m = [s[0] + v.cpdx, s[1] + v.cpdy], s = [v.dx + s[0], v.dy + s[1]];
    }
    if (v.type === "T") {
      const b = n[g - 1], S = b.type === "Q" || b.type === "q" || b.type === "T" || b.type === "t";
      if (g > 0 && S)
        p = Bc({
          startX: s[0],
          startY: s[1],
          cpx: 2 * s[0] - m[0],
          cpy: 2 * s[1] - m[1],
          x: v.x,
          y: v.y
        }), l.push(p), a += p.getTotalLength();
      else {
        const C = Zn({
          x0: s[0],
          x1: v.x,
          y0: s[1],
          y1: v.y
        });
        l.push(C), a += C.getTotalLength();
      }
      m = S ? [2 * s[0] - m[0], 2 * s[1] - m[1]] : [s[0], s[1]], s = [v.x, v.y];
    }
    if (v.type === "t") {
      const b = n[g - 1], S = b.type === "Q" || b.type === "q" || b.type === "T" || b.type === "t";
      if (g > 0 && S)
        p = Bc({
          startX: s[0],
          startY: s[1],
          cpx: 2 * s[0] - m[0],
          cpy: 2 * s[1] - m[1],
          x: s[0] + v.dx,
          y: s[1] + v.dy
        }), a += p.getTotalLength(), l.push(p);
      else {
        const C = Zn({
          x0: s[0],
          x1: s[0] + v.dx,
          y0: s[1],
          y1: s[1] + v.dy
        });
        a += C.getTotalLength(), l.push(C);
      }
      m = S ? [2 * s[0] - m[0], 2 * s[1] - m[1]] : [s[0], s[1]], s = [v.dx + s[0], v.dy + s[1]];
    }
    if (v.type === "A") {
      const b = $2({
        x0: s[0],
        y0: s[1],
        rx: v.rx,
        ry: v.ry,
        xAxisRotate: v.xAxisRotation,
        LargeArcFlag: v.largeArcFlag,
        SweepFlag: v.sweepFlag,
        x1: v.x,
        y1: v.y
      });
      a += b.getTotalLength(), s = [v.x, v.y], l.push(b);
    }
    if (v.type === "a") {
      const b = $2({
        x0: s[0],
        y0: s[1],
        rx: v.rx,
        ry: v.ry,
        xAxisRotate: v.xAxisRotation,
        LargeArcFlag: v.largeArcFlag,
        SweepFlag: v.sweepFlag,
        x1: s[0] + v.dx,
        y1: s[1] + v.dy
      });
      a += b.getTotalLength(), s = [s[0] + v.dx, s[1] + v.dy], l.push(b);
    }
    i.push(a);
  }
  return {
    segments: y,
    initialPoint: u,
    totalLength: a,
    partialLengths: i,
    functions: l
  };
}, f4 = (n) => {
  const a = IM(n);
  return kM(a);
}, PM = (n) => f4(n).totalLength, VM = (n, a) => {
  if (a < 0)
    throw new Error("Length less than 0 was passed");
  a > n.totalLength && (a = n.totalLength);
  let i = n.partialLengths.length - 1;
  for (; n.partialLengths[i] >= a && i > 0; )
    i--;
  return {
    lengthIntoInstruction: a - n.partialLengths[i],
    index: i
  };
}, o0 = (n, a) => {
  const i = f4(n);
  if (a > i.totalLength)
    return null;
  const l = VM(i, a), u = i.functions[l.index + 1];
  if (u)
    return u.getPointAtLength(l.lengthIntoInstruction);
  if (i.initialPoint)
    return i.initialPoint;
  throw new Error("Wrong function at this part.");
};
const Y0 = 1080, K0 = 420, G2 = 240, Qo = "M 140 230 C 300 100, 440 330, 580 190 S 840 80, 960 210", X0 = 40, mv = 14, l0 = 188, u0 = 48, HM = "M838.128 1438V1111.19L877.589 1433.26C1031.84 1414.36 1173.9 1339.81 1277.08 1223.6C1380.27 1107.39 1437.49 957.51 1438 802.101C1438.51 646.693 1382.28 496.441 1279.86 379.552C1177.45 262.663 1035.89 187.176 881.758 167.26L838.128 504.925V162H761.873V492.357L681.227 171.995L607.279 190.61L696.254 544.058L514.017 228.415L447.979 266.543L622.167 568.245L375.827 321.906L321.906 375.826L568.257 622.176L266.54 447.98L228.413 514.019L530.128 688.214L193.608 598.044L173.872 671.701L510.397 761.873H162V838.127H510.393L173.871 928.298L193.608 1001.95L530.133 911.783L228.413 1085.98L266.541 1152.02L568.257 977.824L321.906 1224.17L375.826 1278.1L622.175 1031.75L447.98 1333.46L514.019 1371.59L688.214 1069.87L598.044 1406.39L671.701 1426.13L761.873 1089.6V1438H838.128ZM827.256 589.064C818.332 587.922 809.235 587.333 800.001 587.333C682.548 587.333 587.334 682.547 587.334 800C587.334 917.453 682.548 1012.67 800.001 1012.67C808.756 1012.67 817.388 1012.14 825.866 1011.11C931.119 998.348 1012.67 908.697 1012.67 800C1012.67 691.782 931.836 602.443 827.256 589.064Z", UM = [
  { at: 0.2, name: "Ontune AI", logo: "ontune" },
  { at: 0.84, name: "Microsoft", logo: "microsoft" }
], zi = UM.map((n, a) => {
  const i = 12 + a * (X0 + mv + 12);
  return { ...n, travelStart: i, arrive: i + X0 };
}), Q0 = zi[zi.length - 1].arrive + mv + 40;
let Y2 = !1;
const BM = (n) => 1 - (1 - n) ** 3, qM = (n) => {
  let a = 0;
  for (const i of zi) {
    if (n < i.travelStart) return a;
    if (n < i.arrive) {
      const l = (n - i.travelStart) / X0;
      return a + (i.at - a) * BM(l);
    }
    a = i.at;
  }
  return zi[zi.length - 1].at;
}, $M = (n, a) => n < a.arrive ? 0 : Math.min(1, (n - a.arrive) / mv), GM = ({ x: n, y: a }) => /* @__PURE__ */ x.jsxs("g", { transform: `translate(${n} ${a}) scale(1.05)`, children: [
  /* @__PURE__ */ x.jsx("rect", { fill: "#f25022", x: "1", y: "1", width: "10", height: "10" }),
  /* @__PURE__ */ x.jsx("rect", { fill: "#7fba00", x: "12", y: "1", width: "10", height: "10" }),
  /* @__PURE__ */ x.jsx("rect", { fill: "#00a4ef", x: "1", y: "12", width: "10", height: "10" }),
  /* @__PURE__ */ x.jsx("rect", { fill: "#ffb900", x: "12", y: "12", width: "10", height: "10" })
] }), YM = ({ x: n, y: a, name: i, logo: l, amount: u }) => {
  const s = a - 20 - u0, m = `M ${n} ${s} H ${n + l0 - 16} L ${n + l0 - 30} ${s + u0 / 2} L ${n + l0 - 16} ${s + u0} H ${n} Z`;
  return /* @__PURE__ */ x.jsxs("g", { opacity: u, transform: `translate(0 ${(1 - u) * 10})`, children: [
    /* @__PURE__ */ x.jsx("line", { x1: n, y1: a - 8, x2: n, y2: s + 2, stroke: "#243044", strokeWidth: "2.5", strokeLinecap: "round" }),
    /* @__PURE__ */ x.jsx("path", { d: m, fill: "#fff", stroke: "#d7dee7", strokeWidth: "1.5", filter: "url(#flag-shadow)" }),
    l === "ontune" ? /* @__PURE__ */ x.jsx("svg", { x: n + 12, y: s + 11, width: "26", height: "26", viewBox: "150 150 1300 1300", children: /* @__PURE__ */ x.jsx("path", { fill: "#111", fillRule: "evenodd", d: HM }) }) : /* @__PURE__ */ x.jsx(GM, { x: n + 12, y: s + 12 }),
    /* @__PURE__ */ x.jsx(
      "text",
      {
        x: n + 48,
        y: s + 30,
        fill: "#0a2540",
        fontSize: "16",
        fontWeight: "700",
        fontFamily: "Inter, Segoe UI, sans-serif",
        children: i
      }
    )
  ] });
}, KM = () => {
  const n = Mn();
  n >= Q0 - 1 && (Y2 = !0);
  const a = Y2 ? Q0 - 1 : n, i = PM(Qo), l = o0(Qo, i * qM(a));
  return /* @__PURE__ */ x.jsx(dl, { style: { background: "transparent", fontFamily: "Inter, Segoe UI, sans-serif" }, children: /* @__PURE__ */ x.jsxs("svg", { width: Y0, height: K0, viewBox: `0 0 ${Y0} ${K0}`, children: [
    /* @__PURE__ */ x.jsxs("defs", { children: [
      /* @__PURE__ */ x.jsxs("linearGradient", { id: "path-light", x1: "0", y1: "0", x2: "1", y2: "0", children: [
        /* @__PURE__ */ x.jsx("stop", { offset: "0", stopColor: "#635bff" }),
        /* @__PURE__ */ x.jsx("stop", { offset: "0.5", stopColor: "#2f9eed" }),
        /* @__PURE__ */ x.jsx("stop", { offset: "1", stopColor: "#e2b15a" })
      ] }),
      /* @__PURE__ */ x.jsx("filter", { id: "flag-shadow", x: "-10%", y: "-20%", width: "130%", height: "160%", children: /* @__PURE__ */ x.jsx("feDropShadow", { dx: "0", dy: "2", stdDeviation: "2.2", floodColor: "#0a2540", floodOpacity: "0.14" }) })
    ] }),
    /* @__PURE__ */ x.jsx("circle", { cx: "200", cy: "120", r: "72", fill: "#635bff", opacity: "0.08" }),
    /* @__PURE__ */ x.jsx("circle", { cx: "620", cy: "280", r: "90", fill: "#0b7ec8", opacity: "0.08" }),
    /* @__PURE__ */ x.jsx("circle", { cx: "900", cy: "130", r: "64", fill: "#e2b15a", opacity: "0.16" }),
    /* @__PURE__ */ x.jsx("path", { d: Qo, fill: "none", stroke: "url(#path-light)", strokeWidth: "14", strokeLinecap: "round", opacity: "0.22" }),
    /* @__PURE__ */ x.jsx("path", { d: Qo, fill: "none", stroke: "url(#path-light)", strokeWidth: "3", strokeLinecap: "round" }),
    zi.map((u) => {
      const s = o0(Qo, i * u.at);
      return /* @__PURE__ */ x.jsx("circle", { cx: s.x, cy: s.y, r: "7", fill: "#fff", stroke: "#0a2540", strokeWidth: "2" }, u.name);
    }),
    /* @__PURE__ */ x.jsx("circle", { cx: l.x, cy: l.y, r: "9", fill: "#635bff" }),
    /* @__PURE__ */ x.jsx("circle", { cx: l.x, cy: l.y, r: "3.5", fill: "#fff" }),
    zi.map((u) => {
      const s = o0(Qo, i * u.at);
      return /* @__PURE__ */ x.jsx(
        YM,
        {
          x: s.x,
          y: s.y,
          name: u.name,
          logo: u.logo,
          amount: $M(a, u)
        },
        u.name
      );
    })
  ] }) });
}, XM = {
  path: { component: KM, width: Y0, height: K0, duration: Q0, loop: !1 },
  review: { component: gM, width: 420, height: 180, duration: G2, loop: !0 },
  voice: { component: yM, width: 420, height: 150, duration: G2, loop: !0 },
  card: { component: bM, width: 480, height: 220, duration: 180, loop: !0 },
  code: { component: wM, width: 480, height: 210, duration: 220, loop: !0 }
}, s0 = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
document.querySelectorAll("[data-film]").forEach((n) => {
  const a = XM[n.dataset.film];
  a && ax.createRoot(n).render(
    /* @__PURE__ */ x.jsx(
      cM,
      {
        component: a.component,
        durationInFrames: a.duration,
        compositionWidth: a.width,
        compositionHeight: a.height,
        fps: 30,
        autoPlay: !s0,
        loop: !s0 && a.loop,
        moveToBeginningWhenEnded: !1,
        initialFrame: s0 ? a.duration - 1 : 0,
        controls: !1,
        clickToPlay: !1,
        style: { width: "100%", background: "transparent" }
      }
    )
  );
});
