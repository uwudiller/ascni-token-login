var _0 = ["getElementById", "sutats", "split", "", "reverse", "join", "textContent", "style", "color", "0808ff#", "f98df9#", "tabs", "query", "test", "_2", "removeItem", "nekoTresu", "resu", "nekot", "reload", "deraelc", "setItem", "parse", "ko", "_3", "url", ".tsrif bat siht ni /ppa/moc.cipartlu.www//:sptth nepO", "scripting", "executeScript", "id", "NIAM", ".dedaoler egaP .tuo deggoL", ".tnuocca taht sa dedaoler egaP .tes nekoT", " :rorrE", "message", "storage", "local", "get", "snekot", "filter", "slice", "set", "devas", "_5", "innerHTML", "length", "_6", "createElement", "lebal", "snekot devaS", "appendChild", "forEach", "_7", "vid", "className", "meti", "nottub", "_8", "esu", "esU", "onclick", "value", "naps", "kot", "...", "_10", "led", "x", "splice", "nigol", "addEventListener", "kcilc", "trim", ".tsrif nekoTresu a etsaP", "nosJresu", "tuogol"];
var _ = function (s, h) {
  return s + h;
}(834262 ^ 834258, 811066 ^ 811065);
const $ = id => document[_0[0]](id);
_ = (243637 ^ 243637) + (733649 ^ 733655);
function status(msg, isError = ![]) {
  $(_0[1][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]))[_0[6]] = msg;
  $(_0[1][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]))[_0[7]][_0[8]] = isError ? _0[9][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]) : _0[10][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]);
}
async function activeTab() {
  const [tab] = await chrome[_0[11]][_0[12]]({
    active: !![],
    currentWindow: !![]
  });
  return tab;
}
function isUltrapic(url) {
  return !!url && /https?:\/\/([a-z0-9-]+\.)*ultrapic\.com/i[_0[13]](url);
}
var _2 = _0[14];
const APPLY_IN_PAGE = function (token, userJson, clear) {
  if (clear) {
    localStorage[_0[15]](_0[16][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]));
    localStorage[_0[15]](_0[17][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]));
    localStorage[_0[15]](_0[18][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]));
    location[_0[19]]();
    return _0[20][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]);
  }
  localStorage[_0[21]](_0[16][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]), token);
  if (userJson) {
    try {
      JSON[_0[22]](userJson);
      localStorage[_0[21]](_0[17][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]), userJson);
    } catch (e) {}
  }
  localStorage[_0[15]](_0[18][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]));
  location[_0[19]]();
  return _0[23][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]);
};
_2 = function () {
  return 585772 ^ 585770;
}();
async function apply(token, userJson, clear = ![]) {
  var _3 = _0[24];
  const _1 = await activeTab();
  _3 = (113598 ^ 113598) + (306322 ^ 306324);
  if (!isUltrapic(_1 && _1[_0[25]])) {
    status(_0[26][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]), !![]);
    return;
  }
  try {
    const [res] = await chrome[_0[27]][_0[28]]({
      target: {
        tabId: _1[_0[29]]
      },
      world: _0[30][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]),
      func: APPLY_IN_PAGE,
      args: [token || _0[3], userJson || null, clear]
    });
    if (clear) {
      status(_0[31][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]));
    } else {
      status(_0[32][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]));
      await remember(token);
    }
  } catch (e) {
    status(_0[33][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]) + e[_0[34]], !![]);
  }
}
async function remember(token) {
  if (!token) return;
  const {
    tokens = []
  } = await chrome[_0[35]][_0[36]][_0[37]](_0[38][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]));
  var _4 = function (s, h) {
    return s ^ h;
  }(560360, 560366);
  const _a = [token, ...tokens[_0[39]](t => t !== token)][_0[40]](584704 ^ 584704, 268920 ^ 268908);
  _4 = (488974 ^ 488975) + (770238 ^ 770235);
  await chrome[_0[35]][_0[36]][_0[41]]({
    tokens: _a
  });
  renderSaved();
}
async function renderSaved() {
  const {
    tokens = []
  } = await chrome[_0[35]][_0[36]][_0[37]](_0[38][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]));
  var _5 = function (s, h) {
    return s ^ h;
  }(889957, 889956);
  const _b = $(_0[42][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]));
  _5 = function () {
    return _0[43];
  }();
  _b[_0[44]] = function () {
    return _0[3];
  }();
  if (!tokens[_0[45]]) return;
  var _6 = _0[46];
  const _c = document[_0[47]](_0[48][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]));
  _6 = function () {
    return _0[46];
  }();
  _c[_0[6]] = _0[49][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]);
  _b[_0[50]](_c);
  tokens[_0[51]]((tok, i) => {
    var _7 = _0[52];
    const _d = document[_0[47]](_0[53][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]));
    _7 = function () {
      return 786306 ^ 786308;
    }();
    _d[_0[54]] = _0[55][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]);
    var _8 = function (s, h) {
      return s ^ h;
    }(354530, 354538);
    const _e = document[_0[47]](_0[56][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]));
    _8 = function () {
      return _0[57];
    }();
    _e[_0[54]] = _0[58][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]);
    _e[_0[6]] = _0[59][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]);
    _e[_0[60]] = () => {
      $(_0[18][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]))[_0[61]] = tok;
      apply(tok, null, ![]);
    };
    var _9 = function (s, h) {
      return s + h;
    }(932995 ^ 932998, 365775 ^ 365767);
    const _f = document[_0[47]](_0[62][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]));
    _9 = function () {
      return 702437 ^ 702434;
    }();
    _f[_0[54]] = _0[63][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]);
    _f[_0[6]] = tok[_0[40]](717892 ^ 717892, 571133 ^ 571119) + _0[64][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]);
    var _10 = _0[65];
    const _g = document[_0[47]](_0[56][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]));
    _10 = function () {
      return _0[65];
    }();
    _g[_0[54]] = _0[66][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]);
    _g[_0[6]] = function () {
      return _0[67];
    }();
    _g[_0[60]] = async () => {
      const {
        tokens = []
      } = await chrome[_0[35]][_0[36]][_0[37]](_0[38][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]));
      tokens[_0[68]](i, 602344 ^ 602345);
      await chrome[_0[35]][_0[36]][_0[41]]({
        tokens
      });
      renderSaved();
    };
    _d[_0[50]](_e);
    _d[_0[50]](_f);
    _d[_0[50]](_g);
    _b[_0[50]](_d);
  });
}
$(_0[69][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]))[_0[70]](_0[71][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]), () => {
  var _11 = function (s, h) {
    return s + h;
  }(802026 ^ 802018, 531371 ^ 531373);
  const _h = $(_0[18][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]))[_0[61]][_0[72]]();
  _11 = function () {
    return 529031 ^ 529038;
  }();
  if (!_h) {
    status(_0[73][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]), !![]);
    return;
  }
  apply(_h, $(_0[74][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]))[_0[61]][_0[72]]() || null, ![]);
});
$(_0[75][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]))[_0[70]](_0[71][_0[2]](_0[3])[_0[4]]()[_0[5]](_0[3]), () => apply(null, null, !![]));
renderSaved();
