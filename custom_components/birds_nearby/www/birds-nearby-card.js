/*! birds-nearby-card 2.0.0 | MIT License */
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __decorateClass = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc(target, key) : target;
  for (var i5 = decorators.length - 1, decorator; i5 >= 0; i5--)
    if (decorator = decorators[i5])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp(target, key, result);
  return result;
};

// node_modules/@lit/reactive-element/css-tag.js
var t = globalThis;
var e = t.ShadowRoot && (void 0 === t.ShadyCSS || t.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype;
var s = /* @__PURE__ */ Symbol();
var o = /* @__PURE__ */ new WeakMap();
var n = class {
  constructor(t3, e5, o6) {
    if (this._$cssResult$ = true, o6 !== s) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t3, this.t = e5;
  }
  get styleSheet() {
    let t3 = this.o;
    const s4 = this.t;
    if (e && void 0 === t3) {
      const e5 = void 0 !== s4 && 1 === s4.length;
      e5 && (t3 = o.get(s4)), void 0 === t3 && ((this.o = t3 = new CSSStyleSheet()).replaceSync(this.cssText), e5 && o.set(s4, t3));
    }
    return t3;
  }
  toString() {
    return this.cssText;
  }
};
var r = (t3) => new n("string" == typeof t3 ? t3 : t3 + "", void 0, s);
var i = (t3, ...e5) => {
  const o6 = 1 === t3.length ? t3[0] : e5.reduce((e6, s4, o7) => e6 + ((t4) => {
    if (true === t4._$cssResult$) return t4.cssText;
    if ("number" == typeof t4) return t4;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + t4 + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s4) + t3[o7 + 1], t3[0]);
  return new n(o6, t3, s);
};
var S = (s4, o6) => {
  if (e) s4.adoptedStyleSheets = o6.map((t3) => t3 instanceof CSSStyleSheet ? t3 : t3.styleSheet);
  else for (const e5 of o6) {
    const o7 = document.createElement("style"), n5 = t.litNonce;
    void 0 !== n5 && o7.setAttribute("nonce", n5), o7.textContent = e5.cssText, s4.appendChild(o7);
  }
};
var c = e ? (t3) => t3 : (t3) => t3 instanceof CSSStyleSheet ? ((t4) => {
  let e5 = "";
  for (const s4 of t4.cssRules) e5 += s4.cssText;
  return r(e5);
})(t3) : t3;

// node_modules/@lit/reactive-element/reactive-element.js
var { is: i2, defineProperty: e2, getOwnPropertyDescriptor: h, getOwnPropertyNames: r2, getOwnPropertySymbols: o2, getPrototypeOf: n2 } = Object;
var a = globalThis;
var c2 = a.trustedTypes;
var l = c2 ? c2.emptyScript : "";
var p = a.reactiveElementPolyfillSupport;
var d = (t3, s4) => t3;
var u = { toAttribute(t3, s4) {
  switch (s4) {
    case Boolean:
      t3 = t3 ? l : null;
      break;
    case Object:
    case Array:
      t3 = null == t3 ? t3 : JSON.stringify(t3);
  }
  return t3;
}, fromAttribute(t3, s4) {
  let i5 = t3;
  switch (s4) {
    case Boolean:
      i5 = null !== t3;
      break;
    case Number:
      i5 = null === t3 ? null : Number(t3);
      break;
    case Object:
    case Array:
      try {
        i5 = JSON.parse(t3);
      } catch (t4) {
        i5 = null;
      }
  }
  return i5;
} };
var f = (t3, s4) => !i2(t3, s4);
var b = { attribute: true, type: String, converter: u, reflect: false, useDefault: false, hasChanged: f };
Symbol.metadata ?? (Symbol.metadata = /* @__PURE__ */ Symbol("metadata")), a.litPropertyMetadata ?? (a.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
var y = class extends HTMLElement {
  static addInitializer(t3) {
    this._$Ei(), (this.l ?? (this.l = [])).push(t3);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t3, s4 = b) {
    if (s4.state && (s4.attribute = false), this._$Ei(), this.prototype.hasOwnProperty(t3) && ((s4 = Object.create(s4)).wrapped = true), this.elementProperties.set(t3, s4), !s4.noAccessor) {
      const i5 = /* @__PURE__ */ Symbol(), h3 = this.getPropertyDescriptor(t3, i5, s4);
      void 0 !== h3 && e2(this.prototype, t3, h3);
    }
  }
  static getPropertyDescriptor(t3, s4, i5) {
    const { get: e5, set: r6 } = h(this.prototype, t3) ?? { get() {
      return this[s4];
    }, set(t4) {
      this[s4] = t4;
    } };
    return { get: e5, set(s5) {
      const h3 = e5?.call(this);
      r6?.call(this, s5), this.requestUpdate(t3, h3, i5);
    }, configurable: true, enumerable: true };
  }
  static getPropertyOptions(t3) {
    return this.elementProperties.get(t3) ?? b;
  }
  static _$Ei() {
    if (this.hasOwnProperty(d("elementProperties"))) return;
    const t3 = n2(this);
    t3.finalize(), void 0 !== t3.l && (this.l = [...t3.l]), this.elementProperties = new Map(t3.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(d("finalized"))) return;
    if (this.finalized = true, this._$Ei(), this.hasOwnProperty(d("properties"))) {
      const t4 = this.properties, s4 = [...r2(t4), ...o2(t4)];
      for (const i5 of s4) this.createProperty(i5, t4[i5]);
    }
    const t3 = this[Symbol.metadata];
    if (null !== t3) {
      const s4 = litPropertyMetadata.get(t3);
      if (void 0 !== s4) for (const [t4, i5] of s4) this.elementProperties.set(t4, i5);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [t4, s4] of this.elementProperties) {
      const i5 = this._$Eu(t4, s4);
      void 0 !== i5 && this._$Eh.set(i5, t4);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(s4) {
    const i5 = [];
    if (Array.isArray(s4)) {
      const e5 = new Set(s4.flat(1 / 0).reverse());
      for (const s5 of e5) i5.unshift(c(s5));
    } else void 0 !== s4 && i5.push(c(s4));
    return i5;
  }
  static _$Eu(t3, s4) {
    const i5 = s4.attribute;
    return false === i5 ? void 0 : "string" == typeof i5 ? i5 : "string" == typeof t3 ? t3.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = false, this.hasUpdated = false, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((t3) => this.enableUpdating = t3), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((t3) => t3(this));
  }
  addController(t3) {
    (this._$EO ?? (this._$EO = /* @__PURE__ */ new Set())).add(t3), void 0 !== this.renderRoot && this.isConnected && t3.hostConnected?.();
  }
  removeController(t3) {
    this._$EO?.delete(t3);
  }
  _$E_() {
    const t3 = /* @__PURE__ */ new Map(), s4 = this.constructor.elementProperties;
    for (const i5 of s4.keys()) this.hasOwnProperty(i5) && (t3.set(i5, this[i5]), delete this[i5]);
    t3.size > 0 && (this._$Ep = t3);
  }
  createRenderRoot() {
    const t3 = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return S(t3, this.constructor.elementStyles), t3;
  }
  connectedCallback() {
    this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this.enableUpdating(true), this._$EO?.forEach((t3) => t3.hostConnected?.());
  }
  enableUpdating(t3) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((t3) => t3.hostDisconnected?.());
  }
  attributeChangedCallback(t3, s4, i5) {
    this._$AK(t3, i5);
  }
  _$ET(t3, s4) {
    const i5 = this.constructor.elementProperties.get(t3), e5 = this.constructor._$Eu(t3, i5);
    if (void 0 !== e5 && true === i5.reflect) {
      const h3 = (void 0 !== i5.converter?.toAttribute ? i5.converter : u).toAttribute(s4, i5.type);
      this._$Em = t3, null == h3 ? this.removeAttribute(e5) : this.setAttribute(e5, h3), this._$Em = null;
    }
  }
  _$AK(t3, s4) {
    const i5 = this.constructor, e5 = i5._$Eh.get(t3);
    if (void 0 !== e5 && this._$Em !== e5) {
      const t4 = i5.getPropertyOptions(e5), h3 = "function" == typeof t4.converter ? { fromAttribute: t4.converter } : void 0 !== t4.converter?.fromAttribute ? t4.converter : u;
      this._$Em = e5;
      const r6 = h3.fromAttribute(s4, t4.type);
      this[e5] = r6 ?? this._$Ej?.get(e5) ?? r6, this._$Em = null;
    }
  }
  requestUpdate(t3, s4, i5, e5 = false, h3) {
    if (void 0 !== t3) {
      const r6 = this.constructor;
      if (false === e5 && (h3 = this[t3]), i5 ?? (i5 = r6.getPropertyOptions(t3)), !((i5.hasChanged ?? f)(h3, s4) || i5.useDefault && i5.reflect && h3 === this._$Ej?.get(t3) && !this.hasAttribute(r6._$Eu(t3, i5)))) return;
      this.C(t3, s4, i5);
    }
    false === this.isUpdatePending && (this._$ES = this._$EP());
  }
  C(t3, s4, { useDefault: i5, reflect: e5, wrapped: h3 }, r6) {
    i5 && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(t3) && (this._$Ej.set(t3, r6 ?? s4 ?? this[t3]), true !== h3 || void 0 !== r6) || (this._$AL.has(t3) || (this.hasUpdated || i5 || (s4 = void 0), this._$AL.set(t3, s4)), true === e5 && this._$Em !== t3 && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(t3));
  }
  async _$EP() {
    this.isUpdatePending = true;
    try {
      await this._$ES;
    } catch (t4) {
      Promise.reject(t4);
    }
    const t3 = this.scheduleUpdate();
    return null != t3 && await t3, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this._$Ep) {
        for (const [t5, s5] of this._$Ep) this[t5] = s5;
        this._$Ep = void 0;
      }
      const t4 = this.constructor.elementProperties;
      if (t4.size > 0) for (const [s5, i5] of t4) {
        const { wrapped: t5 } = i5, e5 = this[s5];
        true !== t5 || this._$AL.has(s5) || void 0 === e5 || this.C(s5, void 0, i5, e5);
      }
    }
    let t3 = false;
    const s4 = this._$AL;
    try {
      t3 = this.shouldUpdate(s4), t3 ? (this.willUpdate(s4), this._$EO?.forEach((t4) => t4.hostUpdate?.()), this.update(s4)) : this._$EM();
    } catch (s5) {
      throw t3 = false, this._$EM(), s5;
    }
    t3 && this._$AE(s4);
  }
  willUpdate(t3) {
  }
  _$AE(t3) {
    this._$EO?.forEach((t4) => t4.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = true, this.firstUpdated(t3)), this.updated(t3);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = false;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(t3) {
    return true;
  }
  update(t3) {
    this._$Eq && (this._$Eq = this._$Eq.forEach((t4) => this._$ET(t4, this[t4]))), this._$EM();
  }
  updated(t3) {
  }
  firstUpdated(t3) {
  }
};
y.elementStyles = [], y.shadowRootOptions = { mode: "open" }, y[d("elementProperties")] = /* @__PURE__ */ new Map(), y[d("finalized")] = /* @__PURE__ */ new Map(), p?.({ ReactiveElement: y }), (a.reactiveElementVersions ?? (a.reactiveElementVersions = [])).push("2.1.2");

// node_modules/lit-html/lit-html.js
var t2 = globalThis;
var i3 = (t3) => t3;
var s2 = t2.trustedTypes;
var e3 = s2 ? s2.createPolicy("lit-html", { createHTML: (t3) => t3 }) : void 0;
var h2 = "$lit$";
var o3 = `lit$${Math.random().toFixed(9).slice(2)}$`;
var n3 = "?" + o3;
var r3 = `<${n3}>`;
var l2 = document;
var c3 = () => l2.createComment("");
var a2 = (t3) => null === t3 || "object" != typeof t3 && "function" != typeof t3;
var u2 = Array.isArray;
var d2 = (t3) => u2(t3) || "function" == typeof t3?.[Symbol.iterator];
var f2 = "[ 	\n\f\r]";
var v = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g;
var _ = /-->/g;
var m = />/g;
var p2 = RegExp(`>|${f2}(?:([^\\s"'>=/]+)(${f2}*=${f2}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g");
var g = /'/g;
var $ = /"/g;
var y2 = /^(?:script|style|textarea|title)$/i;
var x = (t3) => (i5, ...s4) => ({ _$litType$: t3, strings: i5, values: s4 });
var b2 = x(1);
var w = x(2);
var T = x(3);
var E = /* @__PURE__ */ Symbol.for("lit-noChange");
var A = /* @__PURE__ */ Symbol.for("lit-nothing");
var C = /* @__PURE__ */ new WeakMap();
var P = l2.createTreeWalker(l2, 129);
function V(t3, i5) {
  if (!u2(t3) || !t3.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return void 0 !== e3 ? e3.createHTML(i5) : i5;
}
var N = (t3, i5) => {
  const s4 = t3.length - 1, e5 = [];
  let n5, l3 = 2 === i5 ? "<svg>" : 3 === i5 ? "<math>" : "", c4 = v;
  for (let i6 = 0; i6 < s4; i6++) {
    const s5 = t3[i6];
    let a3, u3, d3 = -1, f3 = 0;
    for (; f3 < s5.length && (c4.lastIndex = f3, u3 = c4.exec(s5), null !== u3); ) f3 = c4.lastIndex, c4 === v ? "!--" === u3[1] ? c4 = _ : void 0 !== u3[1] ? c4 = m : void 0 !== u3[2] ? (y2.test(u3[2]) && (n5 = RegExp("</" + u3[2], "g")), c4 = p2) : void 0 !== u3[3] && (c4 = p2) : c4 === p2 ? ">" === u3[0] ? (c4 = n5 ?? v, d3 = -1) : void 0 === u3[1] ? d3 = -2 : (d3 = c4.lastIndex - u3[2].length, a3 = u3[1], c4 = void 0 === u3[3] ? p2 : '"' === u3[3] ? $ : g) : c4 === $ || c4 === g ? c4 = p2 : c4 === _ || c4 === m ? c4 = v : (c4 = p2, n5 = void 0);
    const x2 = c4 === p2 && t3[i6 + 1].startsWith("/>") ? " " : "";
    l3 += c4 === v ? s5 + r3 : d3 >= 0 ? (e5.push(a3), s5.slice(0, d3) + h2 + s5.slice(d3) + o3 + x2) : s5 + o3 + (-2 === d3 ? i6 : x2);
  }
  return [V(t3, l3 + (t3[s4] || "<?>") + (2 === i5 ? "</svg>" : 3 === i5 ? "</math>" : "")), e5];
};
var S2 = class _S {
  constructor({ strings: t3, _$litType$: i5 }, e5) {
    let r6;
    this.parts = [];
    let l3 = 0, a3 = 0;
    const u3 = t3.length - 1, d3 = this.parts, [f3, v2] = N(t3, i5);
    if (this.el = _S.createElement(f3, e5), P.currentNode = this.el.content, 2 === i5 || 3 === i5) {
      const t4 = this.el.content.firstChild;
      t4.replaceWith(...t4.childNodes);
    }
    for (; null !== (r6 = P.nextNode()) && d3.length < u3; ) {
      if (1 === r6.nodeType) {
        if (r6.hasAttributes()) for (const t4 of r6.getAttributeNames()) if (t4.endsWith(h2)) {
          const i6 = v2[a3++], s4 = r6.getAttribute(t4).split(o3), e6 = /([.?@])?(.*)/.exec(i6);
          d3.push({ type: 1, index: l3, name: e6[2], strings: s4, ctor: "." === e6[1] ? I : "?" === e6[1] ? L : "@" === e6[1] ? z : H }), r6.removeAttribute(t4);
        } else t4.startsWith(o3) && (d3.push({ type: 6, index: l3 }), r6.removeAttribute(t4));
        if (y2.test(r6.tagName)) {
          const t4 = r6.textContent.split(o3), i6 = t4.length - 1;
          if (i6 > 0) {
            r6.textContent = s2 ? s2.emptyScript : "";
            for (let s4 = 0; s4 < i6; s4++) r6.append(t4[s4], c3()), P.nextNode(), d3.push({ type: 2, index: ++l3 });
            r6.append(t4[i6], c3());
          }
        }
      } else if (8 === r6.nodeType) if (r6.data === n3) d3.push({ type: 2, index: l3 });
      else {
        let t4 = -1;
        for (; -1 !== (t4 = r6.data.indexOf(o3, t4 + 1)); ) d3.push({ type: 7, index: l3 }), t4 += o3.length - 1;
      }
      l3++;
    }
  }
  static createElement(t3, i5) {
    const s4 = l2.createElement("template");
    return s4.innerHTML = t3, s4;
  }
};
function M(t3, i5, s4 = t3, e5) {
  if (i5 === E) return i5;
  let h3 = void 0 !== e5 ? s4._$Co?.[e5] : s4._$Cl;
  const o6 = a2(i5) ? void 0 : i5._$litDirective$;
  return h3?.constructor !== o6 && (h3?._$AO?.(false), void 0 === o6 ? h3 = void 0 : (h3 = new o6(t3), h3._$AT(t3, s4, e5)), void 0 !== e5 ? (s4._$Co ?? (s4._$Co = []))[e5] = h3 : s4._$Cl = h3), void 0 !== h3 && (i5 = M(t3, h3._$AS(t3, i5.values), h3, e5)), i5;
}
var R = class {
  constructor(t3, i5) {
    this._$AV = [], this._$AN = void 0, this._$AD = t3, this._$AM = i5;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t3) {
    const { el: { content: i5 }, parts: s4 } = this._$AD, e5 = (t3?.creationScope ?? l2).importNode(i5, true);
    P.currentNode = e5;
    let h3 = P.nextNode(), o6 = 0, n5 = 0, r6 = s4[0];
    for (; void 0 !== r6; ) {
      if (o6 === r6.index) {
        let i6;
        2 === r6.type ? i6 = new k(h3, h3.nextSibling, this, t3) : 1 === r6.type ? i6 = new r6.ctor(h3, r6.name, r6.strings, this, t3) : 6 === r6.type && (i6 = new Z(h3, this, t3)), this._$AV.push(i6), r6 = s4[++n5];
      }
      o6 !== r6?.index && (h3 = P.nextNode(), o6++);
    }
    return P.currentNode = l2, e5;
  }
  p(t3) {
    let i5 = 0;
    for (const s4 of this._$AV) void 0 !== s4 && (void 0 !== s4.strings ? (s4._$AI(t3, s4, i5), i5 += s4.strings.length - 2) : s4._$AI(t3[i5])), i5++;
  }
};
var k = class _k {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(t3, i5, s4, e5) {
    this.type = 2, this._$AH = A, this._$AN = void 0, this._$AA = t3, this._$AB = i5, this._$AM = s4, this.options = e5, this._$Cv = e5?.isConnected ?? true;
  }
  get parentNode() {
    let t3 = this._$AA.parentNode;
    const i5 = this._$AM;
    return void 0 !== i5 && 11 === t3?.nodeType && (t3 = i5.parentNode), t3;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t3, i5 = this) {
    t3 = M(this, t3, i5), a2(t3) ? t3 === A || null == t3 || "" === t3 ? (this._$AH !== A && this._$AR(), this._$AH = A) : t3 !== this._$AH && t3 !== E && this._(t3) : void 0 !== t3._$litType$ ? this.$(t3) : void 0 !== t3.nodeType ? this.T(t3) : d2(t3) ? this.k(t3) : this._(t3);
  }
  O(t3) {
    return this._$AA.parentNode.insertBefore(t3, this._$AB);
  }
  T(t3) {
    this._$AH !== t3 && (this._$AR(), this._$AH = this.O(t3));
  }
  _(t3) {
    this._$AH !== A && a2(this._$AH) ? this._$AA.nextSibling.data = t3 : this.T(l2.createTextNode(t3)), this._$AH = t3;
  }
  $(t3) {
    const { values: i5, _$litType$: s4 } = t3, e5 = "number" == typeof s4 ? this._$AC(t3) : (void 0 === s4.el && (s4.el = S2.createElement(V(s4.h, s4.h[0]), this.options)), s4);
    if (this._$AH?._$AD === e5) this._$AH.p(i5);
    else {
      const t4 = new R(e5, this), s5 = t4.u(this.options);
      t4.p(i5), this.T(s5), this._$AH = t4;
    }
  }
  _$AC(t3) {
    let i5 = C.get(t3.strings);
    return void 0 === i5 && C.set(t3.strings, i5 = new S2(t3)), i5;
  }
  k(t3) {
    u2(this._$AH) || (this._$AH = [], this._$AR());
    const i5 = this._$AH;
    let s4, e5 = 0;
    for (const h3 of t3) e5 === i5.length ? i5.push(s4 = new _k(this.O(c3()), this.O(c3()), this, this.options)) : s4 = i5[e5], s4._$AI(h3), e5++;
    e5 < i5.length && (this._$AR(s4 && s4._$AB.nextSibling, e5), i5.length = e5);
  }
  _$AR(t3 = this._$AA.nextSibling, s4) {
    for (this._$AP?.(false, true, s4); t3 !== this._$AB; ) {
      const s5 = i3(t3).nextSibling;
      i3(t3).remove(), t3 = s5;
    }
  }
  setConnected(t3) {
    void 0 === this._$AM && (this._$Cv = t3, this._$AP?.(t3));
  }
};
var H = class {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t3, i5, s4, e5, h3) {
    this.type = 1, this._$AH = A, this._$AN = void 0, this.element = t3, this.name = i5, this._$AM = e5, this.options = h3, s4.length > 2 || "" !== s4[0] || "" !== s4[1] ? (this._$AH = Array(s4.length - 1).fill(new String()), this.strings = s4) : this._$AH = A;
  }
  _$AI(t3, i5 = this, s4, e5) {
    const h3 = this.strings;
    let o6 = false;
    if (void 0 === h3) t3 = M(this, t3, i5, 0), o6 = !a2(t3) || t3 !== this._$AH && t3 !== E, o6 && (this._$AH = t3);
    else {
      const e6 = t3;
      let n5, r6;
      for (t3 = h3[0], n5 = 0; n5 < h3.length - 1; n5++) r6 = M(this, e6[s4 + n5], i5, n5), r6 === E && (r6 = this._$AH[n5]), o6 || (o6 = !a2(r6) || r6 !== this._$AH[n5]), r6 === A ? t3 = A : t3 !== A && (t3 += (r6 ?? "") + h3[n5 + 1]), this._$AH[n5] = r6;
    }
    o6 && !e5 && this.j(t3);
  }
  j(t3) {
    t3 === A ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t3 ?? "");
  }
};
var I = class extends H {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t3) {
    this.element[this.name] = t3 === A ? void 0 : t3;
  }
};
var L = class extends H {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t3) {
    this.element.toggleAttribute(this.name, !!t3 && t3 !== A);
  }
};
var z = class extends H {
  constructor(t3, i5, s4, e5, h3) {
    super(t3, i5, s4, e5, h3), this.type = 5;
  }
  _$AI(t3, i5 = this) {
    if ((t3 = M(this, t3, i5, 0) ?? A) === E) return;
    const s4 = this._$AH, e5 = t3 === A && s4 !== A || t3.capture !== s4.capture || t3.once !== s4.once || t3.passive !== s4.passive, h3 = t3 !== A && (s4 === A || e5);
    e5 && this.element.removeEventListener(this.name, this, s4), h3 && this.element.addEventListener(this.name, this, t3), this._$AH = t3;
  }
  handleEvent(t3) {
    "function" == typeof this._$AH ? this._$AH.call(this.options?.host ?? this.element, t3) : this._$AH.handleEvent(t3);
  }
};
var Z = class {
  constructor(t3, i5, s4) {
    this.element = t3, this.type = 6, this._$AN = void 0, this._$AM = i5, this.options = s4;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t3) {
    M(this, t3);
  }
};
var B = t2.litHtmlPolyfillSupport;
B?.(S2, k), (t2.litHtmlVersions ?? (t2.litHtmlVersions = [])).push("3.3.3");
var D = (t3, i5, s4) => {
  const e5 = s4?.renderBefore ?? i5;
  let h3 = e5._$litPart$;
  if (void 0 === h3) {
    const t4 = s4?.renderBefore ?? null;
    e5._$litPart$ = h3 = new k(i5.insertBefore(c3(), t4), t4, void 0, s4 ?? {});
  }
  return h3._$AI(t3), h3;
};

// node_modules/lit-element/lit-element.js
var s3 = globalThis;
var i4 = class extends y {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    var _a;
    const t3 = super.createRenderRoot();
    return (_a = this.renderOptions).renderBefore ?? (_a.renderBefore = t3.firstChild), t3;
  }
  update(t3) {
    const r6 = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t3), this._$Do = D(r6, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(true);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(false);
  }
  render() {
    return E;
  }
};
i4._$litElement$ = true, i4["finalized"] = true, s3.litElementHydrateSupport?.({ LitElement: i4 });
var o4 = s3.litElementPolyfillSupport;
o4?.({ LitElement: i4 });
(s3.litElementVersions ?? (s3.litElementVersions = [])).push("4.2.2");

// node_modules/@lit/reactive-element/decorators/property.js
var o5 = { attribute: true, type: String, converter: u, reflect: false, hasChanged: f };
var r4 = (t3 = o5, e5, r6) => {
  const { kind: n5, metadata: i5 } = r6;
  let s4 = globalThis.litPropertyMetadata.get(i5);
  if (void 0 === s4 && globalThis.litPropertyMetadata.set(i5, s4 = /* @__PURE__ */ new Map()), "setter" === n5 && ((t3 = Object.create(t3)).wrapped = true), s4.set(r6.name, t3), "accessor" === n5) {
    const { name: o6 } = r6;
    return { set(r7) {
      const n6 = e5.get.call(this);
      e5.set.call(this, r7), this.requestUpdate(o6, n6, t3, true, r7);
    }, init(e6) {
      return void 0 !== e6 && this.C(o6, void 0, t3, e6), e6;
    } };
  }
  if ("setter" === n5) {
    const { name: o6 } = r6;
    return function(r7) {
      const n6 = this[o6];
      e5.call(this, r7), this.requestUpdate(o6, n6, t3, true, r7);
    };
  }
  throw Error("Unsupported decorator location: " + n5);
};
function n4(t3) {
  return (e5, o6) => "object" == typeof o6 ? r4(t3, e5, o6) : ((t4, e6, o7) => {
    const r6 = e6.hasOwnProperty(o7);
    return e6.constructor.createProperty(o7, t4), r6 ? Object.getOwnPropertyDescriptor(e6, o7) : void 0;
  })(t3, e5, o6);
}

// node_modules/@lit/reactive-element/decorators/state.js
function r5(r6) {
  return n4({ ...r6, state: true, attribute: false });
}

// src/const.ts
var CARD_VERSION = "2.0.0";
var PLATFORM = "birds_nearby";
var SENSORS = ["notable", "recent", "year_list"];
var SENSOR_ICONS = {
  notable: "mdi:star-outline",
  recent: "mdi:clock-outline",
  year_list: "mdi:format-list-numbered"
};
var THREATENED = ["VU", "EN", "CR", "EW", "EX"];
var DEFAULT_ICON = "mdi:bird";
function iconOf({ icon }) {
  return (icon ?? DEFAULT_ICON).trim();
}
var LAYOUTS = ["full", "line"];
var DEFAULT_LIST_ROWS = 5;
var LIST_MIN_ROWS = 3;

// src/editor-parts.ts
function helperOf(text, name, title = "") {
  const key = `editor.${name}_helper`;
  const helper = text(key);
  return helper === key ? void 0 : helper.replace("{title}", () => title);
}
function dropdown(name, values, text) {
  return {
    name,
    required: true,
    selector: { select: { mode: "dropdown", options: values.map((value) => ({ value, label: text(`editor.${name}_${value}`) })) } }
  };
}
function layoutField(layouts, text) {
  return dropdown("layout", layouts, text);
}
function listRowsField(held) {
  return held ? [] : [{ name: "list_rows", selector: { number: { min: 1, max: 20, step: 1, mode: "box" } } }];
}

// src/list-size.ts
var ROW_PX = 56;
var ROW_GAP_PX = 8;
var DEFAULT_LIST_ROWS2 = 4;
var REMOVED_OPTIONS = ["height_mode", "max_height", "row_step", "scroll_indicator"];
function removedOptions(config) {
  return REMOVED_OPTIONS.filter((name) => name in config);
}
function rowsHeight(rows) {
  return rows * (ROW_PX + ROW_GAP_PX) - ROW_GAP_PX;
}
function rowsOf(height) {
  return Math.max(1, Math.ceil((height + ROW_GAP_PX) / (ROW_PX + ROW_GAP_PX)));
}
function validRows(config, minRows) {
  const rows = config.rows;
  return rows === void 0 || rows === null || Number.isInteger(rows) && rows >= minRows;
}
function validHeight(config, minRows) {
  const height = config.height;
  return height === void 0 || height === null || typeof height === "number" && height >= rowsHeight(minRows);
}
function validListRows(config) {
  const rows = config.list_rows;
  return rows === void 0 || rows === null || Number.isInteger(rows) && rows >= 1;
}
function layoutRows(config) {
  return config.grid_options ? config.grid_options.rows : config.layout_options?.grid_rows;
}
function wholeRows(height) {
  return rowsHeight(rowsOf(height));
}
function listHeight(config) {
  return (config.list_rows ?? DEFAULT_LIST_ROWS2) * (ROW_PX + ROW_GAP_PX);
}
function ownHeight(config) {
  if (typeof config.rows === "number") {
    return rowsHeight(config.rows);
  }
  return typeof config.height === "number" ? config.height : void 0;
}
function gridRows(config) {
  const height = ownHeight(config);
  return height === void 0 ? void 0 : rowsOf(height);
}
function heightStyle(config, layout) {
  if (layout === "grid" && typeof layoutRows(config) === "number") {
    return "height: 100%";
  }
  const height = ownHeight(config);
  return height === void 0 ? "" : `height: ${height}px`;
}
function cardSize(config, rest = 2) {
  const set = layoutRows(config);
  const held = typeof set === "number" ? rowsHeight(set) : ownHeight(config);
  return Math.ceil((held ?? wholeRows(listHeight(config) + rest * (ROW_PX + ROW_GAP_PX))) / 50);
}
function filledHeights(rest, list, most) {
  const content = rest + Math.min(list, most);
  const card = wholeRows(content - 0.01);
  return list > most ? { card, list: most + card - content } : { card };
}

// src/localize/languages/en.json
var en_default = {
  common: {
    name: "Birds Nearby",
    description: "An area's notable sightings, recent species and year list from the Birds Nearby integration",
    title: "Birds nearby",
    invalid_configuration: "Invalid configuration",
    choose_area: "Select an area in the card's settings",
    no_area: "Area not found",
    not_found: "Sensor not found",
    unavailable: "The sightings are not available right now",
    invalid_option: "Invalid option. layout must be full or line, title and icon text, and icon_color, hide_scrollbar and open_latest_month true or false.",
    removed_options: "These options are no longer in use, {options}. Remove them. The README's section on upgrading tells more.",
    invalid_rows: "Invalid rows. It must be a whole number of at least {min}.",
    invalid_height: "Invalid height. It must be a number of pixels, at least {min}.",
    invalid_list_rows: "Invalid list_rows. It must be a whole number of at least 1."
  },
  tabs: {
    notable: "Notable",
    recent: "Recent",
    year_list: "Year list"
  },
  empty: {
    notable: "No notable sightings in the last 30 days",
    recent_one: "No sightings in the last day",
    recent_other: "No sightings in the last {days} days",
    year_list: "No species on this year's list yet"
  },
  row: {
    present: "present",
    count_one: "{count} bird",
    count_other: "{count} birds",
    notable: "notable",
    unreviewed: "not reviewed",
    reports_one: "{count} checklist in 30 days",
    reports_other: "{count} checklists in 30 days",
    ebird: "The species on eBird",
    no_picture: "No picture found"
  },
  year: {
    before_installation: "Before installation",
    last_year: "Last year {date}"
  },
  line: {
    first_of_year: "first of the year",
    latest: "Latest sighting"
  },
  editor: {
    device: "Area",
    layout: "Layout",
    layout_full: "Full",
    layout_line: "Line",
    title: "Title",
    title_helper: "Left empty, the title shown is {title}. If a space is set as its content, the title is hidden. With no title and no icon the whole header is hidden.",
    icon: "Icon",
    icon_color: "Colour the icon by state",
    open_latest_month: "Open the year list's newest month",
    list_rows: "Greatest height of the list, in rows",
    list_rows_helper: "Rows mean the rows of a sections view. A list longer than this scrolls."
  }
};

// src/localize/languages/fi.json
var fi_default = {
  common: {
    name: "Lintuhavainnot",
    description: "Alueen huomionarvoiset havainnot, viimeaikaiset lajit ja vuosilista Birds Nearby -integraatiosta",
    title: "Lintuhavainnot",
    invalid_configuration: "Virheellinen konfiguraatio",
    choose_area: "Valitse alue kortin asetuksista",
    no_area: "Aluetta ei l\xF6ydy",
    not_found: "Anturia ei l\xF6ydy",
    unavailable: "Havainnot eiv\xE4t ole juuri nyt saatavilla",
    invalid_option: "Virheellinen asetus. layoutin on oltava full tai line, titlen ja iconin teksti\xE4, ja icon_colorin, hide_scrollbarin ja open_latest_monthin true tai false.",
    removed_options: "N\xE4m\xE4 asetukset eiv\xE4t ole en\xE4\xE4 k\xE4yt\xF6ss\xE4, {options}. Poista ne. Lis\xE4tietoja README:n p\xE4ivitysosiosta.",
    invalid_rows: "Virheellinen rows. Sen on oltava kokonaisluku, v\xE4hint\xE4\xE4n {min}.",
    invalid_height: "Virheellinen height. Sen on oltava luku pikselein\xE4, v\xE4hint\xE4\xE4n {min}.",
    invalid_list_rows: "Virheellinen list_rows. Sen on oltava kokonaisluku, v\xE4hint\xE4\xE4n 1."
  },
  tabs: {
    notable: "Huomionarvoiset",
    recent: "Viimeaikaiset",
    year_list: "Vuosilista"
  },
  empty: {
    notable: "Ei huomionarvoisia havaintoja 30 p\xE4iv\xE4\xE4n",
    recent_one: "Ei havaintoja vuorokauteen",
    recent_other: "Ei havaintoja {days} p\xE4iv\xE4\xE4n",
    year_list: "T\xE4m\xE4n vuoden listalla ei ole viel\xE4 lajeja"
  },
  row: {
    present: "l\xE4sn\xE4",
    count_one: "{count} yks.",
    count_other: "{count} yks.",
    notable: "huomionarvoinen",
    unreviewed: "tarkastamaton",
    reports_one: "{count} havaintoer\xE4 30 p\xE4iv\xE4ss\xE4",
    reports_other: "{count} havaintoer\xE4\xE4 30 p\xE4iv\xE4ss\xE4",
    ebird: "Laji eBirdiss\xE4",
    no_picture: "Kuvaa ei l\xF6ytynyt"
  },
  year: {
    before_installation: "Ennen asennusta",
    last_year: "Viime vuonna {date}"
  },
  line: {
    first_of_year: "vuoden ensimm\xE4inen",
    latest: "Viimeisin havainto"
  },
  editor: {
    device: "Alue",
    layout: "Asettelu",
    layout_full: "T\xE4ysi",
    layout_line: "Rivi",
    title: "Otsikko",
    title_helper: "Tyhj\xE4ksi j\xE4tettyn\xE4 otsikkona n\xE4ytet\xE4\xE4n {title}. Jos sis\xE4ll\xF6ksi asetetaan v\xE4lily\xF6nti, otsikko piilotetaan. Ilman otsikkoa ja kuvaketta koko otsikkorivi piilotetaan.",
    icon: "Kuvake",
    icon_color: "V\xE4rit\xE4 kuvake tilan mukaan",
    open_latest_month: "Avaa vuosilistan uusin kuukausi",
    list_rows: "Listan suurin korkeus rivein\xE4",
    list_rows_helper: "Riveill\xE4 tarkoitetaan osiot-n\xE4kym\xE4n rivej\xE4. T\xE4t\xE4 pidempi lista vierii."
  }
};

// src/localize/localize.ts
var FILES = { "./languages/en.json": en_default, "./languages/fi.json": fi_default };
var LANGUAGES = Object.fromEntries(
  Object.entries(FILES).map(([path, table]) => [path.replace(/^.*\/|\.json$/g, "").toLowerCase(), table])
);
var LANGUAGE_CODES = Object.keys(LANGUAGES).sort();
function translate(language, key) {
  for (const code of languageCodes(language)) {
    const text = read(LANGUAGES[code], key);
    if (text !== void 0) {
      return text;
    }
  }
  return read(LANGUAGES.en, key) ?? key;
}
function languageCodes(language) {
  const tag = (language ?? "en").trim().toLowerCase().replace(/_/g, "-");
  const base = tag.split("-")[0];
  return tag === base ? [base] : [tag, base];
}
function read(table, key) {
  let value = table;
  for (const part of key.split(".")) {
    if (value === null || typeof value !== "object") {
      return void 0;
    }
    value = value[part];
  }
  return typeof value === "string" ? value : void 0;
}
function browserLanguage() {
  return document.documentElement.lang || navigator.language || "en";
}

// src/editor.ts
var DEFAULTS = { layout: "full", icon: DEFAULT_ICON, icon_color: true, open_latest_month: true };
function schema(config, text) {
  const line = config.layout === "line";
  const held = heightStyle(config, "grid") !== "";
  return [
    layoutField(LAYOUTS, text),
    ...line ? [] : [{ name: "title", selector: { text: {} } }],
    { name: "icon", selector: { icon: {} } },
    ...iconOf(config) ? [{ name: "icon_color", selector: { boolean: {} } }] : [],
    { name: "device", required: true, selector: { device: { filter: { integration: PLATFORM } } } },
    ...line ? [] : [{ name: "open_latest_month", selector: { boolean: {} } }, ...listRowsField(held)]
  ];
}
var BirdsNearbyCardEditor = class extends i4 {
  setConfig(config) {
    this.config = { ...config };
  }
  render() {
    if (!this.hass || !this.config) {
      return A;
    }
    return b2`
            <ha-form
                .hass=${this.hass}
                .data=${this.data(this.config)}
                .schema=${schema(this.config, (key) => this.text(key))}
                .computeLabel=${(entry) => this.text(`editor.${entry.name}`)}
                .computeHelper=${(entry) => this.helper(entry.name)}
                @value-changed=${this.valueChanged}
            ></ha-form>
        `;
  }
  /** The configuration with the defaults filled in after its own keys, so an option set later goes to its end. */
  data(config) {
    const data = { ...config };
    for (const [key, value] of Object.entries({ ...DEFAULTS, list_rows: DEFAULT_LIST_ROWS })) {
      data[key] ?? (data[key] = value);
    }
    return data;
  }
  valueChanged(event) {
    const config = { ...event.detail.value };
    config.icon ?? (config.icon = "");
    for (const key of ["title", "list_rows"]) {
      if (config[key] === "" || config[key] === void 0 || config[key] === null) {
        delete config[key];
      }
    }
    if (config.list_rows === DEFAULT_LIST_ROWS) {
      delete config.list_rows;
    }
    for (const [key, value] of Object.entries(DEFAULTS)) {
      if (config[key] === value) {
        delete config[key];
      }
    }
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
  }
  text(key) {
    return translate(this.language(), key);
  }
  helper(name) {
    return helperOf((key) => this.text(key), name, this.text("common.title"));
  }
  language() {
    return this.hass?.locale?.language ?? this.hass?.language ?? browserLanguage();
  }
};
__decorateClass([
  n4({ attribute: false })
], BirdsNearbyCardEditor.prototype, "hass", 2);
__decorateClass([
  r5()
], BirdsNearbyCardEditor.prototype, "config", 2);
if (!customElements.get("birds-nearby-card-editor")) {
  customElements.define("birds-nearby-card-editor", BirdsNearbyCardEditor);
}

// src/fade.ts
var fadeStyles = i`
    .fades {
        --fade-length: min(24px, 25%);
        scroll-padding-block: calc(var(--fade-top-offset, 0px) + var(--fade-length, 24px)) var(--fade-length, 24px);
    }

    .fade-top {
        mask-image:
            linear-gradient(
                to bottom,
                #000 var(--fade-top-offset, 0px),
                transparent var(--fade-top-offset, 0px),
                #000 calc(var(--fade-top-offset, 0px) + var(--fade-length, 24px))
            ),
            linear-gradient(#000, #000);
    }

    .fade-bottom {
        mask-image: linear-gradient(to top, transparent, #000 var(--fade-length, 24px)), linear-gradient(#000, #000);
    }

    .fade-top.fade-bottom {
        mask-image:
            linear-gradient(
                to bottom,
                #000 var(--fade-top-offset, 0px),
                transparent var(--fade-top-offset, 0px),
                #000 calc(var(--fade-top-offset, 0px) + var(--fade-length, 24px)),
                #000 calc(100% - var(--fade-length, 24px)),
                transparent
            ),
            linear-gradient(#000, #000);
    }

    /*
     * The fade stops short of the part's own scrollbar, which a second layer keeps whole. --look-bar is what the bar
     * takes, from look.ts, and nothing in a card without it.
     */
    .fade-top,
    .fade-bottom {
        mask-size:
            calc(100% - var(--look-bar, 0px)) 100%,
            var(--look-bar, 0px) 100%;
        mask-position:
            0 0,
            100% 0;
        mask-repeat: no-repeat;
    }

    /* Over the card's own scrollbar style, whatever its selector. */
    .scroll-hidden {
        scrollbar-width: none !important;
    }

    .scroll-hidden::-webkit-scrollbar {
        display: none;
    }
`;
function markFade(part) {
  const hidden = part.scrollHeight - part.clientHeight;
  part.classList.toggle("fade-top", hidden > 1 && part.scrollTop > 1);
  part.classList.toggle("fade-bottom", hidden > 1 && hidden - part.scrollTop > 1);
}
var onScroll = (event) => markFade(event.currentTarget);
var ScrollFade = class {
  constructor(host, parts, hidesBar = () => false) {
    this.host = host;
    this.parts = parts;
    this.hidesBar = hidesBar;
    /** Each followed part with the children whose size it watches. */
    this.followed = /* @__PURE__ */ new Map();
    this.resized = typeof ResizeObserver === "undefined" ? void 0 : new ResizeObserver((entries) => {
      for (const { target } of entries) {
        const part = this.followed.has(target) ? target : target.parentElement;
        if (part && this.followed.has(part)) {
          markFade(part);
        }
      }
    });
    host.addController(this);
  }
  hostConnected() {
    if (this.host.hasUpdated) {
      this.follow();
    }
  }
  hostUpdated() {
    if (this.host.isConnected) {
      this.follow();
    }
  }
  hostDisconnected() {
    for (const part of [...this.followed.keys()]) {
      this.forget(part);
    }
  }
  follow() {
    const hidesBar = this.hidesBar();
    const now = new Set(this.parts());
    for (const part of [...this.followed.keys()]) {
      if (!now.has(part)) {
        this.forget(part);
      }
    }
    for (const part of now) {
      if (!this.followed.has(part)) {
        part.addEventListener("scroll", onScroll, { passive: true });
        this.resized?.observe(part);
      }
      part.classList.add("fades");
      part.classList.toggle("scroll-hidden", hidesBar);
      const before = this.followed.get(part) ?? [];
      const children = [...part.children];
      before.filter((child) => !children.includes(child)).forEach((child) => this.resized?.unobserve(child));
      children.filter((child) => !before.includes(child)).forEach((child) => this.resized?.observe(child));
      this.followed.set(part, children);
      markFade(part);
    }
  }
  forget(part) {
    this.followed.get(part)?.forEach((child) => this.resized?.unobserve(child));
    this.followed.delete(part);
    part.removeEventListener("scroll", onScroll);
    this.resized?.unobserve(part);
    part.classList.remove("fades", "fade-top", "fade-bottom", "scroll-hidden");
  }
};

// src/look.ts
var lookHeader = /* @__PURE__ */ (() => i`
    .look-header {
        flex: none;
        display: flex;
        align-items: center;
        gap: 8px;
        height: 32px;
        min-width: 0;
    }

    .look-title {
        flex: 1 1 auto;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 20px;
        line-height: 24px;
        font-weight: 400;
        color: var(--primary-text-color);
    }

    /* Flex boxes without a line height: an inline icon's line box sits it below the disc's centre. */
    .look-disc {
        flex: none;
        display: flex;
        align-items: center;
        justify-content: center;
        line-height: 0;
        width: 32px;
        height: 32px;
        border-radius: 50%;
        background: color-mix(in srgb, var(--look-state, var(--secondary-text-color)) 16%, transparent);
        color: var(--look-state, var(--state-icon-color, var(--secondary-text-color)));
        --mdc-icon-size: 20px;
    }

    .look-disc ha-icon {
        display: flex;
    }

    /* The title's 24 px line ends 4 px above the row's end, so this line starts 2 px under it. */
    .look-sub {
        flex: none;
        min-width: 0;
        margin-top: -2px;
        font-size: 12px;
        line-height: 16px;
        color: var(--secondary-text-color);
    }

    /* Indented to the title: the disc and the gap. */
    .look-header:has(.look-disc) + .look-sub {
        padding-inline-start: 40px;
    }
`)();
var lookScroll = /* @__PURE__ */ (() => i`
    .look-scroll {
        overflow-y: auto;
        scrollbar-gutter: stable;
        scrollbar-color: auto;
        --look-before-bar: max(4px, (var(--look-pad, 16px) - var(--look-bar, 0px)) / 2);
        margin-inline-end: calc(-1 * (var(--look-before-bar) + var(--look-bar, 0px)));
        padding-inline-end: var(--look-before-bar);
    }

    .look-scroll::-webkit-scrollbar {
        width: 4px;
    }

    .look-scroll::-webkit-scrollbar-thumb {
        border-radius: 999px;
        background: color-mix(in srgb, var(--secondary-text-color) 45%, transparent);
    }

    .look-scroll::-webkit-scrollbar-thumb:hover {
        background: var(--secondary-text-color);
    }

    /* While a fold slides, set by the card on an ancestor, the thumb would change size on every frame. */
    .look-sliding .look-scroll::-webkit-scrollbar-thumb {
        background: transparent;
    }

    @supports not selector(::-webkit-scrollbar) {
        .look-scroll {
            scrollbar-width: thin;
            scrollbar-color: color-mix(in srgb, var(--secondary-text-color) 45%, transparent) transparent;
        }
    }
`)();
function markBar(host, scroller) {
  host.style.setProperty("--look-bar", `${scroller ? scroller.offsetWidth - scroller.clientWidth : 0}px`);
}
function revealIn(scroller, first, last) {
  const box = scroller.getBoundingClientRect();
  const down = Math.min(last.getBoundingClientRect().bottom - box.bottom, first.getBoundingClientRect().top - box.top);
  if (down > 0) {
    scroller.scrollBy({ top: down, behavior: "smooth" });
  }
}
var lookSegments = /* @__PURE__ */ (() => i`
    .look-segments {
        flex: none;
        display: flex;
        box-sizing: border-box;
        height: 28px;
        border: 1px solid var(--divider-color);
        border-radius: 14px;
        overflow: hidden;
    }

    .look-segment {
        flex: 1 1 0;
        min-width: 0;
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 4px;
        padding: 0 4px;
        border: 0;
        background: none;
        font: inherit;
        font-size: 12px;
        line-height: 16px;
        white-space: nowrap;
        color: var(--secondary-text-color);
        cursor: pointer;
        --mdc-icon-size: 16px;
    }

    .look-segment ha-icon {
        flex: none;
        display: flex;
    }

    .look-segment-count {
        flex: none;
        font-weight: 600;
        color: var(--primary-text-color);
    }

    .look-segment.on,
    .look-segment.on .look-segment-count {
        color: var(--primary-color);
    }

    .look-segment.on {
        font-weight: 500;
        background: color-mix(in srgb, var(--primary-color) 14%, transparent);
    }

    .look-segment .look-segment-count.look-warns {
        color: var(--warning-color, #ffa600);
    }

    .look-segments.look-names ha-icon {
        display: none;
    }

    /* Out of the way but laid out, so it can still be measured. */
    .look-segments.look-icons .look-segment-name {
        position: absolute;
        visibility: hidden;
    }

    .look-segment:focus-visible {
        outline: 2px solid var(--primary-color);
        outline-offset: -2px;
        border-radius: 14px;
    }

    @media (hover: hover) {
        .look-segment:not(.on):hover {
            color: var(--primary-text-color);
        }
    }
`)();
function segments(choices, chosen, pick) {
  return b2`<div class="look-segments" role="group">
        ${choices.map(
    ({ value, name, icon, count, warns }) => b2`<button
                    type="button"
                    class="look-segment ${value === chosen ? "on" : ""}"
                    aria-pressed=${value === chosen ? "true" : "false"}
                    aria-label=${count === void 0 ? name : `${name} ${count}`}
                    @click=${() => pick(value)}
                >
                    <ha-icon icon=${icon}></ha-icon>
                    <span class="look-segment-name">${name}</span>
                    ${count === void 0 ? A : b2`<b class="look-segment-count ${warns ? "look-warns" : ""}">${count}</b>`}
                </button>`
  )}
    </div>`;
}
var SEGMENT = { gap: 4, icon: 20, padding: 12, bold: 1.04 };
function fitSegments(root) {
  for (const control of root.querySelectorAll(".look-segments")) {
    const all = [...control.querySelectorAll(".look-segment")];
    if (!all.length || !control.clientWidth) continue;
    const name = (segment) => segment.querySelector(".look-segment-name");
    const widest = Math.max(
      ...all.map((segment) => {
        const count = segment.querySelector(".look-segment-count");
        return name(segment).scrollWidth * SEGMENT.bold + (count ? count.offsetWidth + SEGMENT.gap : 0);
      })
    );
    const room = control.clientWidth / all.length - SEGMENT.padding;
    const icons = widest > room;
    control.classList.toggle("look-icons", icons);
    control.classList.toggle("look-names", !icons && widest + SEGMENT.icon > room);
    for (const segment of all) segment.title = icons ? name(segment).textContent : "";
  }
}
var lookLine = /* @__PURE__ */ (() => i`
    .look-line {
        display: flex;
        flex-direction: row;
        align-items: center;
        gap: 10px;
        box-sizing: border-box;
        height: 56px;
        padding: 12px;
    }

    /* A line inside a card of 56 px, rather than the card itself, has what the card's border leaves, or it runs past the
       card's inside and its content sits below the middle. A panel view and some themes set the border's width to a 0
       without a unit, which makes the sum invalid, so the least height fills the card where a line has no disc. */
    .look-line.look-line-inset {
        height: calc(56px - 2 * var(--ha-card-border-width, 1px));
        min-height: min(56px, 100%);
    }

    .look-line-main {
        flex: 0 1 auto;
        min-width: 0;
        font-size: 16px;
        line-height: 24px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }

    /* Its basis is 0, so the main text has the first claim on the room. The words and the icons lie in one cell, the
       hidden one keeping its width, so each can be measured whichever is shown. */
    .look-line-rest {
        flex: 1 1 0;
        min-width: 0;
        display: grid;
        justify-items: end;
        font-size: 13px;
        line-height: 20px;
        color: var(--secondary-text-color);
    }

    .look-rest-long,
    .look-rest-short {
        grid-area: 1 / 1;
        max-width: 100%;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    .look-rest-short {
        display: flex;
        align-items: center;
        gap: 10px;
        visibility: hidden;
    }

    .look-fit-icons .look-rest-long,
    .look-fit-none .look-rest-long {
        visibility: hidden;
    }

    .look-fit-icons .look-rest-short {
        visibility: visible;
    }

    .look-rest-item {
        display: inline-flex;
        align-items: center;
        gap: 3px;
        --mdc-icon-size: 16px;
    }

    .look-rest-item ha-icon {
        display: flex;
    }

    /* A part that is only an icon, in the words before the rest. */
    .look-rest-icon {
        display: inline-flex;
        vertical-align: -3px;
        margin-inline-end: 6px;
        --mdc-icon-size: 16px;
    }

    .look-rest-short .look-rest-icon {
        margin-inline-end: 0;
    }

    /* Hidden but still laid out, out of the flow at the row's end, so measureLine() can read the room it needs. */
    .look-line-iconic .look-line-label {
        position: absolute;
        inset-inline-end: 0;
        visibility: hidden;
        white-space: nowrap;
        pointer-events: none;
    }
`)();
function lineRest(parts, fit) {
  const icon = (part) => {
    const title = part.title ?? part.long ?? "";
    return b2`<ha-icon
            class="look-rest-icon ${part.tone ?? ""}"
            icon=${part.icon ?? ""}
            title=${title}
            aria-label=${title}
        ></ha-icon>`;
  };
  const worded = parts.filter((part) => part.long);
  return b2`<span class="look-line-rest">
        <span class="look-rest-long" aria-hidden=${fit.rest === "words" ? "false" : "true"}
            >${parts.filter((part) => !part.long && part.icon).map(icon)}${worded.map(
    (part, index) => b2`${index ? " \xB7 " : ""}<span class=${part.tone ?? ""} title=${part.title ?? A}>${part.long}</span>`
  )}</span
        >
        <span class="look-rest-short" aria-hidden=${fit.rest === "icons" ? "false" : "true"}>
            ${parts.filter((part) => part.icon && !part.minor).map(
    (part) => part.long || part.short !== void 0 ? b2`<span
                              class="look-rest-item ${part.tone ?? ""}"
                              title=${part.title ?? part.long ?? ""}
                              aria-label=${part.title ?? part.long ?? ""}
                              ><ha-icon icon=${part.icon}></ha-icon>${part.short ?? A}</span
                          >` : icon(part)
  )}
        </span>
    </span>`;
}
var SLACK_PX = 0.01;
var LABEL_ROOM_PX = 24;
function measureLine(root, drawn) {
  const cut2 = (part) => !!part && part.scrollWidth > part.clientWidth + SLACK_PX;
  const empty = (part) => !part || !part.textContent?.trim() && !part.childElementCount;
  const main = root.querySelector(".look-line-main");
  const text = root.querySelector(".look-line-label");
  let label = true;
  if (text && main) {
    if (drawn.label) {
      label = !cut2(main);
    } else {
      const free = root.querySelector(".look-line-rest")?.clientWidth ?? 0;
      label = !cut2(main) && free >= text.offsetWidth + LABEL_ROOM_PX;
    }
  }
  const long = root.querySelector(".look-rest-long");
  const short = root.querySelector(".look-rest-short");
  const rest = empty(long) || !cut2(long) ? "words" : !empty(short) && !cut2(short) ? "icons" : "none";
  return { rest, label };
}
var PROBLEM_ICONS = {
  /** Nothing has been chosen in the card's settings yet. */
  setup: "mdi:cog-outline",
  /** What is chosen doesn't exist, or the card can't draw it. */
  missing: "mdi:help-circle-outline",
  /** It exists, but has no data right now. */
  unavailable: "mdi:cloud-off-outline"
};
var IDS_GAP_PX = 6;
var IDS_EDGE_PX = 8;
var lookMessage = /* @__PURE__ */ (() => i`
    .look-message {
        flex: none;
        display: flex;
        align-items: center;
        gap: 8px;
        min-width: 0;
        font-size: 13px;
        line-height: 18px;
        color: var(--secondary-text-color);
        --mdc-icon-size: 20px;
    }

    .look-message > ha-icon {
        flex: none;
        display: flex;
    }

    .look-message-text {
        min-width: 0;
        overflow-wrap: anywhere;
    }

    .look-header + .look-message:not(.look-middle) {
        margin-top: 8px;
    }

    .look-message.look-middle {
        flex: 1 1 auto;
        box-sizing: border-box;
        justify-content: center;
        text-align: center;
    }

    .look-message.look-middle:not(.look-beside) {
        flex-direction: column;
        gap: 6px;
        --mdc-icon-size: 24px;
    }

    .look-plot > .look-message.look-middle {
        position: absolute;
        inset: 0;
        padding: 0 12px;
    }

    /* Beside its icon the text has one line, and the button after it stays whole. */
    .look-message.look-beside .look-message-text {
        display: flex;
        align-items: center;
        gap: 4px;
    }

    .look-message.look-beside .look-message-words {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    /* A 24 px target that leaves the line 18 px high. */
    .look-ids-button {
        flex: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        box-sizing: border-box;
        width: 24px;
        height: 24px;
        margin: -3px 0;
        padding: 0;
        border: 0;
        border-radius: 50%;
        vertical-align: middle;
        line-height: 0;
        background: none;
        color: inherit;
        cursor: pointer;
        --mdc-icon-size: 16px;
    }

    .look-ids-button ha-icon {
        display: flex;
    }

    .look-ids-button.look-pinned {
        background: color-mix(in srgb, var(--secondary-text-color) 16%, transparent);
    }

    .look-ids-button:focus-visible {
        outline: 2px solid var(--primary-color);
    }

    @media (hover: hover) {
        .look-ids-button:hover {
            background: color-mix(in srgb, var(--secondary-text-color) 16%, transparent);
        }
    }

    /* The tooltip's box, in the top layer, where no card clips it. */
    .look-ids {
        position: fixed;
        inset: auto;
        margin: 0;
        box-sizing: border-box;
        max-width: calc(100vw - 16px);
        padding: 6px 8px;
        border-radius: 8px;
        border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
        background: var(--card-background-color, #fff);
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
        color: var(--primary-text-color);
        font-size: 11px;
        line-height: 15px;
        text-align: start;
        overflow-wrap: anywhere;
        user-select: text;
    }
`)();
var shownIds;
function hideIds() {
  shownIds?.togglePopover(false);
}
function showIds(button) {
  const popup = button.nextElementSibling;
  popup.togglePopover(true);
  const at = button.getBoundingClientRect();
  const { offsetWidth: width, offsetHeight: height } = popup;
  const left = Math.min(at.left + at.width / 2 - width / 2, window.innerWidth - width - IDS_EDGE_PX);
  const above = at.top - IDS_GAP_PX - height;
  popup.style.left = `${Math.max(left, IDS_EDGE_PX)}px`;
  popup.style.top = `${above >= IDS_EDGE_PX ? above : at.bottom + IDS_GAP_PX}px`;
  shownIds = popup;
  window.addEventListener("scroll", hideIds, true);
}
function enterIds(event) {
  const button = event.currentTarget;
  button.popoverTargetElement = button.nextElementSibling;
  if (event.pointerType === "mouse" && !button.classList.contains("look-pinned")) showIds(button);
}
function leaveIds(event) {
  const button = event.currentTarget;
  if (event.pointerType === "mouse" && !button.classList.contains("look-pinned")) {
    button.nextElementSibling.togglePopover(false);
  }
}
function pinIds(event) {
  event.preventDefault();
  event.stopPropagation();
  const button = event.currentTarget;
  if (button.classList.toggle("look-pinned")) showIds(button);
  else button.nextElementSibling.togglePopover(false);
}
function closingIds(event) {
  if (event.newState !== "closed") return;
  const popup = event.currentTarget;
  popup.previousElementSibling?.classList.remove("look-pinned");
  if (shownIds === popup) {
    shownIds = void 0;
    window.removeEventListener("scroll", hideIds, true);
  }
}
function idsInfo(ids) {
  return b2`<button
            class="look-ids-button"
            type="button"
            aria-label=${ids.join(", ")}
            @pointerenter=${enterIds}
            @pointerleave=${leaveIds}
            @click=${pinIds}
        >
            <ha-icon icon="mdi:information-outline"></ha-icon>
        </button>
        <div class="look-ids" popover="auto" @beforetoggle=${closingIds} @click=${(event) => event.stopPropagation()}>
            ${ids.map((id) => b2`<div>${id}</div>`)}
        </div>`;
}
function message(classes, icon, text, ids) {
  return b2`<div class="look-message ${classes}">
        <ha-icon icon=${icon}></ha-icon>
        <div class="look-message-text">
            <span class="look-message-words" title=${classes.includes("look-beside") ? text : A}>${text}</span>
            ${ids.length ? idsInfo(ids) : A}
        </div>
    </div>`;
}
function problem(kind, text, { ids = [], beside = false } = {}) {
  return message(beside ? "look-middle look-beside" : "look-middle", PROBLEM_ICONS[kind], text, ids);
}
function nothingToShow(icon, text, { middle = false, beside = false } = {}) {
  return message(`${middle ? "look-middle" : ""} ${middle && beside ? "look-beside" : ""}`.trim(), icon, text, []);
}

// src/sightings.ts
var made = /* @__PURE__ */ new Map();
function dateFormat(language, options) {
  const key = `${language}|${Object.entries(options).join("|")}`;
  const format = made.get(key) ?? new Intl.DateTimeFormat(language, options);
  made.set(key, format);
  return format;
}
function areaDevices(hass) {
  const devices = Object.values(hass.entities ?? {}).filter((entry) => entry?.platform === PLATFORM && entry.translation_key === "notable" && entry.device_id).map((entry) => entry?.device_id);
  return [...new Set(devices)];
}
var sensorsByRegistry = /* @__PURE__ */ new WeakMap();
function areaSensors(hass, device) {
  const registry = hass.entities;
  if (!registry) {
    return {};
  }
  let byDevice = sensorsByRegistry.get(registry);
  if (!byDevice) {
    byDevice = /* @__PURE__ */ new Map();
    sensorsByRegistry.set(registry, byDevice);
  }
  let found = byDevice.get(device);
  if (!found) {
    found = findSensors(hass, device);
    byDevice.set(device, found);
  }
  return found;
}
function findSensors(hass, device) {
  const found = {};
  for (const entry of Object.values(hass.entities ?? {})) {
    const key = entry?.translation_key;
    if (entry && entry.device_id === device && entry.platform === PLATFORM && key && SENSORS.includes(key)) {
      found[key] = entry.entity_id;
    }
  }
  return found;
}
function listOf(hass, entityId, attribute) {
  const entity = entityId ? hass.states[entityId] : void 0;
  if (!entity || entity.state === "unavailable" || entity.state === "unknown") {
    return void 0;
  }
  const value = entity.attributes[attribute];
  return Array.isArray(value) ? value : [];
}
function countOf(hass, entityId) {
  const value = Number.parseInt(entityId ? hass.states[entityId]?.state ?? "" : "", 10);
  return Number.isFinite(value) ? value : null;
}
function threatened(sighting) {
  return !!sighting.iucn_status && THREATENED.includes(sighting.iucn_status);
}
function yearSpecies(species) {
  return {
    dated: species.filter((item) => item.first_seen).sort((a3, b3) => b3.first_seen.localeCompare(a3.first_seen)),
    before: species.filter((item) => !item.first_seen)
  };
}
function yearMonths(dated) {
  const months = /* @__PURE__ */ new Map();
  for (const item of dated) {
    const key = item.first_seen.slice(0, 7);
    months.set(key, [...months.get(key) ?? [], item]);
  }
  return [...months.entries()].sort(([a3], [b3]) => b3.localeCompare(a3)).map(([key, species]) => ({ key, species }));
}
function monthName(key, language) {
  const [year, month] = key.split("-").map(Number);
  return dateFormat(language, { month: "long", timeZone: "UTC" }).format(new Date(Date.UTC(year, month - 1, 1)));
}
function newestOf(notable, year) {
  const sighting = [...notable ?? []].sort((a3, b3) => b3.observed.localeCompare(a3.observed))[0];
  if (sighting) {
    return { kind: "notable", sighting };
  }
  const species = yearSpecies(year ?? []).dated[0];
  return species ? { kind: "first", species } : void 0;
}
function numberLocale(format) {
  switch (format.number_format) {
    case "comma_decimal":
      return ["en-US", "en"];
    case "decimal_comma":
      return ["de", "es", "it"];
    case "space_comma":
      return ["fr", "sv", "cs"];
    case "quote_decimal":
      return ["de-CH"];
    case "none":
      return "en-US";
    case "system":
      return void 0;
    default:
      return format.language;
  }
}
function formatNumber(value, format, fractions = 0) {
  const key = `${format.language}|${format.number_format}|${fractions}`;
  const known = made.get(key) ?? new Intl.NumberFormat(numberLocale(format), {
    maximumFractionDigits: fractions,
    ...format.number_format === "none" ? { useGrouping: false } : {}
  });
  made.set(key, known);
  return known.format(value);
}
function placeOf(sighting, format) {
  const distance = `${formatNumber(sighting.distance_km, format, 1)} km${sighting.direction ? ` ${sighting.direction}` : ""}`;
  return sighting.location ? `${sighting.location}, ${distance}` : distance;
}
function formatDay(value, language, today) {
  const [year, month, day] = value.slice(0, 10).split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  const sameYear = value.slice(0, 4) === today.slice(0, 4);
  return dateFormat(language, {
    day: "numeric",
    month: "numeric",
    ...sameYear ? {} : { year: "numeric" },
    timeZone: "UTC"
  }).format(date);
}
function formatClock(value, language) {
  const time = value.slice(11, 16);
  if (!time || time === "00:00") {
    return null;
  }
  const [hours, minutes] = time.split(":").map(Number);
  return dateFormat(language, { hour: "numeric", minute: "2-digit", timeZone: "UTC" }).format(
    new Date(Date.UTC(2e3, 0, 1, hours, minutes))
  );
}
function localToday(now = /* @__PURE__ */ new Date()) {
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

// src/styles.ts
var cardStyles = i`
    /* A column, so that held to a height the header and the segments stay put and the list scrolls. */
    ha-card.full {
        /* ha-card's own transition covers every property, so a change in the rows filled would animate. */
        transition: none;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        padding: 16px;
        overflow: hidden;
        font-variant-numeric: tabular-nums;
    }

    ha-card.narrow {
        padding: 12px;
        --look-pad: 12px;
    }

    /* The card slides to its new height with the fold that changes it. */
    ha-card.look-sliding {
        transition: min-height var(--ha-animation-duration-normal, 250ms) ease;
    }

    button {
        margin: 0;
        padding: 0;
        border: 0;
        background: none;
        font: inherit;
        color: inherit;
        text-align: start;
        cursor: pointer;
    }

    .list .look-message {
        padding: 8px 0;
    }

    .look-disc.warns {
        --look-state: var(--warning-color, #ffa600);
    }

    /*
     * The rhythm: with the header kept 46 px for the area's name under the title, and 6 px to the segments' 28 and 6 to
     * the list, the card's parts but its list come to 1 + 16 + 46 + 6 + 28 + 6 + 16 + 1 = 120 px with ha-card's border, a
     * sections view's two rows less their last gap. A sighting is 64 px, a row and its gap, so a list of whole sightings
     * ends the card on a row's edge. Under 400 px the padding is 12 on each side, so those two gaps are 8 px more between
     * them. A theme without a border leaves 2 px over, which the rows filled take up.
     */
    .head {
        flex: none;
        height: 46px;
    }

    /* The title has the first claim on the row, and the area's name beside it only what is left. */
    .head .look-title {
        flex: 0 1 auto;
    }

    .area.beside {
        flex: 1 1 0;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        text-align: end;
        font-size: 12px;
        line-height: 16px;
        color: var(--secondary-text-color);
    }

    .area.under {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        visibility: hidden;
    }

    /* Moved under the title where its whole text doesn't fit beside it, as measured. The one beside it stays laid out,
       hidden, so it is measured whichever is shown. */
    .head.area-under .area.beside {
        visibility: hidden;
    }

    .head.area-under .area.under {
        visibility: visible;
    }

    .head + .look-segments {
        margin-top: 6px;
    }

    ha-card.narrow .head + .look-segments {
        margin-top: 10px;
    }

    /* ---- The list ---- */

    /* It reaches 6 px into the card's padding at its start too, and pads its rows back, so a lit row's rounded start
       isn't clipped. */
    .list {
        flex: 1 1 auto;
        min-height: 0;
        margin-top: 6px;
        margin-inline-start: -6px;
        padding-inline-start: 6px;
    }

    ha-card.narrow .list {
        margin-top: 10px;
    }

    /* Following its content, the list scrolls past list_rows. Held, it has what the card leaves it. */
    ha-card.follows .list {
        max-height: var(--birds-list);
    }

    /* The scrollbar is 1 px out of the padding's middle, so it stays off a row's lit area. */
    ha-card.narrow .list {
        --look-before-bar: 5px;
    }

    /* The bar starts and ends where the pictures do, 8 px inside the first and last sightings. The year list's first
       panel has its edge at the list's top, so there the bar is level with it. */
    .list.sightings::-webkit-scrollbar-track {
        margin-block: 8px;
    }

    .sighting {
        position: relative;
    }

    /* 64 px whatever it holds, its rule drawn inside it, so a list of sightings keeps the rows' rhythm. */
    .row {
        position: relative;
        z-index: 0;
        box-sizing: border-box;
        display: grid;
        grid-template-columns: 48px minmax(0, 1fr) auto 15px;
        align-items: center;
        column-gap: 12px;
        width: 100%;
        height: 64px;
    }

    .sighting + .sighting > .row {
        box-shadow: inset 0 1px var(--divider-color);
    }

    /* The lit area: 4 px past the row's content at both ends and 2 px off the rules above and under it. */
    .row::after {
        content: "";
        position: absolute;
        inset: 2px -4px;
        z-index: -1;
        border-radius: 8px;
    }

    .row:focus-visible {
        outline: none;
    }

    .row:focus-visible::after {
        outline: 2px solid var(--primary-color);
    }

    .thumbnail {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 48px;
        height: 48px;
        border-radius: 6px;
        object-fit: cover;
        background: color-mix(in srgb, var(--secondary-text-color) 10%, transparent);
        color: var(--state-icon-color);
        --mdc-icon-size: 24px;
    }

    .thumbnail ha-icon,
    .mini ha-icon,
    .line-picture ha-icon {
        display: flex;
    }

    .texts {
        display: flex;
        flex-direction: column;
        min-width: 0;
    }

    /* The name keeps its whole width while it fits, and a badge after it gives way first, a thousand times sooner, down to
       its mark. Only beside marks does the name itself give way. */
    .name {
        display: flex;
        align-items: center;
        gap: 6px;
        min-width: 0;
    }

    .name-text {
        flex: 0 1 auto;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 14px;
        line-height: 20px;
        font-weight: 500;
    }

    .name-text::first-letter,
    .panel-name::first-letter,
    .look-line-main.species::first-letter {
        text-transform: uppercase;
    }

    .minor {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 12px;
        line-height: 16px;
        color: var(--secondary-text-color);
    }

    .scientific {
        font-style: italic;
    }

    .side {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        white-space: nowrap;
    }

    .amount {
        font-size: 14px;
        line-height: 20px;
    }

    .when {
        font-size: 12px;
        line-height: 16px;
        color: var(--secondary-text-color);
    }

    /* The times go while any text in the rows would be cut short beside them, as measured. */
    .body.no-time .clock {
        display: none;
    }

    /* A pill that shows, its status's colour on a 15 % tint of itself. */
    .badge {
        flex: 0 1000 auto;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        box-sizing: border-box;
        padding: 0 8px;
        border-radius: 999px;
        font-size: 12px;
        line-height: 18px;
        font-weight: 400;
        font-style: normal;
        color: var(--badge);
        background: color-mix(in srgb, var(--badge) 15%, transparent);
    }

    .badge.notable {
        --badge: var(--warning-color, #ffa600);
    }

    .badge.unreviewed {
        --badge: var(--secondary-text-color);
        background: color-mix(in srgb, var(--badge) 12%, transparent);
    }

    .badge.threatened {
        flex: none;
        --badge: var(--error-color, #db4437);
    }

    .badge-mark {
        display: none;
    }

    /* Where its word doesn't fit beside the name, as measured, an 18 px mark with the word as its tooltip. */
    .badge.mark {
        flex: none;
        display: flex;
        align-items: center;
        justify-content: center;
        width: 18px;
        height: 18px;
        padding: 0;
    }

    .badge.mark .badge-word {
        display: none;
    }

    .badge.mark ha-icon.badge-mark {
        display: flex;
        --mdc-icon-size: 13px;
    }

    /* The question mark centred on its capitals, its baseline on a whole pixel, 13 px down the mark's 18. */
    .badge.mark .badge-mark.letter {
        display: block;
        box-sizing: border-box;
        width: 18px;
        height: 18px;
        padding-top: calc(13px - 1cap);
        text-box: trim-both cap alphabetic;
        text-align: center;
        font-weight: 600;
    }

    /* The chevron's arrow is narrower than its icon, so it stands in a 15 px box that clips. */
    .chev-end {
        flex: none;
        width: 15px;
        height: 20px;
        overflow: hidden;
    }

    .chev-end > .chev {
        display: flex;
        width: 20px;
    }

    .chev {
        --mdc-icon-size: 20px;
        color: var(--secondary-text-color);
        transition: transform var(--ha-animation-duration-normal, 250ms) ease;
    }

    [aria-expanded="true"] > .chev-end > .chev {
        transform: rotate(90deg);
    }

    .fold {
        display: grid;
        grid-template-rows: 0fr;
        min-width: 0;
        transition: grid-template-rows var(--ha-animation-duration-normal, 250ms) ease;
    }

    .fold.open {
        grid-template-rows: 1fr;
    }

    .fold-in {
        min-height: 0;
        overflow: hidden;
    }

    .detail {
        padding: 2px 0 12px;
    }

    .picture {
        display: block;
        width: 100%;
        max-height: 240px;
        object-fit: cover;
        border-radius: 8px;
    }

    .credit {
        margin-top: 4px;
        font-size: 11px;
        line-height: 15px;
        color: var(--secondary-text-color);
        overflow-wrap: anywhere;
    }

    .links {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        gap: 4px 12px;
        margin-top: 6px;
        font-size: 12px;
        line-height: 16px;
        color: var(--secondary-text-color);
    }

    .links a {
        color: var(--primary-color);
        text-decoration: none;
        border-radius: 2px;
    }

    .links a:focus-visible {
        outline: 2px solid var(--primary-color);
        outline-offset: 1px;
    }

    /* ---- The year list's panels ---- */

    /*
     * A panel is its 52 px name row, its species at 64 px each and 2 px under them, and panels are 10 px apart, so each
     * panel adds whole rows, folded or open. The name is 17 px below the panel's top, and 17 px above the first lit row,
     * which starts 2 px inside its row. A lit row is 4 px from the panel's edges.
     */
    /* Its 8 px at the sides are inside the head and the fold, as a fold clips, and a lit row reaches 4 px into them. */
    .panel {
        padding-bottom: 2px;
        border-radius: 10px;
        background: color-mix(in srgb, var(--secondary-text-color) 6%, transparent);
    }

    .panel + .panel {
        margin-top: 10px;
    }

    .panel-head {
        display: flex;
        align-items: center;
        gap: 6px;
        width: 100%;
        height: 52px;
        box-sizing: border-box;
        padding: 2px 8px 0;
        border-radius: 8px;
    }

    .panel-head:focus-visible {
        outline: 2px solid var(--primary-color);
        outline-offset: -2px;
    }

    .panel-name {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 14px;
        line-height: 20px;
        font-weight: 600;
    }

    .pill {
        flex: none;
        font-size: 12px;
        line-height: 18px;
        padding: 0 8px;
        border-radius: 999px;
        color: var(--secondary-text-color);
        background: color-mix(in srgb, var(--secondary-text-color) 12%, transparent);
    }

    /* A folded month shows the first few of its species beside its name. */
    .folded {
        display: flex;
        min-width: 0;
        overflow: hidden;
        margin-inline-start: 2px;
    }

    .mini {
        flex: none;
        display: flex;
        align-items: center;
        justify-content: center;
        width: 20px;
        height: 20px;
        border-radius: 5px;
        object-fit: cover;
        background: color-mix(in srgb, var(--secondary-text-color) 16%, var(--card-background-color, #fff));
        color: var(--state-icon-color);
        box-shadow: 0 0 0 2px var(--card-background-color, var(--ha-card-background, #fff));
        --mdc-icon-size: 14px;
    }

    .mini + .mini {
        margin-inline-start: -4px;
    }

    .panel > .fold > .fold-in {
        padding-inline: 8px;
    }

    .panel-head > .chev-end {
        margin-inline-start: auto;
    }

    /* ---- The line ---- */

    /* Not clipped, as its popup opens under it or over it. Its texts cut themselves short. */
    ha-card.line {
        position: relative;
        box-sizing: border-box;
        height: 56px;
        overflow: visible;
    }

    /* The bird's name and, under it, where it was seen, which takes the first claim on the room as the name alone would. */
    .line-texts {
        flex: 0 1 auto;
        min-width: 0;
        display: flex;
        flex-direction: column;
    }

    .line-texts .look-line-main {
        display: block;
    }

    /* Two lines in a line of 56 px: 10 px around them rather than 12, the name on 20 px and its place on 16. */
    .look-line.placed {
        padding-block: 10px;
    }

    .look-line.placed .look-line-main {
        line-height: 20px;
    }

    .line-place {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 12px;
        line-height: 16px;
        color: var(--secondary-text-color);
    }

    /* The date and the picture, which open the popup. They take the room the texts leave, as the rest alone did. */
    .line-tip-target {
        flex: 1 1 0;
        min-width: 0;
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 10px;
        margin: 0;
        padding: 0;
        border: 0;
        border-radius: 6px;
        background: none;
        color: inherit;
        font: inherit;
        cursor: pointer;
    }

    .line-tip-target:focus-visible {
        outline: 2px solid var(--primary-color);
        outline-offset: 1px;
    }

    /* The tooltip's box, as the other cards' popups: the picture at its width, the name, what the bird is, and its sighting. */
    .tip {
        position: absolute;
        z-index: 3;
        right: 6px;
        top: calc(100% + 6px);
        width: min(300px, calc(100% - 12px));
        box-sizing: border-box;
        padding: 8px;
        border-radius: 8px;
        font-size: 11px;
        line-height: 15px;
        color: var(--primary-text-color);
        background: var(--card-background-color, #fff);
        border: 1px solid var(--divider-color);
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
        pointer-events: none;
    }

    .tip.above {
        top: auto;
        bottom: calc(100% + 6px);
    }

    .tip[hidden] {
        display: none;
    }

    .tip.pinned {
        pointer-events: auto;
    }

    /* It scrolls when the window has too little room for it, the bar in the middle of the box's padding. */
    .tip-in {
        --look-pad: 8px;
    }

    .tip-picture {
        display: block;
        width: 100%;
        max-height: 180px;
        object-fit: cover;
        border-radius: 6px;
    }

    .tip-in .credit {
        margin-bottom: 8px;
    }

    .tip-title {
        display: flex;
        align-items: center;
        gap: 4px;
        font-size: 12px;
        line-height: 16px;
        font-weight: 600;
        --mdc-icon-size: 13px;
    }

    .tip-title ha-icon {
        display: flex;
        flex: none;
        color: var(--secondary-text-color);
    }

    .tip-title span::first-letter,
    .tip-text::first-letter {
        text-transform: uppercase;
    }

    .tip-text {
        color: var(--secondary-text-color);
    }

    .tip-panel {
        margin-top: 6px;
        padding: 4px 8px;
        border-radius: 6px;
        background: color-mix(in srgb, var(--secondary-text-color) 6%, transparent);
    }

    .tip-panel-name {
        font-weight: 600;
    }

    .tip-link {
        display: inline-block;
        margin-top: 6px;
        color: var(--primary-color);
        text-decoration: none;
    }

    .look-line-main.quiet {
        color: var(--secondary-text-color);
    }

    .line-picture {
        flex: none;
        display: flex;
        align-items: center;
        justify-content: center;
        width: 32px;
        height: 32px;
        border-radius: 6px;
        object-fit: cover;
        background: color-mix(in srgb, var(--secondary-text-color) 10%, transparent);
        color: var(--state-icon-color);
        --mdc-icon-size: 20px;
    }

    @media (hover: hover) {
        .line-tip-target:hover .look-line-rest {
            color: var(--primary-text-color);
        }

        .tip-link:hover {
            text-decoration: underline;
        }

        .row:hover::after {
            background: color-mix(in srgb, var(--secondary-text-color) 12%, transparent);
        }

        .row:hover .chev,
        .panel-head:hover .chev {
            color: var(--primary-text-color);
        }

        .links a:hover {
            text-decoration: underline;
        }
    }

    @media (prefers-reduced-motion: reduce) {
        .fold,
        .chev,
        ha-card.look-sliding {
            transition: none;
        }
    }
`;

// src/birds-nearby-card.ts
var NARROW_PX = 400;
var TIP_GAP_PX = 6;
var TIP_EDGE_PX = 8;
var TIP_LEAST_PX = 120;
var SLACK_PX2 = 0.01;
var FOLDED_PICTURES = 5;
var BEFORE = "before";
var px = (value) => Number.parseFloat(value ?? "") || 0;
var cut = (element) => element.scrollWidth > element.clientWidth + SLACK_PX2;
function slideLeft(part) {
  return [...part.querySelectorAll(".fold")].reduce((sum, fold) => {
    const full = fold.classList.contains("open") ? fold.firstElementChild?.scrollHeight ?? 0 : 0;
    return sum + full - fold.getBoundingClientRect().height;
  }, 0);
}
var BirdsNearbyCard = class extends i4 {
  constructor() {
    super();
    this.folds = /* @__PURE__ */ new Map();
    this.narrow = false;
    this.lineFit = { rest: "words", label: true };
    this.tipAbove = false;
    this.sliding = false;
    /** The sightings opened since the list was chosen, whose details stay drawn so they can slide shut. */
    this.drawn = /* @__PURE__ */ new Set();
    /** The year list's panels that have been open, whose species stay drawn so they can slide shut. A shut one has none. */
    this.panelsDrawn = /* @__PURE__ */ new Set();
    this.resizes = typeof ResizeObserver === "undefined" ? void 0 : new ResizeObserver(() => this.measureSoon());
    /**
     * A fold that has slid lets the scrollbar's thumb back, unless another is still sliding. A sighting that opened under
     * the list's edge is scrolled into view, as little as shows it.
     */
    this.slid = (event) => {
      const target = event.target;
      if (event.propertyName !== "grid-template-rows" || !target.classList?.contains("fold")) {
        return;
      }
      const list = this.renderRoot.querySelector(".list");
      const row = target.previousElementSibling;
      if (list && row && target.classList.contains("open") && row.classList.contains("row")) {
        revealIn(list, row, target);
      }
      const moving = [...this.renderRoot.querySelectorAll(".fold")].some(
        (fold) => fold !== target && (fold.getAnimations?.().length ?? 0) > 0
      );
      if (!moving) {
        window.clearTimeout(this.slideTimer);
        this.sliding = false;
      }
    };
    /** A click or a tap on the date and the picture pins the popup, so its link takes clicks, or closes it again. */
    this.tipClick = (event) => {
      event.stopPropagation();
      if (this.tip === "pinned") {
        this.closeTip();
        return;
      }
      this.tip = "pinned";
      document.addEventListener("click", this.outsideClick, true);
    };
    /** A click anywhere else on the page closes a pinned popup. */
    this.outsideClick = (event) => {
      if (!event.composedPath().includes(this)) {
        this.closeTip();
      }
    };
    new ScrollFade(
      this,
      () => this.renderRoot.querySelectorAll("ha-card > .list"),
      () => this.config?.hide_scrollbar === true
    );
  }
  connectedCallback() {
    super.connectedCallback();
    if (this.hasUpdated) {
      this.requestUpdate();
    }
    void document.fonts?.ready.then(() => this.measureSoon());
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    window.clearTimeout(this.slideTimer);
    this.sliding = false;
    this.resizes?.disconnect();
    this.observed = void 0;
    cancelAnimationFrame(this.frame ?? 0);
    this.closeTip();
  }
  static getConfigElement() {
    return document.createElement("birds-nearby-card-editor");
  }
  /** Offers the first area there is when the card is added from the picker. */
  static getStubConfig(hass) {
    return { device: hass ? areaDevices(hass)[0] ?? "" : "" };
  }
  setConfig(config) {
    const language = browserLanguage();
    if (!config || config.device != null && typeof config.device !== "string") {
      throw new Error(translate(language, "common.invalid_configuration"));
    }
    const removed = removedOptions(config);
    if (removed.length > 0) {
      throw new Error(translate(language, "common.removed_options").replace("{options}", removed.join(", ")));
    }
    const badTypes = config.layout != null && !LAYOUTS.includes(config.layout) || config.title != null && typeof config.title !== "string" || config.icon != null && typeof config.icon !== "string" || config.icon_color != null && typeof config.icon_color !== "boolean" || config.hide_scrollbar != null && typeof config.hide_scrollbar !== "boolean" || config.open_latest_month != null && typeof config.open_latest_month !== "boolean";
    if (badTypes) {
      throw new Error(translate(language, "common.invalid_option"));
    }
    if (!validRows(config, LIST_MIN_ROWS)) {
      throw new Error(translate(language, "common.invalid_rows").replace("{min}", String(LIST_MIN_ROWS)));
    }
    if (!validHeight(config, LIST_MIN_ROWS)) {
      throw new Error(translate(language, "common.invalid_height").replace("{min}", String(rowsHeight(LIST_MIN_ROWS))));
    }
    if (!validListRows(config)) {
      throw new Error(translate(language, "common.invalid_list_rows"));
    }
    if (this.config && this.config.device !== (config.device ?? "")) {
      this.open = void 0;
      this.drawn = /* @__PURE__ */ new Set();
      this.folds = /* @__PURE__ */ new Map();
      this.panelsDrawn = /* @__PURE__ */ new Set();
    }
    if (this.config && this.config.open_latest_month !== config.open_latest_month) {
      this.folds = /* @__PURE__ */ new Map();
      this.panelsDrawn = /* @__PURE__ */ new Set();
    }
    this.config = { ...config, device: config.device ?? "" };
  }
  isLine() {
    return this.config?.layout === "line";
  }
  /** The configuration with the card's own default for the list's greatest height. */
  sized() {
    return this.config ? { ...this.config, list_rows: this.config.list_rows ?? DEFAULT_LIST_ROWS } : {};
  }
  getCardSize() {
    return this.isLine() ? 1 : cardSize(this.sized());
  }
  /**
   * A whole section, and never wider. The full card is never narrower than three quarters of one, as on a phone's half a
   * section a species' name would have room for a syllable or two beside its picture. The line is one row.
   */
  getGridOptions() {
    if (this.isLine()) {
      return { columns: 12, min_columns: 6, max_columns: 12, rows: 1, min_rows: 1, max_rows: 1 };
    }
    const rows = gridRows(this.config ?? {});
    return { columns: 12, min_columns: 9, max_columns: 12, min_rows: LIST_MIN_ROWS, ...rows === void 0 ? {} : { rows } };
  }
  shouldUpdate(changed) {
    const previous = changed.get("hass");
    if (!this.observed || !this.config || !this.hass || changed.size > 1 || !changed.has("hass") || !previous || this.drawnOn !== localToday()) {
      return true;
    }
    if (previous.entities !== this.hass.entities || previous.devices !== this.hass.devices || previous.locale !== this.hass.locale || previous.language !== this.hass.language) {
      return true;
    }
    const sensors = Object.values(areaSensors(this.hass, this.config.device));
    return sensors.some((id) => previous.states[id] !== this.hass?.states[id]);
  }
  render() {
    if (!this.hass || !this.config) {
      return A;
    }
    this.drawnOn = localToday();
    const sensors = areaSensors(this.hass, this.config.device);
    const found = Boolean(this.hass.devices?.[this.config.device]) && Object.keys(sensors).length > 0;
    if (this.isLine()) {
      return found ? this.line(this.hass, sensors) : this.lineProblem(this.reason(true));
    }
    const held = heightStyle(this.config, this.layout) !== "";
    const classes = ["full", held ? "held" : "follows", this.narrow && "narrow", this.sliding && "look-sliding"].filter(Boolean).join(" ");
    const style = heightStyle(this.config, this.layout) || `--birds-list: ${listHeight(this.sized())}px`;
    if (!found) {
      return b2`<ha-card class=${classes} style=${style} lang=${this.textLanguage()}>
                ${this.ownHeader()} ${this.reason(false)}
            </ha-card>`;
    }
    const tab = this.chosen(this.hass, sensors);
    return b2`<ha-card class=${classes} style=${style} lang=${this.textLanguage()} @transitionend=${this.slid}>
            ${this.header(this.hass, sensors)} ${this.choices(this.hass, sensors, tab)}
            <div class="list look-scroll ${tab === "year_list" ? "" : "sightings"}">
                <div class="body">${this.list(this.hass, tab, sensors)}</div>
            </div>
        </ha-card>`;
  }
  updated() {
    const card = this.renderRoot.querySelector("ha-card") ?? void 0;
    if (card !== this.observed) {
      if (this.observed) this.resizes?.unobserve(this.observed);
      if (card) this.resizes?.observe(card);
      this.observed = card;
    }
    this.fit();
    this.measureSoon();
  }
  /** The list shown: the one chosen by hand, else the notable sightings while there are any, else the recent ones. */
  chosen(hass, sensors) {
    return this.tab ?? ((countOf(hass, sensors.notable) ?? 0) > 0 ? "notable" : "recent");
  }
  // ---- Problems ----
  /** Why there is no area to show. */
  reason(beside) {
    return this.config?.device ? problem("missing", this.text("common.no_area"), { beside }) : problem("setup", this.text("common.choose_area"), { beside });
  }
  lineProblem(message2) {
    return b2`<ha-card class="line look-line" lang=${this.textLanguage()}>${message2}</ha-card>`;
  }
  /** The header over a problem, with only the icon and the title that the configuration itself has. */
  ownHeader() {
    const title = this.config?.title?.trim();
    const icon = this.config?.icon?.trim();
    return title || icon ? b2`<div class="look-header">
                  ${icon ? b2`<span class="look-disc"><ha-icon icon=${icon}></ha-icon></span>` : A}
                  ${title ? b2`<div class="look-title" title=${title}>${title}</div>` : A}
              </div>` : A;
  }
  // ---- The header and the segments ----
  /** The icon in its disc, in the warning colour while there are notable sightings. */
  disc(hass, sensors) {
    const icon = iconOf(this.config);
    const warns = this.config.icon_color !== false && (countOf(hass, sensors.notable) ?? 0) > 0;
    return icon ? b2`<span class="look-disc ${warns ? "warns" : ""}"><ha-icon icon=${icon}></ha-icon></span>` : A;
  }
  /** The card's title, or none for a title of only spaces. */
  titleText() {
    return (this.config?.title ?? this.text("common.title")).trim();
  }
  /**
   * The header with the area's name at its right, or on a line of its own under the title when it doesn't fit beside
   * it. Both are always laid out, the one not shown hidden, so the header's height never changes and the name beside the
   * title can be measured either way. With no title and no icon there is no header.
   */
  header(hass, sensors) {
    const title = this.titleText();
    const disc = this.disc(hass, sensors);
    if (!title && disc === A) {
      return A;
    }
    const area = this.areaName();
    return b2`<div class="head">
            <div class="look-header">
                ${disc}
                <div class="look-title" title=${title}>${title}</div>
                <span class="area beside" title=${area}>${area}</span>
            </div>
            <div class="look-sub area under" title=${area}>${area}</div>
        </div>`;
  }
  /** The segmented control that chooses the list, each list with its count. */
  choices(hass, sensors, chosen) {
    return segments(
      SENSORS.map((key) => {
        const count = countOf(hass, sensors[key]);
        return {
          value: key,
          name: this.text(`tabs.${key}`),
          icon: SENSOR_ICONS[key],
          count: count === null ? "\u2013" : formatNumber(count, this.numberFormat()),
          warns: key === "notable" && (count ?? 0) > 0
        };
      }),
      chosen,
      (key) => this.choose(key)
    );
  }
  choose(key) {
    this.tab = key;
    this.open = void 0;
    this.drawn = /* @__PURE__ */ new Set();
    this.renderRoot.querySelector(".list")?.scrollTo({ top: 0 });
  }
  // ---- The lists ----
  list(hass, tab, sensors) {
    if (!sensors[tab]) {
      return nothingToShow("mdi:help-circle-outline", this.text("common.not_found"));
    }
    if (tab === "year_list") {
      const species = listOf(hass, sensors.year_list, "species");
      if (!species) {
        return nothingToShow("mdi:cloud-off-outline", this.text("common.unavailable"));
      }
      return species.length ? this.yearList(species) : nothingToShow("mdi:bird", this.text("empty.year_list"));
    }
    const notable = listOf(hass, sensors.notable, "sightings");
    const sightings = tab === "notable" ? notable : listOf(hass, sensors.recent, "species");
    if (!sightings) {
      return nothingToShow("mdi:cloud-off-outline", this.text("common.unavailable"));
    }
    if (!sightings.length) {
      if (tab === "notable") {
        return nothingToShow("mdi:star-outline", this.text("empty.notable"));
      }
      const days = Number(hass.states[sensors.recent ?? ""]?.attributes.days ?? 7);
      return nothingToShow(
        "mdi:bird",
        this.text(days === 1 ? "empty.recent_one" : "empty.recent_other").replace("{days}", String(days))
      );
    }
    const notableSpecies = new Set((notable ?? []).map((sighting) => sighting.species_code));
    return b2`${sightings.map((sighting) => this.sighting(tab, sighting, tab === "recent" && notableSpecies.has(sighting.species_code)))}`;
  }
  toggle(key) {
    const opening = this.open !== key;
    this.open = opening ? key : void 0;
    if (opening) {
      this.drawn.add(key);
    }
    this.startSliding();
  }
  /** A sighting's row and its fold, which the row opens and shuts. */
  sighting(tab, sighting, notable) {
    const key = `${tab}:${sighting.species_code}`;
    const place = placeOf(sighting, this.numberFormat());
    const amount = this.amount(sighting.count);
    const day = formatDay(sighting.observed, this.language(), localToday());
    const clock = formatClock(sighting.observed, this.language());
    const when = [day, clock].filter(Boolean).join(" ");
    return this.foldingRow(
      key,
      sighting,
      b2`<span class="name"
                    ><span class="name-text" title=${sighting.name}>${sighting.name}</span>${this.badges(sighting, notable)}</span
                >
                <span class="minor scientific" title=${sighting.scientific_name}>${sighting.scientific_name}</span>
                <span class="minor place" title=${place}>${place}</span>`,
      b2`<span class="side">
                <span class="amount" title=${amount}>${amount}</span>
                <span class="when" title=${when}>${day}${clock ? b2`<span class="clock"> ${clock}</span>` : A}</span>
            </span>`,
      sighting.reports
    );
  }
  /** A row that opens to its species' picture, with the texts and the side given, and its fold under it. */
  foldingRow(key, species, texts, side, reports) {
    const open = this.open === key;
    return b2`<div class="sighting">
            <button class="row" data-key=${key} aria-expanded=${open ? "true" : "false"} @click=${() => this.toggle(key)}>
                ${this.thumbnail(species.picture)}
                <span class="texts">${texts}</span>
                ${side}
                <span class="chev-end"><ha-icon class="chev" icon="mdi:chevron-right"></ha-icon></span>
            </button>
            <div class="fold ${open ? "open" : ""}" ?inert=${!open}>
                <div class="fold-in">${open || this.drawn.has(key) ? this.detail(species, reports) : A}</div>
            </div>
        </div>`;
  }
  thumbnail(picture, kind = "thumbnail") {
    return picture ? b2`<img class=${kind} src=${picture} alt="" loading="lazy" />` : b2`<span class="${kind} none"><ha-icon icon="mdi:bird"></ha-icon></span>`;
  }
  /**
   * Each after the name, a pill of its status's colour, or where its word doesn't fit a mark with its word as the
   * tooltip. A threatened species' category is short enough to stay as it is.
   */
  badges(sighting, notable) {
    const notableWord = this.text("row.notable");
    const unreviewedWord = this.text("row.unreviewed");
    return b2`${notable ? b2` <span class="badge notable" title=${notableWord}
                      ><span class="badge-word">${notableWord}</span><ha-icon class="badge-mark" icon="mdi:star"></ha-icon
                  ></span>` : A}${sighting.reviewed === false ? b2` <span class="badge unreviewed" title=${unreviewedWord}
                      ><span class="badge-word">${unreviewedWord}</span><span class="badge-mark letter">?</span></span
                  >` : A}${threatened(sighting) ? b2` <span class="badge threatened">${sighting.iucn_status}</span>` : A}`;
  }
  amount(count) {
    if (count === null) {
      return this.text("row.present");
    }
    return this.text(count === 1 ? "row.count_one" : "row.count_other").replace("{count}", formatNumber(count, this.numberFormat()));
  }
  /** A species' picture at full width with its credit, and its page on eBird. */
  detail(species, reports) {
    return b2`<div class="detail">
            ${species.picture ? b2`<img class="picture" src=${species.picture} alt=${species.name} />
                          ${species.picture_credit ? b2`<div class="credit">${species.picture_credit}</div>` : A}` : b2`<div class="credit">${this.text("row.no_picture")}</div>`}
            <div class="links">
                ${reports ? b2`<span
                              >${this.text(reports === 1 ? "row.reports_one" : "row.reports_other").replace(
      "{count}",
      formatNumber(reports, this.numberFormat())
    )}</span
                          >` : b2`<span></span>`}
                <a href=${species.url} target="_blank" rel="noopener noreferrer">${this.text("row.ebird")}</a>
            </div>
        </div>`;
  }
  /** The year list as panels: a month for each month a species was first seen, the newest first, then those from before. */
  yearList(species) {
    const { dated, before } = yearSpecies(species);
    const months = yearMonths(dated);
    const language = this.language();
    return b2`${months.map(
      (month, index) => this.panel(month.key, monthName(month.key, language), month.species, index === 0 && this.config?.open_latest_month !== false)
    )}${before.length ? this.panel(BEFORE, this.text("year.before_installation"), before, false) : A}`;
  }
  panelOpen(key, opens) {
    return this.folds.get(key) ?? opens;
  }
  /** A panel with its name and count, and a fold of its species, which its name opens and shuts. */
  panel(key, name, species, opens) {
    const open = this.panelOpen(key, opens);
    if (open) {
      this.panelsDrawn.add(key);
    }
    return b2`<div class="panel">
            <button
                class="panel-head"
                aria-expanded=${open ? "true" : "false"}
                @click=${() => {
      this.folds = new Map(this.folds).set(key, !open);
      this.startSliding();
    }}
            >
                <span class="panel-name">${name}</span>
                <span class="pill">${formatNumber(species.length, this.numberFormat())}</span>
                ${open ? A : b2`<span class="folded"
                              >${species.slice(0, FOLDED_PICTURES).map((item) => this.thumbnail(item.picture, "mini"))}</span
                          >`}
                <span class="chev-end"><ha-icon class="chev" icon="mdi:chevron-right"></ha-icon></span>
            </button>
            <div class="fold ${open ? "open" : ""}" ?inert=${!open}>
                <div class="fold-in">${this.panelsDrawn.has(key) ? species.map((item) => this.yearRow(item)) : A}</div>
            </div>
        </div>`;
  }
  yearRow(item) {
    const language = this.language();
    const today = localToday();
    const lastYear = item.last_year ? this.text("year.last_year").replace("{date}", formatDay(item.last_year, language, today)) : "";
    const first = item.first_seen ? formatDay(item.first_seen, language, today) : "";
    return this.foldingRow(
      `year_list:${item.species_code}`,
      { ...item, url: `https://ebird.org/species/${item.species_code}` },
      b2`<span class="name"><span class="name-text" title=${item.name}>${item.name}</span></span>
                ${item.scientific_name ? b2`<span class="minor scientific" title=${item.scientific_name}>${item.scientific_name}</span>` : A}
                ${lastYear ? b2`<span class="minor place" title=${lastYear}>${lastYear}</span>` : A}`,
      // An empty side too, so the chevron stays in its column.
      b2`<span class="side">${first ? b2`<span class="amount" title=${first}>${first}</span>` : A}</span>`
    );
  }
  // ---- Folding ----
  startSliding() {
    this.sliding = true;
    window.clearTimeout(this.slideTimer);
    this.slideTimer = window.setTimeout(() => this.sliding = false, 1e3);
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      void this.updateComplete.then(() => {
        window.clearTimeout(this.slideTimer);
        this.sliding = false;
      });
    }
  }
  // ---- The line ----
  /**
   * One row: the newest notable sighting by name, else the species most lately first seen this year, with where it was
   * seen under it, and what it is, its date and its picture at the right. The disc is in the warning colour while there
   * are notable sightings. The date and the picture open a popup with all there is to know of the bird.
   */
  line(hass, sensors) {
    const card = (main, rest2 = A, tone = "", place = "") => b2`<ha-card class="line" lang=${this.textLanguage()}>
                <div class="look-line look-line-inset look-fit-${this.lineFit.rest} ${place ? "placed" : ""}">
                    ${this.disc(hass, sensors)}<span class="line-texts"
                        ><span class="look-line-main ${tone}" title=${main}>${main}</span>${place ? b2`<span class="line-place" title=${place}>${place}</span>` : A}</span
                    >${rest2}
                </div>
            </ha-card>`;
    if (!sensors.notable && !sensors.year_list) {
      return this.lineProblem(problem("missing", this.text("common.not_found"), { beside: true }));
    }
    const notable = listOf(hass, sensors.notable, "sightings");
    const year = listOf(hass, sensors.year_list, "species");
    if (!notable && !year) {
      return this.lineProblem(problem("unavailable", this.text("common.unavailable"), { beside: true }));
    }
    const newest = newestOf(notable, year);
    if (!newest) {
      return card(this.text("empty.year_list"), A, "quiet");
    }
    const today = localToday();
    const language = this.language();
    const sighting = newest.kind === "notable" ? newest.sighting : listOf(hass, sensors.recent, "species")?.find((item) => item.species_code === newest.species.species_code);
    const [species, what, date] = newest.kind === "notable" ? [newest.sighting, this.text("row.notable"), formatDay(newest.sighting.observed, language, today)] : [newest.species, this.text("line.first_of_year"), formatDay(newest.species.first_seen, language, today)];
    const parts = b2`${lineRest(
      [{ long: what, short: date, icon: newest.kind === "notable" ? "mdi:star" : "mdi:calendar-star" }, { long: date }],
      this.lineFit
    )}
        ${this.thumbnail(species.picture, "line-picture")}`;
    const rest = b2`<button
                class="line-tip-target ${this.tip === "pinned" ? "open" : ""}"
                aria-expanded=${this.tip === "pinned" ? "true" : "false"}
                aria-label=${`${species.name}, ${what} ${date}`}
                @pointerenter=${() => !this.tip && (this.tip = "shown")}
                @pointerleave=${() => this.tip === "shown" && (this.tip = void 0)}
                @focus=${(event) => event.target.matches(":focus-visible") && !this.tip && (this.tip = "shown")}
                @blur=${() => this.tip === "shown" && (this.tip = void 0)}
                @click=${this.tipClick}
            >
                ${parts}
            </button>
            ${this.tipBox(newest, sighting)}`;
    return card(species.name, rest, "species", sighting ? placeOf(sighting, this.numberFormat()) : "");
  }
  /**
   * The line's popup: the bird's picture and its credit, its name, what it is, and its sighting as a panel: the notable
   * one, or for a first of the year the newest one the recent list has, named as such. Its page on eBird last.
   */
  tipBox(newest, sighting) {
    const language = this.language();
    const today = localToday();
    const species = newest.kind === "notable" ? newest.sighting : newest.species;
    const facts = newest.kind === "notable" ? [
      [this.text("row.notable"), newest.sighting.reviewed === false ? this.text("row.unreviewed") : ""].filter(Boolean).join(", ")
    ] : [
      `${this.text("line.first_of_year")} ${formatDay(newest.species.first_seen, language, today)}`,
      newest.species.last_year ? this.text("year.last_year").replace("{date}", formatDay(newest.species.last_year, language, today)) : ""
    ];
    if (sighting?.iucn_status) {
      facts.push(`IUCN ${sighting.iucn_status}`);
    }
    const clock = sighting ? formatClock(sighting.observed, language) : null;
    const reports = sighting?.reports;
    return b2`<div class="tip ${this.tip ?? ""} ${this.tipAbove ? "above" : ""}" ?hidden=${!this.tip} role="tooltip">
            <div class="tip-in look-scroll">
                ${species.picture ? b2`<img class="tip-picture" src=${species.picture} alt="" loading="lazy" />
                              ${species.picture_credit ? b2`<div class="credit">${species.picture_credit}</div>` : A}` : A}
                <div class="tip-title">
                    <ha-icon icon=${newest.kind === "notable" ? "mdi:star" : "mdi:calendar-star"}></ha-icon><span>${species.name}</span>
                </div>
                ${species.scientific_name ? b2`<div class="tip-text scientific">${species.scientific_name}</div>` : A}
                ${facts.filter(Boolean).map((fact) => b2`<div class="tip-text">${fact}</div>`)}
                ${sighting ? b2`<div class="tip-panel">
                              ${newest.kind === "first" ? b2`<div class="tip-panel-name">${this.text("line.latest")}</div>` : A}
                              <div>
                                  ${[formatDay(sighting.observed, language, today), clock].filter(Boolean).join(" ")},
                                  ${this.amount(sighting.count)}
                              </div>
                              <div>${placeOf(sighting, this.numberFormat())}</div>
                              ${reports ? b2`<div>
                                            ${this.text(reports === 1 ? "row.reports_one" : "row.reports_other").replace(
      "{count}",
      formatNumber(reports, this.numberFormat())
    )}
                                        </div>` : A}
                          </div>` : A}
                <a
                    class="tip-link"
                    href=${sighting?.url ?? `https://ebird.org/species/${species.species_code}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    >${this.text("row.ebird")}</a
                >
            </div>
        </div>`;
  }
  closeTip() {
    this.tip = void 0;
    document.removeEventListener("click", this.outsideClick, true);
  }
  /**
   * The popup under the line, or over it where the window has no room below and more above. It is never taller than the
   * room on its side, and scrolls past that, so it stays inside the window.
   */
  placeTip(card) {
    const tip = card.querySelector(".tip");
    const inner = tip?.querySelector(".tip-in");
    if (!tip || !inner || !this.tip) {
      return;
    }
    const box = card.getBoundingClientRect();
    const below = window.innerHeight - box.bottom - TIP_GAP_PX - TIP_EDGE_PX;
    const over = box.top - TIP_GAP_PX - TIP_EDGE_PX;
    const frame = tip.offsetHeight - inner.clientHeight;
    const above = inner.scrollHeight + frame > below && over > below;
    inner.style.maxHeight = `${Math.max((above ? over : below) - frame, TIP_LEAST_PX)}px`;
    markBar(this, inner);
    if (above !== this.tipAbove) {
      this.tipAbove = above;
    }
  }
  // ---- Measuring ----
  /** Measured after every render and every change in the card's size, on the next frame and once however often it is asked. */
  measureSoon() {
    cancelAnimationFrame(this.frame ?? 0);
    this.frame = requestAnimationFrame(() => {
      const card = this.renderRoot.querySelector("ha-card");
      const width = card?.offsetWidth ?? 0;
      if (!card || width === 0) {
        return;
      }
      if (!this.isLine() && width < NARROW_PX !== this.narrow) {
        this.narrow = !this.narrow;
        return;
      }
      this.fit();
      if (this.isLine()) {
        this.placeTip(card);
      } else {
        markBar(this, card.querySelector(".look-scroll"));
        this.fillRows(card);
      }
    });
  }
  /**
   * Everything that gives way where it doesn't fit, each measured laid out as it would be with room enough, so whether it
   * fits never depends on the last measure: the area's name beside the title, the segments' names, the rows' times and
   * their badges' words, and the line's words after its species.
   */
  fit() {
    const root = this.renderRoot;
    const head = root.querySelector(".head");
    const beside = head?.querySelector(".area.beside");
    if (head && beside) {
      head.classList.toggle("area-under", cut(beside));
    }
    fitSegments(root);
    this.fitRows();
    const line = root.querySelector(".look-line");
    if (line) {
      const fit = measureLine(line, this.lineFit);
      if (fit.rest !== this.lineFit.rest) {
        this.lineFit = fit;
      }
    }
  }
  /**
   * A badge whose word doesn't fit beside the name is a mark, the name having the first claim. The times go from every
   * date while any text in the rows would be cut short beside them with the badges that would then be marks, decided
   * once for the list so the dates line up. The badges are then measured again in the room the times left.
   */
  fitRows() {
    const body = this.renderRoot.querySelector(".list > .body");
    if (!body) {
      return;
    }
    const badges = [...body.querySelectorAll(".badge:not(.threatened)")];
    const mark = () => {
      badges.forEach((badge) => badge.classList.remove("mark"));
      badges.filter(cut).forEach((badge) => badge.classList.add("mark"));
    };
    body.classList.remove("no-time");
    mark();
    const texts = body.querySelectorAll(".sighting > .row .name-text, .sighting > .row .minor");
    if (body.querySelector(".clock") && [...texts].some(cut)) {
      body.classList.add("no-time");
      mark();
    }
  }
  /**
   * Following its content in a sections view, the card ends on a whole row, so the cards under it stay on the rows. What
   * that leaves over goes to a list that scrolls, and otherwise is under the list. The height is the one the card comes
   * to once its folds have slid, so the card slides there with them rather than a row at a time.
   */
  fillRows(card) {
    const list = card.querySelector(":scope > .list");
    if (this.layout !== "grid" || heightStyle(this.config ?? {}, this.layout) !== "") {
      card.style.minHeight = "";
      list?.style.removeProperty("max-height");
      return;
    }
    if (!list) {
      card.style.minHeight = `${rowsHeight(LIST_MIN_ROWS)}px`;
      return;
    }
    const box = card.getBoundingClientRect();
    const style = getComputedStyle(card);
    const foot = px(style.paddingBottom) + px(style.borderBottomWidth);
    const listBox = list.getBoundingClientRect();
    const tall = (list.scrollHeight > list.clientHeight ? list.scrollHeight : listBox.height) + slideLeft(list);
    const fill = filledHeights(listBox.top - box.top + foot, tall, listHeight(this.sized()));
    card.style.minHeight = `${fill.card}px`;
    if (fill.list === void 0) {
      list.style.removeProperty("max-height");
    } else {
      list.style.maxHeight = `${fill.list}px`;
    }
  }
  // ---- Texts ----
  areaName() {
    const device = this.hass?.devices?.[this.config?.device ?? ""];
    return device?.name_by_user || device?.name || "";
  }
  numberFormat() {
    return { language: this.language(), number_format: this.hass?.locale?.number_format };
  }
  text(key) {
    return translate(this.language(), key);
  }
  language() {
    return this.hass?.locale?.language ?? this.hass?.language ?? browserLanguage();
  }
  /** The language the card's texts are in: the viewer's when the card has it, otherwise English, which it falls back to. */
  textLanguage() {
    const code = this.language().split(/[-_]/)[0].toLowerCase();
    return LANGUAGE_CODES.includes(code) ? code : "en";
  }
  static get styles() {
    return [lookHeader, lookSegments, lookScroll, lookLine, lookMessage, fadeStyles, cardStyles];
  }
};
__decorateClass([
  n4({ attribute: false })
], BirdsNearbyCard.prototype, "hass", 2);
__decorateClass([
  n4({ attribute: false })
], BirdsNearbyCard.prototype, "layout", 2);
__decorateClass([
  r5()
], BirdsNearbyCard.prototype, "config", 2);
__decorateClass([
  r5()
], BirdsNearbyCard.prototype, "tab", 2);
__decorateClass([
  r5()
], BirdsNearbyCard.prototype, "open", 2);
__decorateClass([
  r5()
], BirdsNearbyCard.prototype, "folds", 2);
__decorateClass([
  r5()
], BirdsNearbyCard.prototype, "narrow", 2);
__decorateClass([
  r5()
], BirdsNearbyCard.prototype, "lineFit", 2);
__decorateClass([
  r5()
], BirdsNearbyCard.prototype, "tip", 2);
__decorateClass([
  r5()
], BirdsNearbyCard.prototype, "tipAbove", 2);
__decorateClass([
  r5()
], BirdsNearbyCard.prototype, "sliding", 2);
if (!customElements.get("birds-nearby-card")) {
  console.info(
    `%c  BIRDS-NEARBY-CARD 
%c  ${CARD_VERSION}    `,
    "color: orange; font-weight: bold; background: black",
    "color: white; font-weight: bold; background: dimgray"
  );
  const registry = window;
  registry.customCards = registry.customCards ?? [];
  registry.customCards.push({
    type: "birds-nearby-card",
    name: translate(browserLanguage(), "common.name"),
    description: translate(browserLanguage(), "common.description"),
    documentationURL: "https://github.com/jesmak/birds_nearby#birds-nearby-card",
    preview: true
  });
  customElements.define("birds-nearby-card", BirdsNearbyCard);
}
export {
  BirdsNearbyCard
};
