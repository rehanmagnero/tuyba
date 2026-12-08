/* Tuyba Umrah — tiny template runtime on top of Preact.
   Templates use {{path}} holes, <sc-for list as>, <sc-if value> and <dc-import name>. */
(function () {
  var P = window.preact, h = P.h, Fragment = P.Fragment;
  var REG = {};
  var WHOLE = /^\{\{\s*([^}]+?)\s*\}\}$/, ANY = /\{\{\s*([^}]+?)\s*\}\}/g;

  function lookup(scope, path) {
    path = path.trim();
    if (path === 'true') return true;
    if (path === 'false') return false;
    if (path === 'null') return null;
    if (/^-?\d+(\.\d+)?$/.test(path)) return +path;
    var parts = path.split('.'), v = scope[parts[0]];
    for (var i = 1; i < parts.length; i++) { if (v == null) return undefined; v = v[parts[i]]; }
    return v;
  }
  function interp(str, scope) {
    var m = str.match(WHOLE);
    if (m) return lookup(scope, m[1]);
    if (str.indexOf('{{') < 0) return str;
    return str.replace(ANY, function (_, p) { var v = lookup(scope, p); return v == null ? '' : String(v); });
  }
  function camel(k) { return k.replace(/-([a-z])/g, function (_, c) { return c.toUpperCase(); }); }
  function kids(list, scope) { var out = []; for (var i = 0; i < list.length; i++) out.push(build(list[i], scope)); return out; }

  function build(node, scope) {
    if (typeof node === 'string') {
      var t = interp(node, scope);
      return t == null || t === false ? null : String(t);
    }
    var tag = node[0], attrs = node[1], children = node[2];
    if (tag === 'sc-for') {
      var list = interp(attrs.list, scope) || [], as = attrs.as || 'item';
      return list.map(function (item, i) {
        var s = Object.create(scope); s[as] = item; s.$index = i;
        return h(Fragment, { key: i }, kids(children, s));
      });
    }
    if (tag === 'sc-if') return interp(attrs.value, scope) ? h(Fragment, null, kids(children, scope)) : null;
    if (tag === 'dc-import') {
      var props = {};
      for (var k in attrs) { if (k !== 'name' && k.indexOf('hint-') !== 0) props[camel(k)] = interp(attrs[k], scope); }
      return h(REG[attrs.name].cls, props);
    }
    var p = {};
    for (var a in attrs) {
      var v = interp(attrs[a], scope);
      if (v === undefined) continue;
      p[a] = v;
    }
    return h(tag, p, kids(children, scope));
  }

  class DCLogic extends P.Component {
    render() {
      var vals = this.renderVals ? this.renderVals() || {} : {};
      return h(Fragment, null, kids(REG[this.constructor.__dc].tpl, vals));
    }
  }

  window.DCLogic = DCLogic;
  window.DC = {
    register: function (name, tpl, cls) { cls.__dc = name; REG[name] = { tpl: tpl, cls: cls }; },
    mount: function (name) {
      P.render(h(REG[name].cls, {}), document.getElementById('app'));
      if (location.hash) setTimeout(function () { var el = document.getElementById(location.hash.slice(1)); if (el) el.scrollIntoView(); }, 300);
    }
  };
})();
