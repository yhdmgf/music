/*!
 * @name 听风落雪音源，修复
 * @description 融合版分享版（无密钥）：豆包定制[聚合音源] v11.11 + 栖弦Dev 1.1.2蛊 + 杰翔聚合音源 v2.3.0 + maflya音源 v3.0.2139（安妮链路按安妮 v7 替换） + 星海音乐源 v3.2.23（QQ 落月备用） + 星澜聚合音源 v4.0.2，六合一（Sollin 适配）。
 *  六个原始音源各自包进独立作用域，上报为同一组 7 个平台
 *  （网易云/QQ/酷我/酷狗/咪咕 + 汽水音乐 qs/sd），取链依次走六条链路，任一成功即返回。
 *  搜索由 maflya 提供；歌词/封面先走 maflya，再走星海。
 *  容错：哪家加载失败自动跳过；单家取链超过 30 秒自动换下一家。
 * @version 融合版 2.0.6（高强度混淆版）-分享版
 * @author 豆包定制 + 栖弦Dev + 杰翔 + maflya + 星海 + 星澜（融合）
 * @changelog 2.0.6 同步完整版 maflya 网易云修复（海棠 wy_song_kw + 青椒 Song_V1）
 * @changelog 2.0.3 同步完整版：maflya 安妮链路按安妮 v7 替换；星海 QQ 加落月备用
 */
function __loadSource(_0x9434c, _0x16fb03) {
  try {
    return _0x16fb03();
  } catch (_0x250092) {
    try {
      console.log("[听风] " + _0x9434c + " 加载失败，已跳过: " + (_0x250092 && _0x250092.message || _0x250092));
    } catch (_0x3682e0) {}
    return {
      config: {},
      handler: () => Promise.reject(new Error(_0x9434c + " 加载失败"))
    };
  }
}
const __S1 = __loadSource("豆包定制", () => {
  const _0x42807e = 21600000;
  const _0x7ff89a = 300000;
  const _0x45fb6e = 500;
  const _0x540b66 = 300;
  const _0x5919be = /^https?:\/\//i;
  const _0xfad64e = 3;
  const _0x42b3e4 = 180000;
  const _0x4ec9bf = 1;
  const _0x156615 = 6000;
  const _0x25da94 = {
    NETWORK_TIMEOUT: "NETWORK_TIMEOUT",
    NETWORK_ERROR: "NETWORK_ERROR",
    PARAM_ERROR: "PARAM_ERROR",
    COPYRIGHT_LIMIT: "COPYRIGHT_LIMIT",
    RATE_LIMIT: "RATE_LIMIT",
    SERVER_ERROR: "SERVER_ERROR",
    NOT_FOUND: "NOT_FOUND",
    MISMATCH: "SONG_MISMATCH",
    CONFIG_ERROR: "CONFIG_ERROR"
  };
  const _0x3f608e = {
    search: 3000,
    parse: 5000,
    default: 5000
  };
  const _0x36fb7e = "https://music-api.gdstudio.xyz/api.php?use_xbridge3=true&loader_name=forest&need_sec_link=1&sec_link_scene=im&theme=light";
  const _0x40bb26 = "https://music-dl.sayqz.com/api/";
  const _0x2cd9bd = "https://oiapi.net/api/QQ_Music";
  const _0x47c2cb = "oiapi-ef6133b7-ac2f-dc7d-878c-d3e207a82575";
  const _0x52912c = "https://oiapi.net/api/Music_163";
  const _0x265382 = "https://oiapi.net/api/Kuwo";
  const _0x58b4f2 = "https://api.xcvts.cn/api/music/migu";
  const _0x53926b = "https://lxmusicapi.onrender.com";
  const _0xd88951 = "share-v3";
  const _0xd6418a = "https://api.lingchuan.com/v1";
  const _0x4eff53 = "https://yy.zddyr.top/lx/api/";
  const _0x7de9db = "https://music.163.com/song/media/outer/url?id={id}.mp3";
  const _0x363a45 = "http://search.kuwo.cn/r.s";
  const _0x1b3c54 = "http://antiserver.kuwo.cn/anti.s";
  const _0x476f21 = "https://api.ikunshare.com";
  const _0x3da2c6 = "";
  const _0x14a701 = {
    tx: "http://175.27.166.236/kgqq/qq.php?type=mp3&id={id}&level={level}",
    wy: "http://175.27.166.236/wy/wy.php?type=mp3&id={id}&level={level}",
    kw: "https://musicapi.haitangw.net/music/kw.php?type=mp3&id={id}&level={level}",
    kg: "https://music.haitangw.cc/kgqq/kg.php?type=mp3&id={id}&level={level}",
    mg: "https://music.haitangw.cc/musicapi/mg.php?type=mp3&id={id}&level={level}"
  };
  const _0x2c8f0b = {
    tx: "https://music.nxinxz.com/kgqq/tx.php?id={id}&level={level}&type=mp3",
    wy: "http://music.nxinxz.com/wy.php?id={id}&level={level}&type=mp3",
    kw: "http://music.nxinxz.com/kw.php?id={id}&level={level}&type=mp3",
    kg: "https://music.nxinxz.com/kgqq/kg.php?id={id}&level={level}&type=mp3",
    mg: "http://music.nxinxz.com/mg.php?id={id}&level={level}&type=mp3"
  };
  const _0x4703ec = {
    suyinKuwo: true,
    wyOuter: true,
    kuwoOfficial: true,
    suyin163: true,
    gdWy: true,
    xinghaiBackend: true,
    xinghaiBackup: false,
    suyinQQ: false,
    suyinMigu: false,
    changqingVip: true,
    nianxinVip: true,
    huibq: false,
    lingchuan: false,
    ikun: false
  };
  const _0x2e5467 = {
    ..._0x4703ec
  };
  const _0x3ceb83 = 600000;
  const _0x21c58f = 60000;
  const _0x16fd7b = 6000;
  const _0x33f748 = 2;
  const _0xf11a34 = 2;
  const _0x47b035 = ["晴天", "海阔天空", "稻香"];
  function _0x330092() {
    const _0x533286 = _0x47b035[(globalThis.__probeRound || 0) % _0x47b035.length];
    return {
      gdWy: {
        url: `${_0x36fb7e}&types=url&source=netease&id=186016&br=320`,
        check: _0x42e1ce => !!_0x42e1ce && typeof _0x42e1ce === "object" && typeof _0x42e1ce.url === "string" && _0x42e1ce.url.length > 0
      },
      xinghaiBackend: {
        url: `${_0x4eff53}?source=kw&name=${encodeURIComponent("晴天")}&singer=${encodeURIComponent("周杰伦")}&songmid=1&interval=&albumName=&quality=128k`,
        headers: {
          "X-Token": _0x1a51ea(),
          "X-Client": "lx-aggregate/11.7"
        },
        check: _0x971e26 => !!_0x971e26 && typeof _0x971e26 === "object" && Number(_0x971e26.code) === 200 && typeof _0x971e26.url === "string" && _0x971e26.url.length > 0
      },
      suyin163: {
        url: `${_0x52912c}?id=2652820720`,
        check: _0x4655be => !!_0x4655be && typeof _0x4655be === "object" && Array.isArray(_0x4655be.data) && typeof (_0x4655be.data[0] || {}).url === "string" && _0x4655be.data[0].url.length > 0
      },
      suyinKuwo: {
        probes: [{
          url: `${_0x265382}?msg=${encodeURIComponent(_0x533286)}&n=1&br=1`,
          check: _0x2e1b6c => !!_0x2e1b6c && typeof _0x2e1b6c === "object" && (!!_0x2e1b6c.data && !!_0x2e1b6c.data.url || /音乐链接/.test(String(_0x2e1b6c.message || ""))),
          extractUrl: _0x4094f6 => (_0x4094f6 && _0x4094f6.data && _0x4094f6.data.url ? _0x4094f6.data.url : (String(_0x4094f6 && _0x4094f6.message || "").match(/音乐链接[：:](\S+)/) || [])[1]) || null
        }, {
          url: `${_0x265382}?msg=${encodeURIComponent(_0x533286)}&n=1&br=7`,
          check: _0x52604e => !!_0x52604e && typeof _0x52604e === "object" && (!!_0x52604e.data && !!_0x52604e.data.url || /音乐链接/.test(String(_0x52604e.message || ""))),
          extractUrl: _0x2f310b => (_0x2f310b && _0x2f310b.data && _0x2f310b.data.url ? _0x2f310b.data.url : (String(_0x2f310b && _0x2f310b.message || "").match(/音乐链接[：:](\S+)/) || [])[1]) || null
        }]
      },
      wyOuter: {
        url: _0x7de9db.replace("{id}", "2652820720"),
        headers: {
          "User-Agent": _0xf80141()
        },
        checkRes: _0x3b455f => _0x3b455f.statusCode === 200 && /audio|octet|mpeg/i.test(String(_0x3b455f.headers?.["content-type"] || ""))
      },
      kuwoOfficial: {
        url: `${_0x363a45}?client=kt&all=${encodeURIComponent("晴天 周杰伦")}&pn=0&rn=1&ft=music&rformat=json&encoding=utf8`,
        headers: {
          "User-Agent": _0xf80141()
        },
        check: _0x2939fa => {
          const _0x214322 = typeof _0x2939fa === "string" ? _0x2939fa : String(_0x2939fa || "");
          return _0x214322.includes("MP3RID") && _0x214322.includes("abslist");
        }
      },
      changqingVip: {
        url: _0x14a701.kw.replace("{id}", "228908").replace("{level}", "standard"),
        headers: {
          "User-Agent": _0xf80141(),
          Range: "bytes=0-1023"
        },
        checkRes: _0x44c756 => (_0x44c756.statusCode === 200 || _0x44c756.statusCode === 206) && /audio|octet|mpeg/i.test(String(_0x44c756.headers?.["content-type"] || "")) && !/kw\.php/.test(String(_0x44c756.url || ""))
      },
      nianxinVip: {
        url: _0x2c8f0b.kw.replace("{id}", "228908").replace("{level}", "standard"),
        headers: {
          "User-Agent": _0xf80141(),
          Range: "bytes=0-1023"
        },
        checkRes: _0x1d7329 => (_0x1d7329.statusCode === 200 || _0x1d7329.statusCode === 206) && /audio|octet|mpeg/i.test(String(_0x1d7329.headers?.["content-type"] || "")) && !/nxinxz\.com/.test(String(_0x1d7329.url || ""))
      }
    };
  }
  const _0xd10f06 = {
    passCount: {},
    failCount: {},
    running: false
  };
  async function _0x1a4471(_0x4fcc5f, _0x458ade) {
    const _0x3e5e75 = _0x458ade.probes || [{
      url: _0x458ade.url,
      headers: _0x458ade.headers,
      check: _0x458ade.check,
      checkRes: _0x458ade.checkRes,
      extractUrl: _0x458ade.extractUrl
    }];
    try {
      const _0x31b0d8 = await Promise.all(_0x3e5e75.map(async _0x4142f7 => {
        try {
          const _0x5e03c3 = await _0x27ef79(_0x4142f7.url || "", {
            method: "GET",
            headers: {
              "User-Agent": _0xf80141(),
              ...(_0x4142f7.headers || {})
            },
            timeout: _0x16fd7b,
            follow_max: 5
          });
          let _0x1b4e18 = _0x4142f7.checkRes ? _0x4142f7.checkRes(_0x5e03c3) : _0x4142f7.check ? _0x4142f7.check(_0x5e03c3.body) : true;
          if (_0x1b4e18 && typeof _0x4142f7.extractUrl === "function") {
            const _0x1df4af = _0x4142f7.extractUrl(_0x5e03c3.body);
            _0x1b4e18 = _0x1df4af ? await _0x5ab0e6(_0x1df4af) : false;
          }
          return _0x1b4e18;
        } catch (_0x4b57f5) {
          return false;
        }
      }));
      return {
        usable: _0x31b0d8.some(Boolean),
        raw: null
      };
    } catch (_0x1f8fa9) {
      return {
        usable: false,
        raw: null
      };
    }
  }
  function _0x19f429(_0x275fa8, _0x3a2fd1) {
    if (_0x3a2fd1) {
      _0xd10f06.failCount[_0x275fa8] = 0;
      _0xd10f06.passCount[_0x275fa8] = (_0xd10f06.passCount[_0x275fa8] || 0) + 1;
      if (_0xd10f06.passCount[_0x275fa8] >= _0x33f748) {
        const _0x4c7648 = _0x2e5467[_0x275fa8] === false;
        if (_0x4c7648) {
          _0x2e5467[_0x275fa8] = true;
          _0x3bf8c5(`健康探测: [${_0x275fa8}] 连续${_0x33f748}次探测通过，已自动启用`);
        }
        _0xd10f06.passCount[_0x275fa8] = 0;
      }
    } else {
      _0xd10f06.passCount[_0x275fa8] = 0;
      _0xd10f06.failCount[_0x275fa8] = (_0xd10f06.failCount[_0x275fa8] || 0) + 1;
      if (_0xd10f06.failCount[_0x275fa8] >= _0xf11a34) {
        const _0x163db9 = _0x2e5467[_0x275fa8] === true;
        if (_0x163db9) {
          _0x2e5467[_0x275fa8] = false;
          _0x2e1536(`健康探测: [${_0x275fa8}] 连续${_0xf11a34}次探测失败，已自动关闭(恢复后会自动启用)`);
        }
        _0xd10f06.failCount[_0x275fa8] = 0;
      }
    }
  }
  async function _0x3ac997() {
    if (_0xd10f06.running) {
      return;
    }
    _0xd10f06.running = true;
    const _0x1aa022 = globalThis.__probeRound = (globalThis.__probeRound || 0) + 1;
    const _0x4e2491 = _0x330092();
    const _0x484473 = Object.keys(_0x4e2491);
    _0x3bf8c5(`健康探测: 开始第${_0x1aa022}轮，共${_0x484473.length}个源(并发)`);
    await Promise.all(_0x484473.map(async _0x1ad58b => {
      const _0x404a21 = await _0x1a4471(_0x1ad58b, _0x4e2491[_0x1ad58b]);
      _0x19f429(_0x1ad58b, _0x404a21.usable);
    }));
    const _0x2e0b10 = Object.keys(_0x2e5467).filter(_0x192978 => _0x2e5467[_0x192978]);
    _0x3bf8c5(`健康探测: 本轮完成，当前自动启用: ${_0x2e0b10.join(", ")}`);
    _0xd10f06.running = false;
  }
  function _0xa65238() {
    setTimeout(async () => {
      try {
        await _0x3ac997();
      } catch (_0x1dcdb5) {
        _0x2e1536(`健康探测异常: ${_0x1dcdb5.message}`);
      }
      setTimeout(function _0x15dd5b() {
        _0x3ac997().then(() => {
          setTimeout(_0x15dd5b, _0x3ceb83);
        }).catch(() => {
          setTimeout(_0x15dd5b, _0x3ceb83);
        });
      }, _0x3ceb83);
    }, _0x21c58f);
  }
  const _0x3bd61a = ["128k", "320k", "flac", "flac24bit"];
  const _0x2406e6 = {
    wy: _0x3bd61a,
    tx: _0x3bd61a,
    kw: _0x3bd61a,
    kg: _0x3bd61a,
    mg: _0x3bd61a
  };
  const _0x25706c = {
    wy: ["128k", "320k", "flac"],
    tx: ["128k", "320k", "flac"],
    kw: ["128k", "320k", "flac"],
    kg: ["128k", "320k", "flac"],
    mg: ["128k", "320k", "flac"]
  };
  const _0x1d9e76 = {
    wy: "netease",
    tx: "qq",
    kw: "kuwo"
  };
  const _0x36f6d1 = {
    "128k": "128",
    "192k": "192",
    "320k": "320",
    flac: "740",
    flac24bit: "999",
    "24bit": "999"
  };
  const _0x5bf4a7 = {
    "128k": 7,
    "320k": 5,
    flac: 4,
    hires: 3,
    atmos: 2,
    master: 1,
    "24bit": 1
  };
  const _0x639ad6 = {
    flac: 1,
    "320k": 5,
    "128k": 7,
    "24bit": 1
  };
  const _0x13074e = new Set(["24bit", "flac", "flac24bit", "hires", "master", "atmos"]);
  const _0x2f3405 = ["flac24bit", "flac", "320k", "128k"];
  const _0x38c291 = {
    "128k": 1,
    "192k": 2,
    "320k": 3,
    flac: 4,
    flac24bit: 5,
    hires: 4,
    master: 5,
    atmos: 5,
    "24bit": 5
  };
  function _0x17c93b(_0x5e193e) {
    return _0x38c291[String(_0x5e193e || "128k").toLowerCase()] || 1;
  }
  const _0x36fcfe = true;
  const {
    EVENT_NAMES: _0x3be401,
    request: _0x3aa3d8,
    on: _0x3f4734,
    send: _0x16af97,
    utils: _0x57b530,
    env: _0xa38a66,
    version: _0xa5ea1c
  } = globalThis.lx;
  const _0x1ab1cb = true;
  function _0x3bf8c5(..._0x56ab42) {
    if (_0x1ab1cb) {
      console.log("[聚合音源][信息]", ..._0x56ab42);
    }
  }
  function _0x2e1536(..._0x111efa) {
    if (_0x1ab1cb) {
      console.warn("[聚合音源][警告]", ..._0x111efa);
    }
  }
  function _0xd5f5fc(..._0x561bbf) {
    if (_0x1ab1cb) {
      console.error("[聚合音源][错误]", ..._0x561bbf);
    }
  }
  function _0x40462d(_0x1402ea, _0x1d5fe5) {
    const _0x17bb7f = new Map();
    return {
      get(_0x28a8a4) {
        const _0x4fd59b = _0x17bb7f.get(_0x28a8a4);
        if (!_0x4fd59b) {
          return null;
        }
        if (Date.now() - _0x4fd59b.timestamp >= _0x1d5fe5) {
          _0x17bb7f.delete(_0x28a8a4);
          return null;
        }
        _0x17bb7f.delete(_0x28a8a4);
        _0x17bb7f.set(_0x28a8a4, _0x4fd59b);
        return _0x4fd59b.value;
      },
      set(_0xe945d0, _0x5bd536) {
        if (_0x17bb7f.has(_0xe945d0)) {
          _0x17bb7f.delete(_0xe945d0);
        }
        _0x17bb7f.set(_0xe945d0, {
          value: _0x5bd536,
          timestamp: Date.now()
        });
        if (_0x17bb7f.size > _0x1402ea) {
          const _0x512f0c = _0x17bb7f.keys().next().value;
          if (_0x512f0c !== undefined) {
            _0x17bb7f.delete(_0x512f0c);
          }
        }
      },
      hasExpired(_0x4dece9) {
        const _0x4046af = _0x17bb7f.get(_0x4dece9);
        if (!_0x4046af) {
          return false;
        }
        return Date.now() - _0x4046af.timestamp >= _0x1d5fe5;
      },
      getExpired(_0x13d129) {
        const _0x1f30f4 = _0x17bb7f.get(_0x13d129);
        if (_0x1f30f4) {
          return _0x1f30f4.value;
        } else {
          return null;
        }
      }
    };
  }
  const _0x42157d = _0x40462d(_0x45fb6e, _0x42807e);
  const _0x343efd = _0x40462d(_0x540b66, _0x7ff89a);
  const _0x4c6221 = new Map();
  function _0x195e74(_0x3b3998) {
    if (!_0x4c6221.has(_0x3b3998)) {
      _0x4c6221.set(_0x3b3998, {
        state: "closed",
        failureCount: 0,
        lastFailureTime: 0,
        totalRequests: 0,
        totalSuccess: 0,
        totalTime: 0
      });
    }
    return _0x4c6221.get(_0x3b3998);
  }
  function _0x2b406b(_0x22bafe) {
    const _0x498b69 = _0x195e74(_0x22bafe);
    if (_0x498b69.state === "closed") {
      return true;
    }
    if (_0x498b69.state === "open") {
      if (Date.now() - _0x498b69.lastFailureTime >= _0x42b3e4) {
        _0x498b69.state = "half-open";
        return true;
      }
      return false;
    }
    return false;
  }
  function _0x5b8eb8(_0x1ef238, _0x10618f) {
    const _0x1c9952 = _0x195e74(_0x1ef238);
    _0x1c9952.totalRequests++;
    _0x1c9952.totalSuccess++;
    _0x1c9952.totalTime += _0x10618f;
    if (_0x1c9952.state === "half-open") {
      _0x1c9952.state = "closed";
      _0x1c9952.failureCount = 0;
      _0x2e1536(`断路器[${_0x1ef238}] 半开试探成功，恢复`);
    }
    _0x1c9952.failureCount = 0;
  }
  function _0x30f459(_0x4e874f) {
    const _0x1e8147 = _0x195e74(_0x4e874f);
    _0x1e8147.totalRequests++;
    _0x1e8147.failureCount++;
    _0x1e8147.lastFailureTime = Date.now();
    if (_0x1e8147.state === "half-open") {
      _0x1e8147.state = "open";
      _0x2e1536(`断路器[${_0x4e874f}] 半开试探失败，重新熔断`);
      return;
    }
    if (_0x1e8147.state === "closed" && _0x1e8147.failureCount >= _0xfad64e) {
      _0x1e8147.state = "open";
      _0x2e1536(`断路器[${_0x4e874f}] 连续失败${_0xfad64e}次，熔断${_0x42b3e4 / 1000}秒`);
    }
  }
  function _0x3a862f(_0x553500) {
    const _0x48e5a4 = _0x195e74(_0x553500);
    return {
      successRate: _0x48e5a4.totalRequests === 0 ? 1 : _0x48e5a4.totalSuccess / _0x48e5a4.totalRequests,
      avgTime: _0x48e5a4.totalSuccess === 0 ? 9999 : _0x48e5a4.totalTime / _0x48e5a4.totalSuccess,
      state: _0x48e5a4.state
    };
  }
  function _0x27ef79(_0x2f38de, _0x3fbe60 = {
    method: "GET"
  }) {
    const _0x14eb98 = _0x3fbe60.timeout || _0x3f608e.default;
    return new Promise((_0xdabe76, _0x54f723) => {
      const _0x26c032 = Date.now();
      _0x3aa3d8(_0x2f38de, {
        timeout: _0x14eb98,
        ..._0x3fbe60
      }, (_0x1ae4a5, _0x13b5de) => {
        const _0x287465 = Date.now() - _0x26c032;
        if (_0x1ae4a5) {
          const _0x129ce6 = String(_0x1ae4a5.message || "").includes("timeout") ? _0x25da94.NETWORK_TIMEOUT : _0x25da94.NETWORK_ERROR;
          const _0x8fec62 = new Error(`${_0x129ce6}: ${_0x1ae4a5.message}`);
          _0x8fec62.code = _0x129ce6;
          _0x54f723(_0x8fec62);
          return;
        }
        let _0x1414a9 = _0x13b5de?.body;
        if (typeof _0x1414a9 === "string") {
          const _0x3f316e = _0x1414a9.trim();
          if (_0x3f316e.startsWith("{") || _0x3f316e.startsWith("[") || _0x3f316e.startsWith("\"")) {
            try {
              _0x1414a9 = JSON.parse(_0x3f316e);
            } catch (_0x5a2737) {}
          }
        }
        const _0x433206 = {
          statusCode: _0x13b5de?.statusCode ?? 0,
          headers: _0x13b5de?.headers || {},
          body: _0x1414a9,
          duration: _0x287465,
          url: _0x13b5de?.url || _0x2f38de
        };
        if (_0x433206.statusCode >= 500) {
          const _0x37392b = new Error(`${_0x25da94.SERVER_ERROR}: HTTP ${_0x433206.statusCode}`);
          _0x37392b.code = _0x25da94.SERVER_ERROR;
          _0x54f723(_0x37392b);
        } else if (_0x433206.statusCode === 429) {
          const _0x323f76 = new Error(`${_0x25da94.RATE_LIMIT}: 被限流`);
          _0x323f76.code = _0x25da94.RATE_LIMIT;
          _0x54f723(_0x323f76);
        } else if (_0x433206.statusCode >= 400) {
          const _0x444770 = new Error(`${_0x25da94.NETWORK_ERROR}: HTTP ${_0x433206.statusCode}`);
          _0x444770.code = _0x25da94.NETWORK_ERROR;
          _0x54f723(_0x444770);
        } else {
          _0xdabe76(_0x433206);
        }
      });
    });
  }
  async function _0x33bff6(_0x400f51, _0x1ad76e = {}, _0x636db0 = _0x4ec9bf) {
    let _0xe123f8 = null;
    for (let _0xf64435 = 0; _0xf64435 <= _0x636db0; _0xf64435++) {
      try {
        return await _0x27ef79(_0x400f51, _0x1ad76e);
      } catch (_0x341d3c) {
        _0xe123f8 = _0x341d3c;
        if (_0x341d3c.code !== _0x25da94.NETWORK_TIMEOUT && _0x341d3c.code !== _0x25da94.NETWORK_ERROR && _0x341d3c.code !== _0x25da94.SERVER_ERROR) {
          break;
        }
        if (_0xf64435 < _0x636db0) {
          const _0xc2c641 = Math.pow(2, _0xf64435) * 200;
          await new Promise(_0x377739 => setTimeout(_0x377739, _0xc2c641));
        }
      }
    }
    throw _0xe123f8;
  }
  function _0x419c32(_0x3266e7 = {}) {
    const _0x3b4c2a = Object.entries(_0x3266e7).filter(([, _0x5ec8d2]) => _0x5ec8d2 !== undefined && _0x5ec8d2 !== null).map(([_0x1e0e5a, _0x12dbbc]) => `${encodeURIComponent(_0x1e0e5a)}=${encodeURIComponent(_0x12dbbc)}`);
    if (_0x3b4c2a.length) {
      return "?" + _0x3b4c2a.join("&");
    } else {
      return "";
    }
  }
  async function _0x5101db(_0x3eaa2e, _0x39eba8 = {}, _0x18f3d1 = "default") {
    const _0x24b268 = _0x3eaa2e + _0x419c32(_0x39eba8);
    const _0x4b5d95 = await _0x33bff6(_0x24b268, {
      method: "GET",
      timeout: _0x3f608e[_0x18f3d1] || _0x3f608e.default
    });
    return _0x4b5d95.body;
  }
  async function _0x395d02(_0x1cefcb, _0x2070d7 = {}, _0x5c1de1 = 60000) {
    const _0x2c4e0e = await _0x33bff6(_0x1cefcb, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: _0x2070d7,
      timeout: _0x5c1de1
    });
    return _0x2c4e0e.body;
  }
  async function _0x5ab0e6(_0x6d641a, _0x277239 = 3000) {
    if (!_0x6d641a || typeof _0x6d641a !== "string" || !_0x5919be.test(_0x6d641a)) {
      return false;
    }
    try {
      const _0x2f7d3b = await _0x27ef79(_0x6d641a, {
        method: "GET",
        headers: {
          "User-Agent": _0xf80141(),
          Range: "bytes=0-1023"
        },
        timeout: _0x277239,
        follow_max: 5
      });
      const _0xc7aecd = String(_0x2f7d3b.headers?.["content-type"] || "");
      if (_0x2f7d3b.statusCode === 206) {
        return true;
      }
      if (_0x2f7d3b.statusCode === 200 && /audio|octet|mpeg|mp3|flac|ogg|aac/i.test(_0xc7aecd)) {
        return true;
      }
      return false;
    } catch (_0x374fcd) {
      return false;
    }
  }
  function _0x276e5c(_0x2be7ae) {
    const _0x463ed5 = String(_0x2be7ae || "").toLowerCase();
    if (_0x463ed5 === "128k") {
      return "low";
    }
    if (_0x463ed5 === "320k") {
      return "standard";
    }
    if (_0x463ed5 === "flac" || _0x463ed5 === "flac24bit" || _0x463ed5 === "24bit") {
      return "lossless";
    }
    return "128k";
  }
  function _0x5c6893(_0x572e3b, _0x315c52) {
    const _0x276179 = String(_0x572e3b || "128k").toLowerCase();
    if (_0x315c52.includes(_0x276179)) {
      return _0x276179;
    }
    const _0x486b68 = _0x2f3405.indexOf(_0x276179);
    const _0x50a4e7 = _0x486b68 >= 0 ? _0x486b68 : _0x2f3405.length - 1;
    for (let _0x5ca55b = _0x50a4e7; _0x5ca55b < _0x2f3405.length; _0x5ca55b++) {
      if (_0x315c52.includes(_0x2f3405[_0x5ca55b])) {
        return _0x2f3405[_0x5ca55b];
      }
    }
    for (let _0x2e9bcf = _0x2f3405.length - 1; _0x2e9bcf >= 0; _0x2e9bcf--) {
      if (_0x315c52.includes(_0x2f3405[_0x2e9bcf])) {
        return _0x2f3405[_0x2e9bcf];
      }
    }
    return _0x315c52[0] || "128k";
  }
  function _0x2e438a(_0x940cbd) {
    const _0x433909 = String(_0x940cbd || "128k").toLowerCase();
    if (_0x433909 === "flac" || _0x433909 === "flac24bit" || _0x433909 === "hires" || _0x433909 === "master" || _0x433909 === "atmos" || _0x433909 === "24bit") {
      return "lossless";
    }
    if (_0x433909 === "320k" || _0x433909 === "192k") {
      return "exhigh";
    }
    return "standard";
  }
  function _0x54ac49(_0xf9de55) {
    const _0x5340ed = String(_0xf9de55 || "128k").toLowerCase();
    if (_0x5340ed === "flac24bit") {
      return "hires";
    }
    if (_0x5340ed === "192k") {
      return "320k";
    }
    if (_0x5bf4a7[_0x5340ed]) {
      return _0x5340ed;
    } else {
      return "128k";
    }
  }
  function _0xf80141() {
    return "Mozilla/5.0 (iPhone; CPU iPhone OS 16_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.6 Mobile/15E148 Safari/604.1";
  }
  function _0xc2039f(_0x285b42) {
    return (_0x285b42?.id || _0x285b42?.songmid || _0x285b42?.songId || _0x285b42?.hash || _0x285b42?.rid || _0x285b42?.mid || _0x285b42?.strMediaMid || _0x285b42?.mediaId || "").toString();
  }
  function _0x560826(_0x359ead) {
    return _0x359ead?.hash ?? _0x359ead?.songmid ?? _0x359ead?.id ?? null;
  }
  function _0x11abbe(_0x3bdb9c) {
    const _0x14e2a3 = _0x3bdb9c?.meta?.qq?.mid || _0x3bdb9c?.meta?.mid || _0x3bdb9c?.songmid || (typeof _0x3bdb9c?.id === "string" && !/^\d+$/.test(_0x3bdb9c.id) ? _0x3bdb9c.id : null);
    if (_0x14e2a3) {
      return {
        type: "mid",
        value: _0x14e2a3
      };
    }
    const _0x1883d5 = _0x3bdb9c?.meta?.qq?.songid || _0x3bdb9c?.meta?.songid || (typeof _0x3bdb9c?.id === "number" ? _0x3bdb9c.id : typeof _0x3bdb9c?.id === "string" && /^\d+$/.test(_0x3bdb9c.id) ? Number(_0x3bdb9c.id) : null);
    if (_0x1883d5) {
      return {
        type: "songid",
        value: _0x1883d5
      };
    }
    return null;
  }
  function _0x5b699d(_0x54ea23) {
    const _0x5c9087 = _0x54ea23?.id || _0x54ea23?.vid ? String(_0x54ea23.id || _0x54ea23.vid) : "";
    return {
      id: _0x5c9087,
      songmid: _0x5c9087,
      hash: _0x5c9087,
      name: _0x54ea23?.name ? String(_0x54ea23.name) : "未知歌曲",
      singer: _0x54ea23?.artists ? String(_0x54ea23.artists) : "未知歌手",
      albumName: _0x54ea23?.album ? String(_0x54ea23.album) : "",
      duration: _0x54ea23?.duration ? Math.floor(Number(_0x54ea23.duration) / 1000) : 0,
      pic: _0x54ea23?.cover || _0x54ea23?.pic ? String(_0x54ea23.cover || _0x54ea23.pic) : "",
      _raw: _0x54ea23 || {}
    };
  }
  function _0x13813a(_0x25208e) {
    const _0x2849de = _0x25208e?.data;
    if (Array.isArray(_0x2849de)) {
      return _0x2849de[0] || null;
    }
    if (_0x2849de && typeof _0x2849de === "object" && _0x2849de[0]) {
      return _0x2849de[0];
    }
    return null;
  }
  function _0x374a5c(_0x25b5d3) {
    if (!_0x25b5d3) {
      return "";
    }
    return String(_0x25b5d3).replace(/\([^)]*\)/g, "").replace(/\s+/g, "").replace(/[^\w\u4e00-\u9fa5]/g, "").trim().toLowerCase();
  }
  function _0x12aab5(_0x4826b6, _0xfcb916) {
    const _0xdebbd9 = _0x374a5c(_0x4826b6);
    const _0x19a748 = _0x374a5c(_0xfcb916);
    if (!_0xdebbd9 || !_0x19a748) {
      return true;
    }
    return _0xdebbd9.includes(_0x19a748) || _0x19a748.includes(_0xdebbd9);
  }
  function _0x42d71d(_0x15bf63, _0x5215c7, _0x401774 = 5) {
    if (!_0x15bf63 || !_0x5215c7) {
      return true;
    }
    return Math.abs(Number(_0x15bf63) - Number(_0x5215c7)) <= _0x401774;
  }
  function _0x418a37(_0x4b2d50) {
    const _0x5ac5ee = [];
    const _0x149a8d = _0x4b2d50?.name || "";
    const _0x530e27 = _0x4b2d50?.albumName || _0x4b2d50?.album || "";
    const _0x31295b = _0x4b2d50?.singer || "";
    if (_0x149a8d && _0x530e27) {
      const _0x21fbf1 = _0x374a5c(_0x149a8d + _0x530e27);
      if (_0x21fbf1) {
        _0x5ac5ee.push({
          keyword: _0x21fbf1,
          strict: true
        });
      }
    }
    if (_0x149a8d && _0x31295b) {
      const _0x1a77d2 = _0x374a5c(_0x149a8d + _0x31295b);
      if (_0x1a77d2) {
        _0x5ac5ee.push({
          keyword: _0x1a77d2,
          strict: true
        });
      }
    }
    if (_0x149a8d) {
      const _0x16c841 = _0x374a5c(_0x149a8d);
      if (_0x16c841) {
        _0x5ac5ee.push({
          keyword: _0x16c841,
          strict: false
        });
      }
    }
    return _0x5ac5ee;
  }
  function _0x15e4f7(_0x244bb8, _0x4fd1ac) {
    const _0x3b9c9d = _0x244bb8?.song || _0x244bb8?.data?.song || "";
    const _0x347913 = _0x244bb8?.singer || _0x244bb8?.data?.singer || "";
    const _0x4b4739 = _0x244bb8?.album || _0x244bb8?.data?.album || "";
    if (!_0x12aab5(_0x3b9c9d, _0x4fd1ac?.name || "")) {
      return false;
    }
    if (_0x4fd1ac?.singer && _0x347913 && !_0x12aab5(_0x347913, _0x4fd1ac.singer)) {
      return false;
    }
    if ((_0x4fd1ac?.albumName || _0x4fd1ac?.album) && _0x4b4739 && !_0x12aab5(_0x4b4739, _0x4fd1ac.albumName || _0x4fd1ac.album)) {
      return false;
    }
    return true;
  }
  function _0x176e3a(_0x3bd74d) {
    if (!_0x3bd74d) {
      return null;
    }
    const _0x491524 = {};
    const _0x19793f = String(_0x3bd74d).split("\n");
    for (const _0x285f08 of _0x19793f) {
      if (_0x285f08.startsWith("歌名：")) {
        _0x491524.song = _0x285f08.replace("歌名：", "").trim();
      }
      if (_0x285f08.startsWith("歌手：")) {
        _0x491524.singer = _0x285f08.replace("歌手：", "").trim();
      }
      if (_0x285f08.startsWith("专辑：")) {
        _0x491524.album = _0x285f08.replace("专辑：", "").trim();
      }
    }
    if (_0x491524.song) {
      return _0x491524;
    } else {
      return null;
    }
  }
  function _0x47ff2e(_0x59fa6e, _0x5e3f97) {
    if (!_0x59fa6e || typeof _0x59fa6e !== "string") {
      throw new Error(`${_0x25da94.NOT_FOUND}: ${_0x5e3f97}返回空URL`);
    }
    if (!_0x5919be.test(_0x59fa6e.trim())) {
      throw new Error(`${_0x25da94.PARAM_ERROR}: ${_0x5e3f97}非法URL格式`);
    }
    return _0x59fa6e;
  }
  function _0x5ed11a(_0x28348c, _0x22191b, _0x204004 = "") {
    const _0x2012ff = _0x22191b?.id || _0x22191b?.songmid || _0x22191b?.hash || _0x22191b?.rid || "";
    const _0x231584 = _0x22191b?.name || "";
    const _0xba6130 = _0x22191b?.singer || "";
    const _0x595fdb = _0x22191b?.albumName || _0x22191b?.album || "";
    return `${_0x28348c}_${_0x2012ff}_${_0x231584}_${_0xba6130}_${_0x595fdb}_${_0x204004}`;
  }
  function _0x2a064f(_0x30c435) {
    return _0x42157d.get(_0x30c435);
  }
  function _0x31ab04(_0x245ef0, _0x289d77, _0x24e9ec) {
    _0x42157d.set(_0x245ef0, {
      url: _0x289d77,
      quality: _0x24e9ec || "128k"
    });
  }
  function _0x546b2a(_0x266567) {
    _0x343efd.set(_0x266567, true);
  }
  async function _0x57602e(_0x29c1bd, _0x30d622, _0x4d7106, _0x4af7b4) {
    if (_0x29c1bd !== "wy") {
      throw new Error(`${_0x25da94.PARAM_ERROR}: 网易云官方仅支持wy平台`);
    }
    const _0x22ed6c = _0x30d622 ?? _0x4af7b4?.id ?? _0x4af7b4?.songmid;
    if (!_0x22ed6c) {
      throw new Error(`${_0x25da94.PARAM_ERROR}: 网易云官方缺少歌曲ID`);
    }
    const _0xbc73ab = _0x7de9db.replace("{id}", encodeURIComponent(String(_0x22ed6c)));
    const _0x1b480e = await _0x33bff6(_0xbc73ab, {
      method: "GET",
      headers: {
        "User-Agent": _0xf80141()
      },
      timeout: _0x3f608e.parse,
      follow_max: 5
    });
    const _0x56f679 = String(_0x1b480e.headers?.["content-type"] || "");
    if (_0x1b480e.statusCode !== 200 || !/audio|octet|mpeg/i.test(_0x56f679)) {
      throw new Error(`${_0x25da94.NOT_FOUND}: 网易云该歌曲不可试听(可能需VIP)，跳过`);
    }
    return _0x1b480e.url || _0xbc73ab;
  }
  function _0x134d76(_0x718a60) {
    return String(_0x718a60 || "").replace(/&nbsp;/g, " ").replace(/\\u([0-9a-fA-F]{4})/g, (_0x3ffc8b, _0x5fb899) => String.fromCharCode(parseInt(_0x5fb899, 16))).trim();
  }
  async function _0x469ef9(_0x52ba4c, _0x16dec5 = 10) {
    const _0x305027 = `${_0x363a45}?client=kt&all=${encodeURIComponent(_0x52ba4c)}&pn=0&rn=${_0x16dec5}&ft=music&rformat=json&encoding=utf8`;
    const _0x8ca169 = await _0x33bff6(_0x305027, {
      method: "GET",
      headers: {
        "User-Agent": _0xf80141()
      },
      timeout: _0x3f608e.search
    });
    const _0x249091 = typeof _0x8ca169.body === "string" ? _0x8ca169.body : String(_0x8ca169.body || "");
    const _0x9eae47 = _0x249091.replace(/'/g, "\"");
    let _0x568064 = null;
    try {
      _0x568064 = JSON.parse(_0x9eae47);
    } catch (_0x2c9ef3) {}
    if (_0x568064 && Array.isArray(_0x568064.abslist)) {
      return _0x568064.abslist.map(_0x10fba2 => ({
        rid: String(_0x10fba2.MP3RID || "").replace("MP3_", ""),
        name: _0x134d76(_0x10fba2.NAME),
        singer: _0x134d76(_0x10fba2.ARTIST),
        duration: Number(_0x10fba2.DURATION) || 0
      })).filter(_0x497938 => _0x497938.rid);
    }
    const _0x4db11b = [];
    const _0x53f7b1 = /\{'MP3RID':'MP3_(\d+)'/g;
    let _0x2f8d63;
    while (_0x2f8d63 = _0x53f7b1.exec(_0x249091)) {
      _0x4db11b.push({
        rid: _0x2f8d63[1],
        name: "",
        singer: "",
        duration: 0
      });
    }
    return _0x4db11b;
  }
  async function _0x1adf00(_0x4d28ad) {
    if (!_0x4d28ad) {
      throw new Error(`${_0x25da94.PARAM_ERROR}: 酷我官方缺少rid`);
    }
    const _0x71341 = `${_0x1b3c54}?type=convert_url&rid=${encodeURIComponent(_0x4d28ad)}&format=mp3&response=url`;
    const _0x5a5960 = await _0x33bff6(_0x71341, {
      method: "GET",
      headers: {
        "User-Agent": _0xf80141()
      },
      timeout: _0x3f608e.parse
    });
    const _0x44144d = typeof _0x5a5960.body === "string" ? _0x5a5960.body.trim() : String(_0x5a5960.body || "").trim();
    if (!_0x44144d || _0x44144d === "refuse request!" || !_0x5919be.test(_0x44144d)) {
      throw new Error(`${_0x25da94.NOT_FOUND}: 酷我官方convert_url未返回链接`);
    }
    return _0x44144d;
  }
  async function _0x46ffa4(_0x389945, _0x295778, _0x3459d6, _0x3a4561) {
    if (_0x389945 !== "kw") {
      throw new Error(`${_0x25da94.PARAM_ERROR}: 酷我官方仅支持kw平台`);
    }
    if (!_0x3a4561?.name) {
      throw new Error(`${_0x25da94.PARAM_ERROR}: 酷我官方需要歌曲名`);
    }
    const _0x15b1fe = _0x5ed11a("kwoff", _0x3a4561, "128k");
    const _0x52305c = _0x2a064f(_0x15b1fe);
    if (_0x52305c && _0x52305c.url) {
      return _0x52305c.url;
    }
    const _0x3cac6d = _0x374a5c(_0x3a4561.name);
    const _0x2ba234 = _0x374a5c(_0x3a4561.singer);
    const _0x4d0f91 = await _0x469ef9(`${_0x3a4561.name} ${_0x3a4561.singer || ""}`.trim(), 10);
    if (!_0x4d0f91.length) {
      throw new Error(`${_0x25da94.NOT_FOUND}: 酷我官方搜索无结果`);
    }
    let _0x2386a3 = null;
    for (const _0x1b47e4 of _0x4d0f91) {
      if (_0x374a5c(_0x1b47e4.name) === _0x3cac6d) {
        _0x2386a3 = _0x1b47e4;
        break;
      }
    }
    if (!_0x2386a3) {
      for (const _0x322dda of _0x4d0f91) {
        const _0x570e9b = _0x374a5c(_0x322dda.name);
        if (_0x570e9b && _0x570e9b.includes(_0x3cac6d)) {
          _0x2386a3 = _0x322dda;
          break;
        }
      }
    }
    if (!_0x2386a3) {
      _0x2386a3 = _0x4d0f91[0];
    }
    const _0x50525d = await _0x1adf00(_0x2386a3.rid);
    _0x31ab04(_0x15b1fe, _0x50525d, "128k");
    return _0x50525d;
  }
  async function _0x445840(_0x338f7e, _0x22b534, _0x3d3d2b, _0x1dbbf9) {
    if (!_0x3da2c6) {
      throw new Error(`${_0x25da94.CONFIG_ERROR}: ikun未配置卡密`);
    }
    if (_0x338f7e !== "kw" && _0x338f7e !== "wy") {
      throw new Error(`${_0x25da94.PARAM_ERROR}: ikun仅支持kw/wy平台`);
    }
    const _0x5b7aa3 = _0x1dbbf9?.hash ?? _0x1dbbf9?.songmid ?? _0x22b534;
    if (!_0x5b7aa3) {
      throw new Error(`${_0x25da94.PARAM_ERROR}: ikun缺少歌曲ID`);
    }
    const _0x36f5fe = `${_0x476f21}/url?source=${encodeURIComponent(_0x338f7e)}&songId=${encodeURIComponent(_0x5b7aa3)}&quality=${encodeURIComponent(_0x3d3d2b || "128k")}`;
    const _0x7eef16 = await _0x33bff6(_0x36f5fe, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "User-Agent": _0xf80141(),
        "X-Request-Key": _0x3da2c6
      },
      timeout: _0x3f608e.parse,
      follow_max: 5
    });
    const _0x1fa94a = _0x7eef16.body;
    if (!_0x1fa94a || typeof _0x1fa94a !== "object" || Number.isNaN(Number(_0x1fa94a.code))) {
      throw new Error(`${_0x25da94.SERVER_ERROR}: ikun返回无效`);
    }
    const _0x14c162 = Number(_0x1fa94a.code);
    if (_0x14c162 === 200 && _0x1fa94a.url) {
      return _0x1fa94a.url;
    }
    if (_0x14c162 === 403) {
      throw new Error(`${_0x25da94.CONFIG_ERROR}: ikun卡密失效/鉴权失败`);
    }
    if (_0x14c162 === 429) {
      throw new Error(`${_0x25da94.RATE_LIMIT}: ikun请求过频`);
    }
    throw new Error(`${_0x25da94.NOT_FOUND}: ikun ${_0x1fa94a.message || "获取URL失败"}`);
  }
  async function _0x58f6c5(_0x3b532a, _0x49e25c, _0x4a8330, _0x100b05) {
    if (_0x3b532a !== "wy") {
      throw new Error(`${_0x25da94.PARAM_ERROR}: GD Studio仅支持网易云`);
    }
    const _0x3033c7 = _0x49e25c ?? _0x100b05?.id;
    if (!_0x3033c7) {
      throw new Error(`${_0x25da94.PARAM_ERROR}: 缺少wy songId`);
    }
    const _0x2783f3 = String(_0x4a8330 || "flac").toLowerCase();
    const _0x5339c3 = {
      "128k": "128",
      "192k": "320",
      "320k": "320",
      flac: "999",
      flac24bit: "999",
      hires: "999"
    };
    const _0x3bb673 = _0x5339c3[_0x2783f3] || "320";
    const _0xb296da = `${_0x36fb7e}&types=url&source=netease&id=${encodeURIComponent(_0x3033c7)}&br=${_0x3bb673}`;
    const _0x25a4eb = await _0x33bff6(_0xb296da, {
      method: "GET",
      headers: {
        "User-Agent": "LX-Music-Mobile",
        Accept: "application/json"
      },
      timeout: _0x3f608e.parse
    });
    const _0x1ca0e5 = _0x25a4eb.body;
    if (!_0x1ca0e5 || typeof _0x1ca0e5 !== "object" || !_0x1ca0e5.url) {
      throw new Error(_0x1ca0e5 && _0x1ca0e5.message || `${_0x25da94.NOT_FOUND}: GD Studio未返回可用URL`);
    }
    return _0x1ca0e5.url;
  }
  async function _0x31264e(_0x38a233, _0xac12d8, _0x203f11, _0x569441) {
    const _0x477a84 = _0x1d9e76[_0x38a233];
    if (!_0x477a84) {
      throw new Error(`${_0x25da94.PARAM_ERROR}: 星海备不支持该平台`);
    }
    const _0x3ed8ab = _0xac12d8 ?? _0x560826(_0x569441);
    if (!_0x3ed8ab) {
      throw new Error(`${_0x25da94.PARAM_ERROR}: 缺少songId`);
    }
    const _0x406162 = _0x5c6893(_0x203f11, ["128k", "320k"]);
    return `${_0x40bb26}?source=${encodeURIComponent(_0x477a84)}&id=${encodeURIComponent(_0x3ed8ab)}&type=url&br=${encodeURIComponent(_0x406162)}`;
  }
  function _0x1a51ea() {
    try {
      const _0xbcd3ce = {
        device_id: "lx-" + Math.random().toString(36).substring(2, 10),
        ip: "0.0.0.0",
        timestamp: Math.floor(Date.now() / 1000),
        random: Math.random().toString(36).substring(2, 12)
      };
      if (globalThis.lx?.utils?.buffer?.from) {
        const _0x187f2f = globalThis.lx.utils.buffer.from(JSON.stringify(_0xbcd3ce), "utf-8");
        return globalThis.lx.utils.buffer.bufToString(_0x187f2f, "base64");
      }
      return btoa(JSON.stringify(_0xbcd3ce));
    } catch (_0x451f0c) {
      return "";
    }
  }
  async function _0x597711(_0x500f20, _0x4fd445, _0x4e318c, _0xbb7686) {
    if (_0x500f20 !== "kw") {
      throw new Error(`${_0x25da94.PARAM_ERROR}: 星海后端主域仅接入kw(wy签名URL本机403疑绑定后端出口IP，需家庭宽带自验后再开)`);
    }
    if (String(_0x4e318c || "128k").toLowerCase() !== "128k") {
      throw new Error(`${_0x25da94.NOT_FOUND}: 星海后端仅支持kw 128k，高音质跳过`);
    }
    const _0x10ce65 = _0x4fd445 ?? _0x560826(_0xbb7686) ?? "1";
    const _0x957dac = {
      source: "kw",
      name: _0xbb7686?.name || "",
      singer: _0xbb7686?.singer || "",
      songmid: _0x10ce65,
      interval: _0xbb7686?.interval || _0xbb7686?.duration || "",
      albumName: _0xbb7686?.albumName || _0xbb7686?.album || "",
      quality: "128k"
    };
    const _0x232f51 = Object.keys(_0x957dac).map(_0x3bfb11 => `${encodeURIComponent(_0x3bfb11)}=${encodeURIComponent(_0x957dac[_0x3bfb11])}`).join("&");
    const _0x1f9d1c = await _0x33bff6(`${_0x4eff53}?${_0x232f51}`, {
      method: "GET",
      headers: {
        "X-Token": _0x1a51ea(),
        "X-Client": "lx-aggregate/11.7",
        "User-Agent": "LX-Music-Mobile"
      },
      timeout: _0x3f608e.parse
    });
    const _0x5619a7 = _0x1f9d1c.body;
    if (!_0x5619a7 || typeof _0x5619a7 !== "object") {
      throw new Error(`${_0x25da94.SERVER_ERROR}: 星海后端返回无效`);
    }
    if (Number(_0x5619a7.code) !== 200 || !_0x5619a7.url) {
      throw new Error(_0x5619a7.msg || `${_0x25da94.NOT_FOUND}: 星海后端无可用链接`);
    }
    return _0x5619a7.url;
  }
  async function _0x5510c3(_0x11dc0b, _0x33baca, _0x3e98f5, _0x48334c) {
    if (!_0x53926b || !_0xd88951) {
      throw new Error(`${_0x25da94.CONFIG_ERROR}: Huibq未配置`);
    }
    const _0x18f83e = _0x48334c?.hash ?? _0x48334c?.songmid ?? _0x33baca;
    if (!_0x18f83e) {
      throw new Error(`${_0x25da94.PARAM_ERROR}: Huibq缺少ID`);
    }
    const _0x20cc94 = _0x5c6893(_0x3e98f5, ["128k", "320k"]);
    const _0x39d1f5 = `${_0x53926b}/url/${_0x11dc0b}/${encodeURIComponent(_0x18f83e)}/${encodeURIComponent(_0x20cc94)}`;
    const _0x5457f6 = await _0x33bff6(_0x39d1f5, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "User-Agent": _0xf80141(),
        "X-Request-Key": _0xd88951
      },
      timeout: _0x3f608e.parse
    });
    const _0x3b1a27 = _0x5457f6.body;
    if (!_0x3b1a27 || typeof _0x3b1a27 !== "object" || Number.isNaN(Number(_0x3b1a27.code))) {
      throw new Error(`${_0x25da94.SERVER_ERROR}: Huibq返回无效`);
    }
    if (Number(_0x3b1a27.code) !== 0 || !_0x3b1a27.url) {
      throw new Error(_0x3b1a27.msg || `${_0x25da94.NOT_FOUND}: Huibq未返回URL`);
    }
    return _0x3b1a27.url;
  }
  async function _0x11c580(_0x3a09b3, _0x35dfcc, _0x18df93, _0x3ab8a2) {
    if (!_0xd6418a) {
      throw new Error(`${_0x25da94.CONFIG_ERROR}: 聆川未配置`);
    }
    const _0x3921b7 = _0x3ab8a2?.hash ?? _0x3ab8a2?.songmid;
    if (!_0x3921b7) {
      throw new Error(`${_0x25da94.PARAM_ERROR}: 聆川缺少hash/songmid`);
    }
    const _0x3bccb8 = _0x5c6893(_0x18df93, ["320k", "128k"]);
    const _0x408811 = `${_0xd6418a}/url?source=${encodeURIComponent(_0x3a09b3)}&songId=${encodeURIComponent(_0x3921b7)}&quality=${encodeURIComponent(_0x3bccb8)}`;
    const _0x5af780 = await _0x33bff6(_0x408811, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "User-Agent": _0xf80141()
      },
      follow_max: 5,
      timeout: _0x3f608e.parse
    });
    const _0x8dc6c9 = _0x5af780.body;
    if (!_0x8dc6c9 || typeof _0x8dc6c9 !== "object" || Number.isNaN(Number(_0x8dc6c9.code))) {
      throw new Error(`${_0x25da94.SERVER_ERROR}: 聆川返回无效`);
    }
    if (Number(_0x8dc6c9.code) !== 200 || !_0x8dc6c9.url) {
      throw new Error(_0x8dc6c9.message || `${_0x25da94.NOT_FOUND}: 聆川未返回URL`);
    }
    return _0x8dc6c9.url;
  }
  async function _0x3e3351(_0x1985fb, _0x4d43e1) {
    const _0x3bbd14 = _0x11abbe(_0x1985fb);
    if (!_0x3bbd14) {
      throw new Error(`${_0x25da94.PARAM_ERROR}: 溯音QQ缺少songmid/id`);
    }
    const _0x533a18 = _0x54ac49(_0x4d43e1);
    const _0x50e2cc = _0x5bf4a7[_0x533a18] || _0x5bf4a7["128k"];
    const _0x44f564 = [_0x50e2cc, 4, 5, 7].filter((_0x32a82f, _0x4d4149, _0x1c3dcc) => _0x1c3dcc.indexOf(_0x32a82f) === _0x4d4149 && _0x32a82f >= _0x50e2cc).sort((_0x56bd76, _0x4fdfdb) => _0x56bd76 - _0x4fdfdb);
    let _0x11418f = null;
    for (const _0x2be768 of _0x44f564) {
      try {
        const _0x54aa95 = {
          key: _0x47c2cb,
          type: "json",
          br: _0x2be768,
          n: 1
        };
        if (_0x3bbd14.type === "mid") {
          _0x54aa95.mid = _0x3bbd14.value;
        } else {
          _0x54aa95.songid = _0x3bbd14.value;
        }
        const _0x4cff0a = await _0x5101db(_0x2cd9bd, _0x54aa95, "parse");
        if (_0x4cff0a?.music) {
          return _0x4cff0a.music;
        }
        if (_0x4cff0a?.url) {
          return _0x4cff0a.url;
        }
        if (_0x4cff0a?.message) {
          const _0x15b1de = String(_0x4cff0a.message).match(/音频链接[：:](.+?)(?:\n|$)/);
          if (_0x15b1de && _0x15b1de[1]) {
            return _0x15b1de[1].trim();
          }
        }
        throw new Error(`${_0x25da94.NOT_FOUND}: 溯音QQ未找到音频链接`);
      } catch (_0x541f0c) {
        _0x11418f = _0x541f0c;
      }
    }
    throw _0x11418f || new Error(`${_0x25da94.NOT_FOUND}: 溯音QQ全部音质尝试失败`);
  }
  async function _0x3ea2ce(_0x3ff47d) {
    const _0x4043f9 = _0x3ff47d?.songmid || _0x3ff47d?.id;
    if (!_0x4043f9) {
      throw new Error(`${_0x25da94.PARAM_ERROR}: 溯音163缺少songmid/id`);
    }
    const _0x1ef936 = await _0x5101db(_0x52912c, {
      id: _0x4043f9
    }, "parse");
    if (_0x1ef936?.code === 0 && _0x1ef936?.data) {
      const _0x47a74f = Array.isArray(_0x1ef936.data) ? _0x1ef936.data[0] : _0x1ef936.data;
      if (_0x47a74f?.url) {
        return _0x47a74f.url;
      }
    }
    throw new Error(`${_0x25da94.NOT_FOUND}: 溯音163获取失败`);
  }
  async function _0x1dd528(_0x2e11a8, _0x3cee21, _0x526c8a = null) {
    const _0x5908fe = await _0x5101db(_0x265382, {
      msg: _0x2e11a8,
      n: 1,
      br: _0x3cee21
    }, "parse");
    if (_0x5908fe?.data?.url) {
      if (_0x526c8a && !_0x15e4f7(_0x5908fe, _0x526c8a)) {
        throw new Error(`${_0x25da94.MISMATCH}: 溯音酷我歌曲信息不匹配`);
      }
      return _0x5908fe.data.url;
    }
    if (_0x5908fe?.message) {
      const _0x1f1297 = String(_0x5908fe.message).match(/音乐链接[：:](\S+)/);
      if (_0x1f1297 && _0x1f1297[1]) {
        if (_0x526c8a) {
          const _0x266b37 = _0x176e3a(_0x5908fe.message);
          if (_0x266b37 && !_0x15e4f7(_0x266b37, _0x526c8a)) {
            throw new Error(`${_0x25da94.MISMATCH}: 溯音酷我歌曲信息不匹配`);
          }
        }
        return _0x1f1297[1];
      }
    }
    throw new Error(`${_0x25da94.NOT_FOUND}: 溯音酷我未找到链接`);
  }
  async function _0xda4a1e(_0x1e9eb6, _0x521cd9) {
    if (!_0x1e9eb6?.name) {
      throw new Error(`${_0x25da94.PARAM_ERROR}: 溯音酷我需要歌曲名`);
    }
    const _0x55ef25 = _0x5ed11a("kw", _0x1e9eb6, _0x521cd9);
    const _0x24c468 = _0x2a064f(_0x55ef25);
    if (_0x24c468 && _0x24c468.url) {
      return _0x24c468.url;
    }
    const _0x10ac71 = _0x5c6893(_0x521cd9, ["flac", "320k", "128k"]);
    const _0x479488 = _0x639ad6[_0x10ac71] || 1;
    const _0x59a8fb = _0x418a37(_0x1e9eb6);
    let _0x5df648 = null;
    for (const _0x2c1dd9 of _0x59a8fb) {
      try {
        const _0x373a62 = await _0x1dd528(_0x2c1dd9.keyword, _0x479488, _0x2c1dd9.strict ? _0x1e9eb6 : null);
        if (_0x373a62) {
          if (!(await _0x5ab0e6(_0x373a62, 2500))) {
            throw new Error(`${_0x25da94.NOT_FOUND}: 溯音酷我签名URL已过期(CDN 410)，不可播`);
          }
          _0x31ab04(_0x55ef25, _0x373a62, _0x10ac71);
          return _0x373a62;
        }
      } catch (_0x26ed9f) {
        _0x5df648 = _0x26ed9f;
      }
    }
    throw _0x5df648 || new Error(`${_0x25da94.NOT_FOUND}: 溯音酷我失败`);
  }
  async function _0x1a1b39(_0x18ac88) {
    if (!_0x18ac88?.name) {
      throw new Error(`${_0x25da94.PARAM_ERROR}: 溯音咪咕需要歌曲名`);
    }
    const _0x9c828a = _0x5ed11a("mg", _0x18ac88);
    const _0x5f4372 = _0x2a064f(_0x9c828a);
    if (_0x5f4372 && _0x5f4372.url) {
      return _0x5f4372.url;
    }
    const _0xa3a9a3 = _0x418a37(_0x18ac88);
    let _0x446b10 = null;
    for (const _0x5a0eb4 of _0xa3a9a3) {
      try {
        const _0x4ec179 = await _0x5101db(_0x58b4f2, {
          gm: _0x5a0eb4.keyword,
          n: 1,
          num: 1,
          type: "json"
        }, "parse");
        if (_0x4ec179?.code === 200 && _0x4ec179?.musicInfo) {
          if (_0x5a0eb4.strict && !_0x15e4f7(_0x4ec179, _0x18ac88)) {
            throw new Error(`${_0x25da94.MISMATCH}: 溯音咪咕歌曲信息不匹配`);
          }
          _0x31ab04(_0x9c828a, _0x4ec179.musicInfo, "128k");
          return _0x4ec179.musicInfo;
        }
      } catch (_0x1c607e) {
        _0x446b10 = _0x1c607e;
      }
    }
    throw _0x446b10 || new Error(`${_0x25da94.NOT_FOUND}: 溯音咪咕失败`);
  }
  async function _0x296180(_0x265e19, _0x1ea02e, _0x5e3054, _0x35e407) {
    switch (_0x265e19) {
      case "tx":
        return _0x3e3351(_0x35e407, _0x5e3054);
      case "wy":
        return _0x3ea2ce(_0x35e407);
      case "kw":
        return _0xda4a1e(_0x35e407, _0x5e3054);
      case "mg":
        return _0x1a1b39(_0x35e407);
      default:
        throw new Error(`${_0x25da94.PARAM_ERROR}: 溯音不支持该平台`);
    }
  }
  async function _0x54d0fd(_0x3e80c5, _0x22a27d, _0x566e45, _0x158d12) {
    if (_0x3e80c5 !== "kw") {
      throw new Error(`${_0x25da94.PARAM_ERROR}: 长青今日仅kw恢复(其余平台仍403/401/404)`);
    }
    const _0x224aba = _0x2eace9(_0x3e80c5, _0x158d12);
    if (!_0x224aba) {
      throw new Error(`${_0x25da94.PARAM_ERROR}: 长青缺少kw rid`);
    }
    const _0x4d4ac0 = _0x14a701.kw.replace("{id}", encodeURIComponent(String(_0x224aba))).replace("{level}", encodeURIComponent("standard"));
    const _0x5f31b9 = await _0x33bff6(_0x4d4ac0, {
      method: "GET",
      headers: {
        "User-Agent": _0xf80141(),
        Range: "bytes=0-1023"
      },
      timeout: _0x3f608e.parse,
      follow_max: 5
    });
    const _0x486be8 = _0x5f31b9.url || _0x4d4ac0;
    if (!_0x5919be.test(_0x486be8) || /kw\.php/.test(_0x486be8)) {
      throw new Error(`${_0x25da94.NOT_FOUND}: 长青kw未跟随到音频直链`);
    }
    return _0x486be8;
  }
  async function _0x580069(_0x19bf37, _0x5e3754, _0x10a04b, _0x1815cd) {
    if (_0x19bf37 !== "kw") {
      throw new Error(`${_0x25da94.PARAM_ERROR}: 念心今日仅kw恢复(其余平台仍404)`);
    }
    const _0x154fd6 = _0x2eace9(_0x19bf37, _0x1815cd);
    if (!_0x154fd6) {
      throw new Error(`${_0x25da94.PARAM_ERROR}: 念心缺少kw rid`);
    }
    const _0x1e031c = _0x2c8f0b.kw.replace("{id}", encodeURIComponent(String(_0x154fd6))).replace("{level}", encodeURIComponent("standard"));
    const _0x3579dc = await _0x33bff6(_0x1e031c, {
      method: "GET",
      headers: {
        "User-Agent": _0xf80141(),
        Range: "bytes=0-1023"
      },
      timeout: _0x3f608e.parse,
      follow_max: 5
    });
    const _0x86b67c = _0x3579dc.url || _0x1e031c;
    if (!_0x5919be.test(_0x86b67c) || /nxinxz\.com/.test(_0x86b67c)) {
      throw new Error(`${_0x25da94.NOT_FOUND}: 念心kw未跟随到音频直链`);
    }
    return _0x86b67c;
  }
  function _0x2eace9(_0x1a3bd8, _0x3ef649) {
    if (_0x1a3bd8 === "kg") {
      return _0x3ef649?.hash || _0x3ef649?.songmid || _0x3ef649?.id || _0x3ef649?.rid || _0x3ef649?.mid || null;
    }
    if (_0x1a3bd8 === "tx") {
      const _0x49d115 = _0x11abbe(_0x3ef649);
      if (_0x49d115?.value) {
        return _0x49d115.value;
      }
    }
    return _0x3ef649?.songmid || _0x3ef649?.id || _0x3ef649?.songId || _0x3ef649?.rid || _0x3ef649?.hash || null;
  }
  const _0x170f15 = {
    gdWy: {
      id: "gdWy",
      name: "GD Studio(网易)",
      fn: _0x58f6c5,
      maxQuality: "flac"
    },
    wyOuter: {
      id: "wyOuter",
      name: "网易云官方",
      fn: _0x57602e,
      maxQuality: "128k"
    },
    kuwoOfficial: {
      id: "kuwoOfficial",
      name: "酷我官方直连",
      fn: _0x46ffa4,
      maxQuality: "128k"
    },
    ikun: {
      id: "ikun",
      name: "ikun",
      fn: _0x445840,
      maxQuality: "flac"
    },
    xinghaiBackup: {
      id: "xinghaiBackup",
      name: "星海备",
      fn: _0x31264e,
      maxQuality: "128k"
    },
    xinghaiBackend: {
      id: "xinghaiBackend",
      name: "星海后端",
      fn: _0x597711,
      maxQuality: "128k"
    },
    huibq: {
      id: "huibq",
      name: "Huibq",
      fn: _0x5510c3,
      maxQuality: "320k"
    },
    lingchuan: {
      id: "lingchuan",
      name: "聆川",
      fn: _0x11c580,
      maxQuality: "320k"
    },
    suyinQQ: {
      id: "suyinQQ",
      name: "溯音QQ",
      fn: (_0x4ebb37, _0x1dcf4e, _0x3d069f, _0x32ae68) => _0x296180("tx", _0x1dcf4e, _0x3d069f, _0x32ae68),
      maxQuality: "flac"
    },
    suyin163: {
      id: "suyin163",
      name: "溯音163",
      fn: (_0x5382bb, _0x1744f2, _0x2da131, _0x2bf795) => _0x296180("wy", _0x1744f2, _0x2da131, _0x2bf795),
      maxQuality: "128k"
    },
    suyinKuwo: {
      id: "suyinKuwo",
      name: "溯音酷我",
      fn: (_0x516691, _0x35f569, _0x9064a9, _0xce90bf) => _0xda4a1e(_0xce90bf, _0x9064a9),
      maxQuality: "flac"
    },
    suyinMigu: {
      id: "suyinMigu",
      name: "溯音咪咕",
      fn: (_0x334c2e, _0x17423b, _0x39ea38, _0x3715f0) => _0x296180("mg", _0x17423b, _0x39ea38, _0x3715f0),
      maxQuality: "flac"
    },
    changqingVip: {
      id: "changqingVip",
      name: "长青kw",
      fn: _0x54d0fd,
      maxQuality: "128k"
    },
    nianxinVip: {
      id: "nianxinVip",
      name: "念心kw",
      fn: _0x580069,
      maxQuality: "128k"
    }
  };
  function _0x2c0257(_0x3488ab, _0x17581b) {
    const _0x1f41bd = [];
    const _0x1071a8 = _0x2e5467;
    const _0x3c854e = String(_0x17581b || "128k").toLowerCase();
    const _0x21d214 = _0x1da830 => _0x17c93b(_0x1da830.maxQuality) >= _0x17c93b(_0x3c854e);
    const _0x3ce49f = _0x1c1b3f => {
      if (_0x1c1b3f && _0x21d214(_0x1c1b3f)) {
        _0x1f41bd.push(_0x1c1b3f);
      }
    };
    if (_0x3488ab === "kw") {
      if (_0x1071a8.suyinKuwo) {
        _0x3ce49f(_0x170f15.suyinKuwo);
      }
      if (_0x1071a8.xinghaiBackend) {
        _0x3ce49f(_0x170f15.xinghaiBackend);
      }
      if (_0x1071a8.kuwoOfficial) {
        _0x3ce49f(_0x170f15.kuwoOfficial);
      }
      if (_0x1071a8.changqingVip) {
        _0x3ce49f(_0x170f15.changqingVip);
      }
      if (_0x1071a8.nianxinVip) {
        _0x3ce49f(_0x170f15.nianxinVip);
      }
      if (_0x1071a8.ikun) {
        _0x3ce49f(_0x170f15.ikun);
      }
    }
    if (_0x3488ab === "wy") {
      if (_0x1071a8.gdWy && (_0x3c854e === "flac" || _0x3c854e === "flac24bit" || _0x3c854e === "320k" || _0x3c854e === "hires")) {
        _0x3ce49f(_0x170f15.gdWy);
      }
      if (_0x1071a8.suyin163) {
        _0x3ce49f(_0x170f15.suyin163);
      }
      if (_0x1071a8.wyOuter) {
        _0x3ce49f(_0x170f15.wyOuter);
      }
      if (_0x1071a8.ikun) {
        _0x3ce49f(_0x170f15.ikun);
      }
    }
    if (_0x1071a8.suyinKuwo && _0x3488ab !== "kw") {
      _0x3ce49f(_0x170f15.suyinKuwo);
    }
    if (_0x1071a8.suyinQQ && _0x3488ab === "tx") {
      _0x3ce49f(_0x170f15.suyinQQ);
    }
    if (_0x1071a8.suyinMigu && _0x3488ab === "mg") {
      _0x3ce49f(_0x170f15.suyinMigu);
    }
    if (_0x1071a8.xinghaiBackup && _0x3488ab !== "kg") {
      _0x3ce49f(_0x170f15.xinghaiBackup);
    }
    if (_0x1071a8.huibq) {
      _0x3ce49f(_0x170f15.huibq);
    }
    if (_0x1071a8.lingchuan) {
      _0x3ce49f(_0x170f15.lingchuan);
    }
    return _0x1f41bd;
  }
  function _0x41770a(_0x22137c) {
    return _0x22137c.slice().sort((_0x1b5b0b, _0x1f7c85) => {
      const _0x52528e = _0x3a862f(_0x1b5b0b.id);
      const _0x254a9a = _0x3a862f(_0x1f7c85.id);
      const _0x71942 = _0x254a9a.successRate - _0x52528e.successRate;
      if (Math.abs(_0x71942) > 0.05) {
        return _0x71942;
      }
      return _0x52528e.avgTime - _0x254a9a.avgTime;
    });
  }
  function _0xa8547d(_0x218a40) {
    return new Promise((_0x542947, _0x2026ad) => {
      let _0x2f2423 = _0x218a40.length;
      let _0x16f529 = null;
      for (const _0x51ddc1 of _0x218a40) {
        Promise.resolve(_0x51ddc1).then(_0x542947, _0x10ccec => {
          _0x16f529 = _0x10ccec;
          if (--_0x2f2423 === 0) {
            _0x2026ad(_0x16f529);
          }
        });
      }
    });
  }
  async function _0x4a92c4(_0x359ced, _0xc523a, _0xbd8d84, _0x1cb772) {
    if (!_0x2b406b(_0x359ced.id)) {
      throw new Error(`${_0x25da94.RATE_LIMIT}: 音源[${_0x359ced.name}]已熔断`);
    }
    const _0x33a883 = Date.now();
    try {
      const _0x5362ce = await _0x359ced.fn(_0xc523a, _0x560826(_0xbd8d84), _0x1cb772, _0xbd8d84);
      _0x5b8eb8(_0x359ced.id, Date.now() - _0x33a883);
      const _0x203af1 = _0x47ff2e(_0x5362ce, _0x359ced.name);
      _0x3bf8c5(`[${_0x359ced.name}] 解析成功: ${_0xbd8d84?.name || ""} 音质[${_0x1cb772 || "128k"}]`);
      return _0x203af1;
    } catch (_0x317349) {
      _0x30f459(_0x359ced.id);
      throw _0x317349;
    }
  }
  async function _0x2debf0(_0x39421b, _0x22353c, _0x44a1a1, _0x1cf283) {
    if (_0x39421b.length === 1) {
      return _0x4a92c4(_0x39421b[0], _0x22353c, _0x44a1a1, _0x1cf283);
    }
    const _0x1a0998 = _0x39421b.slice(0, 3);
    const _0x7ac91c = _0x39421b.slice(3);
    const _0x2e6773 = [];
    let _0x59e3e6;
    const _0x15b5ee = new Promise((_0x1ae485, _0x35be8c) => {
      _0x59e3e6 = setTimeout(() => _0x35be8c(new Error(`RACE_TIMEOUT:${_0x156615}ms整体超时`)), _0x156615);
    });
    try {
      const _0x378956 = await Promise.race([_0xa8547d(_0x1a0998.map(_0x530d01 => _0x4a92c4(_0x530d01, _0x22353c, _0x44a1a1, _0x1cf283))), _0x15b5ee]);
      clearTimeout(_0x59e3e6);
      return _0x378956;
    } catch (_0x42dfe9) {
      _0x2e6773.push(_0x42dfe9.message);
    }
    for (const _0x5b99b4 of _0x7ac91c) {
      try {
        return await _0x4a92c4(_0x5b99b4, _0x22353c, _0x44a1a1, _0x1cf283);
      } catch (_0x43e7dc) {
        _0x2e6773.push(`${_0x5b99b4.name}: ${_0x43e7dc.message}`);
      }
    }
    throw new Error(_0x2e6773.join("; "));
  }
  function _0x2f79af(_0x5e026a) {
    const _0x115c36 = String(_0x5e026a || "flac").toLowerCase();
    if (_0x36fcfe) {
      const _0x56c896 = [_0x115c36];
      const _0x36ae9b = _0x2f3405.indexOf(_0x115c36);
      if (_0x36ae9b >= 0) {
        for (let _0x56d9ca = _0x36ae9b + 1; _0x56d9ca < _0x2f3405.length && _0x56c896.length < 3; _0x56d9ca++) {
          _0x56c896.push(_0x2f3405[_0x56d9ca]);
        }
      } else {
        for (const _0x2ae613 of ["flac", "320k", "128k"]) {
          if (!_0x56c896.includes(_0x2ae613) && _0x56c896.length < 3) {
            _0x56c896.push(_0x2ae613);
          }
        }
      }
      return _0x56c896;
    }
    const _0x56c074 = String(_0x5e026a || "128k").toLowerCase();
    const _0x2afa64 = _0x2f3405.indexOf(_0x56c074);
    const _0x17035c = _0x2afa64 >= 0 ? _0x2afa64 : _0x2f3405.length - 1;
    const _0x2226e4 = [];
    for (let _0x411c70 = _0x17035c; _0x411c70 < _0x2f3405.length; _0x411c70++) {
      _0x2226e4.push(_0x2f3405[_0x411c70]);
    }
    if (!_0x2226e4.includes(_0x56c074)) {
      _0x2226e4.unshift(_0x56c074);
    }
    return _0x2226e4;
  }
  async function _0x1c029d(_0x2da842, _0x2cbed3, _0x36112c) {
    if (!_0x2da842 || typeof _0x2da842 !== "string" || !_0x2406e6[_0x2da842]) {
      throw new Error(`${_0x25da94.PARAM_ERROR}: 无效的平台参数`);
    }
    if (!_0x2cbed3 || typeof _0x2cbed3 !== "object") {
      throw new Error(`${_0x25da94.PARAM_ERROR}: 无效的歌曲信息`);
    }
    const _0x119c3d = _0x5ed11a(_0x2da842, _0x2cbed3, _0x36112c);
    const _0x287e84 = _0x2a064f(_0x119c3d);
    if (_0x287e84 && _0x287e84.url) {
      return _0x287e84.url;
    }
    const _0x2f8f81 = _0x5ed11a(`fail_${_0x2da842}`, _0x2cbed3, _0x36112c);
    if (_0x343efd.get(_0x2f8f81)) {
      throw new Error(`${_0x25da94.NOT_FOUND}: 该请求5分钟内已知失败，跳过`);
    }
    const _0xf5e36b = [];
    const _0x34872f = _0x2f79af(_0x36112c || (_0x36fcfe ? "flac" : "128k"));
    for (const _0xddfba2 of _0x34872f) {
      const _0x3ad026 = _0x5c6893(_0xddfba2, _0x2406e6[_0x2da842]);
      const _0x38e671 = _0x41770a(_0x2c0257(_0x2da842, _0x3ad026));
      if (!_0x38e671.length) {
        _0xf5e36b.push(`[${_0xddfba2}] 无可用音源`);
        continue;
      }
      try {
        const _0x1fe7da = await _0x2debf0(_0x38e671, _0x2da842, _0x2cbed3, _0x3ad026);
        _0x31ab04(_0x119c3d, _0x1fe7da, _0x3ad026);
        return _0x1fe7da;
      } catch (_0x24c431) {
        _0xf5e36b.push(`[${_0xddfba2}] ${_0x24c431.message}`);
      }
    }
    if (_0x42157d.hasExpired(_0x119c3d)) {
      const _0x571374 = _0x42157d.getExpired(_0x119c3d);
      if (_0x571374 && _0x571374.url) {
        if (_0x17c93b(_0x571374.quality || "128k") >= _0x17c93b(_0x36112c)) {
          _0x2e1536(`全部音源失败，返回过期缓存兜底(缓存音质${_0x571374.quality}, 请求${_0x36112c})`);
          return _0x571374.url;
        }
        _0x2e1536(`过期缓存音质(${_0x571374.quality})低于请求(${_0x36112c})，不兜底`);
      }
    }
    _0x546b2a(_0x2f8f81);
    throw new Error(`${_0x25da94.NOT_FOUND}: 所有源均失败 [${_0xf5e36b.join(" | ")}]`);
  }
  const _0x5791a0 = {};
  const _0x528699 = {
    wy: "网易云音乐",
    tx: "QQ音乐",
    kw: "酷我音乐",
    kg: "酷狗音乐",
    mg: "咪咕音乐"
  };
  Object.keys(_0x2406e6).forEach(_0x4fb429 => {
    _0x5791a0[_0x4fb429] = {
      name: _0x528699[_0x4fb429],
      type: "music",
      actions: ["musicUrl"],
      qualitys: _0x25706c[_0x4fb429] || ["128k"]
    };
  });
  const _0x12bf70 = ({
    action: _0x5bef12,
    source: _0x1829d3,
    info: _0x4fe1e1
  }) => {
    if (_0x5bef12 !== "musicUrl") {
      return Promise.reject(new Error(`${_0x25da94.PARAM_ERROR}: action not support`));
    }
    if (!_0x4fe1e1?.musicInfo) {
      return Promise.reject(new Error(`${_0x25da94.PARAM_ERROR}: 请求参数不完整`));
    }
    return _0x1c029d(_0x1829d3, _0x4fe1e1.musicInfo, _0x4fe1e1.type || (_0x36fcfe ? "flac" : "128k")).catch(_0x5ba61a => Promise.reject(_0x5ba61a));
  };
  const _0x363f08 = _0x5791a0;
  _0x3bf8c5(`豆包定制聚合音源 v11.11 已加载，上报 ${Object.keys(_0x5791a0).length} 个音源；溯音酷我128k恢复·kw五路兜底满编；探测歌曲池轮换(晴天/海阔天空/稻香)防风控；v11.10双音质分域探测/音质校验/音质优先均保留`);
  _0xa65238();
  return {
    config: _0x363f08,
    handler: _0x12bf70
  };
});
const __S2 = __loadSource("栖弦Dev", () => {
  const {
    EVENT_NAMES: _0x33184d,
    request: _0x29d314,
    on: _0x5c7d83,
    send: _0x5beed9
  } = globalThis.lx;
  const _0x14f95e = "199c87dfb00e56ff8fd604c8adadafcece8f08d490a327ba78067bc1a3736663";
  const _0x11a977 = "ed34917b6e3ca97d609a82e73c82599c176a07a4bcad5f5f7ab4ee95b3fa90ba";
  const _0xa6236c = "6C1F-53W0-GRKI-EVFG";
  const _0x4dde6d = "mwu4zgfLyMiYmMzIzdm5mZiYnZbLzwm4";
  const _0x37104c = "60b0413e3e00aecbd56257f60e803e02";
  const _0x33711b = "IKM-P18300001-HBtJk8EzMwCBW1v6-t4";
  const _0xe4c1b5 = "IKM-P79900001-787LKHVGzFxOQFIc-vM";
  const _0x23b41e = 1200000;
  const _0x507c60 = 300;
  const _0x478a5d = 5;
  const _0x32d36f = 6;
  const _0x2aeb9e = 120000;
  const _0x2c391a = 0.99;
  const _0x7277f5 = 200;
  const _0x4dd704 = 3;
  const _0x5d87ff = 1800000;
  const _0x1f3f4c = "320k";
  const _0x46ac91 = ["master", "jymaster", "hires", "flac24bit", "flac", "atmos", "atmos_plus", "sky", "jyeffect"];
  const _0x27c636 = 8000;
  const _0x42d9ca = 10000;
  const _0x37e541 = 5000;
  const _0x39db40 = false;
  const _0x2e4c6a = false;
  const _0x43ffee = true;
  const _0x5d58e4 = true;
  const _0x443455 = true;
  const _0xfdd4ca = 0;
  const _0x308b98 = {
    tx: true,
    wy: true,
    kg: true,
    mg: true
  };
  const _0x1b5d15 = 500;
  const _0xd7f7ca = {
    tx: true,
    kg: true,
    kw: true,
    mg: true
  };
  const _0xa75eb0 = 500;
  const _0x36c4e2 = {
    wy: true,
    kg: true,
    kw: true,
    mg: true
  };
  const _0x44b233 = 500;
  const _0x5524e5 = true;
  const _0x396e6b = {
    hires: [{
      re: /\/歌曲下载\/flac\//i,
      to: "/歌曲下载/flac_24bit/",
      ext: ".flac"
    }, {
      re: /\/标清高清\/MP3_(128|320)_16_Stero\//i,
      to: "/歌曲下载/flac_24bit/",
      ext: ".flac"
    }, {
      re: /\/歌曲下载\/MP3_(128|320)_16_Stero\//i,
      to: "/歌曲下载/flac_24bit/",
      ext: ".flac"
    }],
    flac24bit: [{
      re: /\/歌曲下载\/flac\//i,
      to: "/歌曲下载/flac_24bit/",
      ext: ".flac"
    }, {
      re: /\/标清高清\/MP3_(128|320)_16_Stero\//i,
      to: "/歌曲下载/flac_24bit/",
      ext: ".flac"
    }, {
      re: /\/歌曲下载\/MP3_(128|320)_16_Stero\//i,
      to: "/歌曲下载/flac_24bit/",
      ext: ".flac"
    }],
    flac: [{
      re: /\/歌曲下载\/flac_24bit\//i,
      to: "/歌曲下载/flac/",
      ext: ".flac"
    }, {
      re: /\/标清高清\/MP3_(128|320)_16_Stero\//i,
      to: "/歌曲下载/flac/",
      ext: ".flac"
    }, {
      re: /\/歌曲下载\/MP3_(128|320)_16_Stero\//i,
      to: "/歌曲下载/flac/",
      ext: ".flac"
    }],
    "320k": [{
      re: /\/歌曲下载\/flac_24bit\//i,
      to: "/标清高清/MP3_320_16_Stero/",
      ext: ".mp3"
    }, {
      re: /\/歌曲下载\/flac\//i,
      to: "/标清高清/MP3_320_16_Stero/",
      ext: ".mp3"
    }, {
      re: /\/标清高清\/MP3_128_16_Stero\//i,
      to: "/标清高清/MP3_320_16_Stero/",
      ext: ".mp3"
    }, {
      re: /\/歌曲下载\/MP3_(128|320)_16_Stero\//i,
      to: "/歌曲下载/MP3_320_16_Stero/",
      ext: ".mp3"
    }],
    "128k": [{
      re: /\/歌曲下载\/flac_24bit\//i,
      to: "/标清高清/MP3_128_16_Stero/",
      ext: ".mp3"
    }, {
      re: /\/歌曲下载\/flac\//i,
      to: "/标清高清/MP3_128_16_Stero/",
      ext: ".mp3"
    }, {
      re: /\/标清高清\/MP3_320_16_Stero\//i,
      to: "/标清高清/MP3_128_16_Stero/",
      ext: ".mp3"
    }, {
      re: /\/歌曲下载\/MP3_(128|320)_16_Stero\//i,
      to: "/歌曲下载/MP3_128_16_Stero/",
      ext: ".mp3"
    }],
    master: [],
    atmos: [],
    atmos_plus: []
  };
  const _0x5f00c6 = {
    tx: ["tx_cy", "tx_ly", "tx_ly2", "tx_yx", "tx_ht", "tx_ikun1", "tx_nki", "tx_tang", "tx_xhs", "tx_hyw", "tx_ikun2", "tx_zddyr", "tx_anime", "tx_lzm"],
    wy: ["wy_cy", "wy_ikun", "wy_ikun1", "wy_nx", "wy_hyw", "wy_ht", "wy_ht2", "wy_ht3", "wy_zddyr", "wy_qgg", "wy_nanorocky", "wy_bugpk", "wy_xt", "wy_xtv2", "wy_ikun2", "wy_gdstudio", "wy_anime", "wy_cy2", "wy_lzm", "wy_leiz", "wy_kangqi", "wy_yutang"],
    kg: ["kg_cy", "kg_ht", "kg_zddyr", "kg_hyw", "kg_ikun1", "kg_ikun2", "kg_anime"],
    kw: ["kw_mobi", "kw_car", "kw_zx", "kw_ht", "kw_ikun", "kw_ikun1", "kw_ikun2", "kw_anime"],
    mg: ["mg_sy", "mg_wen", "mg_official", "mg_zddyr"]
  };
  const _0x552bfd = {
    tx: {
      master: ["tx_yx", "tx_ly", "tx_ly2", "tx_ht", "tx_zddyr", "tx_ikun1", "tx_ikun2", "tx_anime"],
      atmos_plus: ["tx_ly", "tx_ly2", "tx_yx", "tx_ht", "tx_ikun1", "tx_ikun2"],
      atmos: ["tx_ly", "tx_ly2", "tx_yx", "tx_ht", "tx_ikun1", "tx_ikun2", "tx_anime", "tx_nki", "tx_tang"],
      jyeffect: ["tx_ly", "tx_ly2"],
      sky: ["tx_ly", "tx_ly2"],
      hires: ["tx_ly", "tx_ly2", "tx_yx", "tx_ikun1", "tx_ikun2", "tx_tang"],
      flac24bit: ["tx_ly", "tx_ly2", "tx_ht", "tx_hyw", "tx_yx", "tx_ikun1", "tx_ikun2", "tx_tang"],
      flac: ["tx_ly", "tx_ly2", "tx_ht", "tx_hyw", "tx_yx", "tx_ikun1", "tx_ikun2", "tx_cy", "tx_tang", "tx_nki", "tx_anime"]
    },
    wy: {
      master: ["wy_ikun", "wy_ikun1", "wy_ht", "wy_ht2", "wy_ht3", "wy_nanorocky", "wy_bugpk", "wy_ikun2", "wy_leiz", "wy_kangqi", "wy_yutang"],
      jymaster: ["wy_ikun", "wy_ikun1", "wy_ht", "wy_ht2", "wy_ht3", "wy_nanorocky", "wy_bugpk", "wy_ikun2", "wy_leiz", "wy_kangqi", "wy_yutang"],
      atmos: ["wy_nx", "wy_ht", "wy_ht2", "wy_ht3", "wy_ikun", "wy_ikun1", "wy_nanorocky", "wy_bugpk", "wy_ikun2", "wy_leiz", "wy_kangqi", "wy_yutang"],
      sky: ["wy_nx", "wy_ht", "wy_ht2", "wy_ht3", "wy_nanorocky", "wy_bugpk", "wy_cy2", "wy_leiz", "wy_kangqi", "wy_yutang"],
      jyeffect: ["wy_nx", "wy_ht", "wy_ht2", "wy_ht3", "wy_nanorocky", "wy_bugpk", "wy_leiz", "wy_kangqi", "wy_yutang"],
      atmos_plus: ["wy_cy", "wy_nx", "wy_ht", "wy_ht2", "wy_ht3", "wy_zddyr", "wy_nanorocky", "wy_bugpk", "wy_ikun", "wy_ikun1", "wy_ikun2", "wy_cy2", "wy_leiz", "wy_kangqi", "wy_yutang"],
      hires: ["wy_cy", "wy_ikun", "wy_ikun1", "wy_nx", "wy_ht", "wy_ht2", "wy_ht3", "wy_hyw", "wy_zddyr", "wy_qgg", "wy_nanorocky", "wy_bugpk", "wy_xt", "wy_xtv2", "wy_ikun2", "wy_leiz", "wy_kangqi", "wy_yutang"],
      flac24bit: ["wy_cy", "wy_ikun", "wy_ikun1", "wy_nx", "wy_ht", "wy_ht2", "wy_ht3", "wy_hyw", "wy_zddyr", "wy_qgg", "wy_nanorocky", "wy_bugpk", "wy_xt", "wy_xtv2", "wy_ikun2", "wy_leiz", "wy_kangqi", "wy_yutang"],
      flac: ["wy_ht", "wy_ht2", "wy_ht3", "wy_nx", "wy_ikun", "wy_ikun1", "wy_cy", "wy_hyw", "wy_zddyr", "wy_qgg", "wy_nanorocky", "wy_bugpk", "wy_xt", "wy_xtv2", "wy_ikun2", "wy_gdstudio", "wy_cy2", "wy_leiz", "wy_kangqi", "wy_yutang"]
    },
    kg: {
      master: ["kg_ht", "kg_zddyr", "kg_ikun1", "kg_ikun2", "kg_anime"],
      hires: ["kg_hyw", "kg_ht", "kg_zddyr", "kg_ikun1", "kg_ikun2"],
      atmos: ["kg_ht", "kg_ikun1", "kg_ikun2"],
      flac24bit: ["kg_hyw", "kg_ht", "kg_zddyr", "kg_ikun1", "kg_ikun2"],
      flac: ["kg_cy", "kg_ht", "kg_zddyr", "kg_hyw", "kg_ikun1", "kg_ikun2", "kg_anime"]
    },
    kw: {
      master: ["kw_zx", "kw_mobi", "kw_ht", "kw_ikun", "kw_ikun1", "kw_ikun2"],
      atmos_plus: ["kw_zx", "kw_mobi", "kw_ht", "kw_ikun", "kw_ikun1", "kw_ikun2"],
      atmos: ["kw_zx", "kw_mobi", "kw_ht", "kw_ikun", "kw_ikun1", "kw_ikun2"],
      hires: ["kw_car", "kw_mobi", "kw_ht", "kw_ikun", "kw_ikun1", "kw_ikun2"],
      flac24bit: ["kw_car", "kw_mobi", "kw_ht", "kw_ikun", "kw_ikun1", "kw_ikun2"],
      flac: ["kw_car", "kw_mobi", "kw_ht", "kw_ikun", "kw_ikun1", "kw_ikun2", "kw_anime"]
    },
    mg: {
      hires: ["mg_wen", "mg_official", "mg_sy", "mg_zddyr"],
      flac24bit: ["mg_wen", "mg_official", "mg_sy", "mg_zddyr"],
      flac: ["mg_wen", "mg_official", "mg_sy", "mg_zddyr"]
    }
  };
  const _0x59ee95 = {
    tx: ["stream.qqmusic.qq.com", "qqmusic.qq.com", "bdycdn.cn", "bdycdn.com", "tc.qq.com", "isure6.ptqqmusic.gitv.tv", "aqqmusic.tc.qq.com", "ws.stream.qqmusic.qq.com", "c.y.qq.com"],
    wy: ["music.126.net", "126.net", "metingapi.nanorocky.top", "kuwo.cn", "kuwo.com", "175.27.166.236"],
    kg: ["kugou.com", "bdycdn.cn", "bdycdn.com", "kuwo.cn", "kuwo.com", "175.27.166.236"],
    kw: ["kuwo.cn", "kuwo.com", "175.27.166.236"],
    mg: ["migu.cn", "freetyst.nf.migu.cn", "kuwo.cn", "kuwo.com", "175.27.166.236"]
  };
  function _0x2381d9(_0x3c9c05, _0x621730) {
    if (!_0x3c9c05 || !_0x621730) {
      return false;
    }
    const _0xab53fd = _0x59ee95[_0x621730];
    if (!_0xab53fd) {
      return true;
    }
    const _0x8cc1e0 = String(_0x3c9c05).toLowerCase();
    for (let _0x56f3a5 = 0; _0x56f3a5 < _0xab53fd.length; _0x56f3a5++) {
      if (_0x8cc1e0.indexOf(_0xab53fd[_0x56f3a5]) >= 0) {
        return true;
      }
    }
    return false;
  }
  function _0x1eb0d3(_0x1f000f, _0x4ef2a1) {
    const _0x265713 = String(_0x1f000f).toLowerCase();
    if (_0x265713.indexOf(".mflac") >= 0 || _0x265713.indexOf("mgg") >= 0) {
      return false;
    }
    const _0x32e50b = _0x46ac91.indexOf(_0x4ef2a1) >= 0;
    if (!_0x32e50b) {
      return true;
    }
    if (_0x4ef2a1 === "atmos" || _0x4ef2a1 === "atmos_plus") {
      if (_0x265713.indexOf(".mp3") >= 0) {
        return false;
      }
      return true;
    }
    if (_0x265713.indexOf(".mp3") >= 0 || _0x265713.indexOf(".m4a") >= 0 || _0x265713.indexOf("m800") >= 0) {
      return false;
    }
    return true;
  }
  function _0x36b250(_0x214a4e) {
    const _0x483d6a = String(_0x214a4e || "").toLowerCase();
    let _0x1dcdab = [];
    if (/music\.163\.com\/song\/media\/outer\/url/i.test(_0x483d6a)) {
      _0x1dcdab.push("网易云外链");
    }
    if (/\/outer\/url/i.test(_0x483d6a) || /\/song\/media\/outer/i.test(_0x483d6a)) {
      _0x1dcdab.push("外链跳转器");
    }
    if (/fcg_pyq_play/i.test(_0x483d6a)) {
      _0x1dcdab.push("非音频网页");
    }
    if (/\/rs02[0-9a-z]+\.mp3/i.test(_0x483d6a)) {
      _0x1dcdab.push("QQ铃声截断(RS02)");
    }
    if (/trial|试听|audition|preview|free.?trial/i.test(_0x483d6a)) {
      _0x1dcdab.push("trial关键词");
    }
    if (/_30\.(mp3|flac|m4a|aac)|30s\.(mp3|flac|m4a|aac)|short\.(mp3|flac|m4a)/i.test(_0x483d6a)) {
      _0x1dcdab.push("30s文件");
    }
    if (/cdn-img\.gitcode\.com/i.test(_0x483d6a)) {
      _0x1dcdab.push("gitcode假试听");
    }
    if (_0x1dcdab.length > 0) {
      return _0x1dcdab.join(", ");
    } else {
      return null;
    }
  }
  function _0x48d290() {
    if (!_0x39db40) {
      return;
    }
    try {
      const _0xa0d16e = Array.prototype.slice.call(arguments);
      console.log.apply(console, _0xa0d16e);
    } catch (_0x549c96) {}
  }
  function _0x3a4bfc(_0x44dad9) {
    return typeof _0x44dad9 === "string" && /^https?:\/\//i.test(_0x44dad9);
  }
  function _0x4214e2(_0x40eceb) {
    return String(_0x40eceb || "").replace(/^https:\/\//i, "http://");
  }
  function _0x194591(_0x41049a) {
    try {
      const _0x203f86 = globalThis.lx && globalThis.lx.utils && globalThis.lx.utils.buffer;
      if (_0x203f86 && _0x203f86.from) {
        return _0x203f86.bufToString(_0x203f86.from(_0x41049a, "utf-8"), "base64");
      }
    } catch (_0x40dfd5) {}
    try {
      if (typeof Buffer !== "undefined") {
        return Buffer.from(_0x41049a, "utf-8").toString("base64");
      }
    } catch (_0x5662b3) {}
    try {
      return btoa(unescape(encodeURIComponent(_0x41049a)));
    } catch (_0x55b4d5) {
      return "";
    }
  }
  function _0x506629(_0x2b7177) {
    if (!_0x2b7177) {
      return 0;
    }
    if (typeof _0x2b7177 === "number") {
      if (_0x2b7177 > 0) {
        return _0x2b7177;
      } else {
        return 0;
      }
    }
    const _0x41b0b0 = String(_0x2b7177).trim().match(/^([\d.]+)\s*([KMGT]?)B?$/i);
    if (!_0x41b0b0) {
      return 0;
    }
    const _0x2f7c49 = parseFloat(_0x41b0b0[1]);
    const _0x135a88 = (_0x41b0b0[2] || "").toUpperCase();
    const _0x567713 = {
      "": 1,
      K: 1024,
      M: 1048576,
      G: 1073741824,
      T: 1099511627776
    }[_0x135a88] || 1;
    return _0x2f7c49 * _0x567713;
  }
  function _0x5f43cf(_0x609046) {
    return (_0x609046 / 1048576).toFixed(1) + "M";
  }
  function _0x4cd23f(_0x5c8795, _0x4eace1) {
    if (!_0x5c8795) {
      return 0;
    }
    const _0x266386 = {
      hires: ["hires", "flac24bit"],
      flac24bit: ["flac24bit", "hires"],
      master: ["master", "flac24bit"],
      atmos: ["atmos", "flac24bit"],
      atmos_plus: ["atmos_plus", "flac24bit"],
      sky: ["sky", "flac24bit"],
      jyeffect: ["jyeffect", "flac24bit"]
    };
    const _0x1929d6 = _0x266386[_0x4eace1] || [_0x4eace1];
    if (_0x5c8795._types) {
      for (let _0x393fd9 = 0; _0x393fd9 < _0x1929d6.length; _0x393fd9++) {
        const _0x5a4848 = _0x1929d6[_0x393fd9];
        if (_0x5c8795._types[_0x5a4848] && _0x5c8795._types[_0x5a4848].size) {
          return _0x506629(_0x5c8795._types[_0x5a4848].size);
        }
      }
    }
    if (Array.isArray(_0x5c8795.types)) {
      for (let _0x119f7b = 0; _0x119f7b < _0x1929d6.length; _0x119f7b++) {
        const _0xacb1fb = _0x1929d6[_0x119f7b];
        for (let _0x5c8509 = 0; _0x5c8509 < _0x5c8795.types.length; _0x5c8509++) {
          if (_0x5c8795.types[_0x5c8509].type === _0xacb1fb) {
            return _0x506629(_0x5c8795.types[_0x5c8509].size);
          }
        }
      }
    }
    return 0;
  }
  async function _0x5ef796(_0x45e0ad) {
    try {
      const _0x6c9ce9 = await _0x22be7(_0x45e0ad, {
        method: "GET",
        headers: {
          Range: "bytes=0-0",
          "User-Agent": "Mozilla/5.0 (Linux; Android 13)"
        },
        timeout: _0x37e541
      });
      const _0xe0348c = _0x6c9ce9.headers || {};
      const _0x5d2bb9 = String(_0xe0348c["content-range"] || "");
      const _0x321649 = _0x5d2bb9.match(/\/(\d+)/);
      let _0x55bed1 = 0;
      if (_0x321649) {
        _0x55bed1 = parseInt(_0x321649[1], 10);
      } else if (_0xe0348c["content-length"]) {
        _0x55bed1 = parseInt(_0xe0348c["content-length"], 10) || 0;
      }
      return {
        size: _0x55bed1
      };
    } catch (_0x132a4c) {
      return {
        size: 0
      };
    }
  }
  function _0x22be7(_0x91244, _0x37ad21) {
    _0x37ad21 = _0x37ad21 || {
      method: "GET"
    };
    return new Promise(function (_0x43b14b, _0x52bf3d) {
      _0x29d314(_0x91244, Object.assign({
        timeout: 12000
      }, _0x37ad21), function (_0x2f9373, _0x488343) {
        if (_0x2f9373) {
          return _0x52bf3d(new Error("请求错误: " + _0x2f9373.message));
        }
        let _0x4e0be0 = _0x488343 && _0x488343.body;
        if (typeof _0x4e0be0 === "string") {
          const _0x2dfd98 = _0x4e0be0.trim();
          if (_0x2dfd98.charAt(0) === "{" || _0x2dfd98.charAt(0) === "[") {
            try {
              _0x4e0be0 = JSON.parse(_0x2dfd98);
            } catch (_0x376e1f) {}
          }
        }
        _0x43b14b({
          statusCode: _0x488343 && _0x488343.statusCode || 0,
          headers: _0x488343 && _0x488343.headers || {},
          body: _0x4e0be0
        });
      });
    });
  }
  async function _0x4fd82a(_0xbf8e39, _0x3312ee, _0x9d9f8f) {
    let _0x13ecdf = _0xbf8e39;
    if (_0x3312ee) {
      const _0x480f78 = Object.keys(_0x3312ee).filter(function (_0x1a2410) {
        return _0x3312ee[_0x1a2410] !== undefined && _0x3312ee[_0x1a2410] !== null;
      }).map(function (_0x15ab25) {
        return encodeURIComponent(_0x15ab25) + "=" + encodeURIComponent(_0x3312ee[_0x15ab25]);
      }).join("&");
      if (_0x480f78) {
        _0x13ecdf += (_0xbf8e39.indexOf("?") >= 0 ? "&" : "?") + _0x480f78;
      }
    }
    const _0x20b41e = {
      method: "GET"
    };
    if (_0x9d9f8f) {
      _0x20b41e.headers = _0x9d9f8f;
    }
    const _0x394630 = await _0x22be7(_0x13ecdf, _0x20b41e);
    if (_0x394630.statusCode >= 400) {
      throw new Error("HTTP " + _0x394630.statusCode);
    }
    return _0x394630.body;
  }
  async function _0x52dfe3(_0x486526, _0x597595, _0x377455) {
    const _0x1650f7 = {
      method: "POST",
      headers: Object.assign({
        "Content-Type": "application/json"
      }, _0x377455 || {}),
      body: JSON.stringify(_0x597595)
    };
    const _0x1eca4f = await _0x22be7(_0x486526, _0x1650f7);
    if (_0x1eca4f.statusCode >= 400) {
      throw new Error("HTTP " + _0x1eca4f.statusCode);
    }
    return _0x1eca4f.body;
  }
  async function _0x4e1a1e(_0x17c98a, _0x38592d, _0x28098f) {
    const _0x3f6bdd = Object.keys(_0x38592d).map(function (_0x13af6d) {
      return encodeURIComponent(_0x13af6d) + "=" + encodeURIComponent(_0x38592d[_0x13af6d]);
    }).join("&");
    const _0x3a3f06 = {
      method: "POST",
      headers: Object.assign({
        "Content-Type": "application/x-www-form-urlencoded"
      }, _0x28098f || {}),
      body: _0x3f6bdd
    };
    const _0x587651 = await _0x22be7(_0x17c98a, _0x3a3f06);
    if (_0x587651.statusCode >= 400) {
      throw new Error("HTTP " + _0x587651.statusCode);
    }
    return _0x587651.body;
  }
  function _0xa11113(_0x2f18db, _0x101e63) {
    for (let _0x418646 = 0; _0x418646 < _0x101e63.length; _0x418646++) {
      const _0x10537f = _0x101e63[_0x418646].split(".");
      let _0x26ba59 = _0x2f18db;
      for (let _0x7b1648 = 0; _0x7b1648 < _0x10537f.length; _0x7b1648++) {
        if (_0x26ba59 == null) {
          _0x26ba59 = undefined;
          break;
        }
        const _0x129ea9 = _0x10537f[_0x7b1648];
        const _0x5a2760 = _0x129ea9.match(/^([^\[]+)\[(\d+)\]$/);
        if (_0x5a2760) {
          const _0x328526 = _0x26ba59[_0x5a2760[1]];
          _0x26ba59 = _0x328526 == null ? undefined : _0x328526[parseInt(_0x5a2760[2], 10)];
        } else {
          _0x26ba59 = _0x26ba59[_0x129ea9];
        }
      }
      if (_0x3a4bfc(_0x26ba59)) {
        return _0x4214e2(_0x26ba59);
      }
    }
    return null;
  }
  function _0x86b150(_0x3035c6, _0x352c36) {
    if (!_0x3035c6) {
      return "";
    }
    let _0x473bbd = "";
    if (_0x352c36 === "tx") {
      _0x473bbd = _0x3035c6.songmid || _0x3035c6.mid || _0x3035c6.id || "";
    } else if (_0x352c36 === "kg") {
      _0x473bbd = _0x3035c6.hash || _0x3035c6.songmid || String(_0x3035c6.id || "").replace(/^kg_/, "") || "";
    } else if (_0x352c36 === "mg") {
      _0x473bbd = _0x3035c6.copyrightId || _0x3035c6.songmid || _0x3035c6.id || "";
    } else {
      _0x473bbd = _0x3035c6.songmid || _0x3035c6.id || "";
    }
    return String(_0x473bbd).replace(/^(kw_|qq_|wy_|kg_|mg_)/, "");
  }
  function _0x556dc1(_0x5f4678) {
    if (!_0x5f4678) {
      return "";
    }
    if (_0x5f4678.copyrightId) {
      return String(_0x5f4678.copyrightId);
    }
    const _0x5f456c = String(_0x5f4678.id || _0x5f4678.songmid || "").replace(/^mg_/, "");
    if (_0x5f456c && /[A-Za-z]/.test(_0x5f456c)) {
      return _0x5f456c;
    }
    return "";
  }
  async function _0x1e214a(_0x5ec442) {
    const _0x1e49be = _0x556dc1(_0x5ec442);
    if (_0x1e49be) {
      try {
        const _0x35431f = await _0x4fd82a("http://101.200.224.166/musicfree/index.php", {
          key: _0x37104c,
          action: "musicInfo",
          copyright_id: _0x1e49be
        });
        if (_0x35431f && _0x35431f.music && _0x35431f.music.id) {
          return String(_0x35431f.music.id);
        }
      } catch (_0x10321e) {}
    }
    return _0x86b150(_0x5ec442, "mg");
  }
  let _0x2b8ea9 = "";
  let _0x478e29 = 0;
  let _0x2bffcb = null;
  async function _0x3ec798() {
    if (_0x2b8ea9 && Date.now() - _0x478e29 < 240000) {
      return _0x2b8ea9;
    }
    if (_0x2bffcb) {
      return _0x2bffcb;
    }
    _0x2bffcb = (async () => {
      const _0x1f6598 = await _0x4fd82a("https://yy1.zddyr.top/lx/api/token.php", {
        device_id: "lx-online-" + Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-4)
      }, {
        "User-Agent": "lx-music",
        "X-Client": "XingHaiMusicSource/v3.2.17 (Android)"
      });
      if (!_0x1f6598?.data?.token) {
        throw new Error("token.php 无 token");
      }
      _0x2b8ea9 = _0x1f6598.data.token;
      _0x478e29 = Date.now();
      return _0x2b8ea9;
    })().finally(() => {
      _0x2bffcb = null;
    });
    return _0x2bffcb;
  }
  const _0x67b601 = new Map();
  const _0x54c27e = new Map();
  const _0x3ae829 = new Map();
  const _0x1c1065 = {};
  const _0x2ec6e0 = [];
  let _0x2d7187 = null;
  const _0x2db86b = {
    play: {},
    download: {}
  };
  function _0x45f8a2(_0x396605, _0x17ba14) {
    if (!_0x17ba14) {
      return;
    }
    _0x3ae829.set(_0x396605 + ":" + _0x17ba14, Date.now() + _0x5d87ff);
  }
  function _0x569f58(_0x357309, _0x4a1563) {
    if (!_0x4a1563) {
      return false;
    }
    const _0x15bb33 = _0x357309 + ":" + _0x4a1563;
    const _0x1c986b = _0x3ae829.get(_0x15bb33);
    if (!_0x1c986b) {
      return false;
    }
    if (Date.now() > _0x1c986b) {
      _0x3ae829.delete(_0x15bb33);
      return false;
    }
    return true;
  }
  function _0x4fc4a9(_0x491609, _0x4e696e) {
    if (_0x4e696e) {
      return _0x491609 + "@" + _0x4e696e;
    } else {
      return _0x491609;
    }
  }
  function _0x233d34(_0xe4e9b2, _0x484d1d, _0x4e58b1) {
    const _0x307c8e = _0x2db86b[_0xe4e9b2];
    if (!_0x307c8e[_0x484d1d]) {
      _0x307c8e[_0x484d1d] = {
        ok: 0,
        fail: 0,
        ms: 0,
        n: 0
      };
    }
    const _0x2433d3 = _0x307c8e[_0x484d1d];
    if (_0x2433d3.n >= _0x7277f5) {
      _0x2433d3.ok *= 0.5;
      _0x2433d3.fail *= 0.5;
      _0x2433d3.ms *= 0.5;
      _0x2433d3.n *= 0.5;
    }
    _0x2433d3.ok = _0x2433d3.ok * _0x2c391a + 1;
    _0x2433d3.fail *= _0x2c391a;
    _0x2433d3.ms = _0x2433d3.ms * _0x2c391a + (_0x4e58b1 || 0);
    _0x2433d3.n = _0x2433d3.n * _0x2c391a + 1;
  }
  function _0x145fcb(_0x49b8e5, _0x550021) {
    const _0x41d1d7 = _0x2db86b[_0x49b8e5];
    if (!_0x41d1d7[_0x550021]) {
      _0x41d1d7[_0x550021] = {
        ok: 0,
        fail: 0,
        ms: 0,
        n: 0
      };
    }
    const _0xe7db71 = _0x41d1d7[_0x550021];
    if (_0xe7db71.n >= _0x7277f5) {
      _0xe7db71.ok *= 0.5;
      _0xe7db71.fail *= 0.5;
      _0xe7db71.ms *= 0.5;
      _0xe7db71.n *= 0.5;
    }
    _0xe7db71.fail = _0xe7db71.fail * _0x2c391a + 1;
    _0xe7db71.ok *= _0x2c391a;
    _0xe7db71.n = _0xe7db71.n * _0x2c391a + 1;
  }
  function _0x3bc7b7(_0x51eb4c, _0x36a505, _0x54d3b4) {
    _0x36a505.sort(function (_0x3de7cf, _0x31d9a3) {
      const _0x29428c = _0x2db86b[_0x51eb4c][_0x4fc4a9(_0x3de7cf, _0x54d3b4)] || _0x2db86b[_0x51eb4c][_0x3de7cf];
      const _0xd4bb18 = _0x2db86b[_0x51eb4c][_0x4fc4a9(_0x31d9a3, _0x54d3b4)] || _0x2db86b[_0x51eb4c][_0x31d9a3];
      if (!_0x29428c && !_0xd4bb18) {
        return 0;
      }
      if (!_0x29428c) {
        return -1;
      }
      if (!_0xd4bb18) {
        return 1;
      }
      const _0x371b78 = _0x29428c.ok / (_0x29428c.ok + _0x29428c.fail + 1);
      const _0x2b3554 = _0xd4bb18.ok / (_0xd4bb18.ok + _0xd4bb18.fail + 1);
      if (Math.abs(_0x371b78 - _0x2b3554) > 0.1) {
        return _0x2b3554 - _0x371b78;
      }
      const _0x9ae2b7 = _0x29428c.n > 0 ? _0x29428c.ms / _0x29428c.n : Infinity;
      const _0x3d56e6 = _0xd4bb18.n > 0 ? _0xd4bb18.ms / _0xd4bb18.n : Infinity;
      return _0x9ae2b7 - _0x3d56e6;
    });
    return _0x36a505;
  }
  function _0x5504a5(_0x35b2ad, _0x2c639a, _0x51d768) {
    let _0x43c3a1 = "";
    if (_0x35b2ad === "kg") {
      _0x43c3a1 = _0x2c639a && (_0x2c639a.hash || _0x2c639a.songmid || String(_0x2c639a.id || "").replace(/^kg_/, "")) || "";
    } else if (_0x35b2ad === "mg") {
      _0x43c3a1 = _0x2c639a && (_0x2c639a.copyrightId || _0x2c639a.songmid || _0x2c639a.id) || "";
    } else {
      _0x43c3a1 = _0x2c639a && (_0x2c639a.songmid || _0x2c639a.id || _0x2c639a.mid) || "";
    }
    const _0x427830 = _0x2c639a && (_0x2c639a.title || _0x2c639a.name) || "";
    const _0x59d08b = _0x2c639a && (_0x2c639a.artist || _0x2c639a.singer) || "";
    const _0x535d1a = _0x427830 + "|" + _0x59d08b;
    return _0x35b2ad + ":" + (_0x43c3a1 || _0x535d1a) + ":" + _0x51d768;
  }
  function _0x3d117a(_0x2d63ae) {
    const _0x8a0097 = _0x67b601.get(_0x2d63ae);
    if (!_0x8a0097) {
      return null;
    }
    if (Date.now() > _0x8a0097.expireAt) {
      _0x67b601.delete(_0x2d63ae);
      _0x54c27e.delete(String(_0x8a0097.url));
      return null;
    }
    return _0x8a0097.url;
  }
  function _0x1373b5(_0x2d5610, _0x31f24a) {
    if (!_0x3a4bfc(_0x31f24a)) {
      return false;
    }
    const _0x239f09 = _0x31f24a.toLowerCase().indexOf(".php") >= 0;
    _0x67b601.set(_0x2d5610, {
      url: _0x31f24a,
      expireAt: Date.now() + Math.max(60000, _0x239f09 ? _0x23b41e - 900000 : _0x23b41e),
      ts: Date.now()
    });
    if (_0x67b601.size > _0x507c60) {
      const _0x5b66cb = [];
      _0x67b601.forEach(function (_0x33fb30, _0x27629a) {
        _0x5b66cb.push([_0x27629a, _0x33fb30]);
      });
      _0x5b66cb.sort(function (_0x113379, _0x2c6461) {
        return _0x113379[1].ts - _0x2c6461[1].ts;
      });
      for (let _0x2f8954 = 0; _0x2f8954 < _0x5b66cb.length - _0x507c60; _0x2f8954++) {
        const _0x5955dd = _0x67b601.get(_0x5b66cb[_0x2f8954][0]);
        if (_0x5955dd) {
          _0x54c27e.delete(String(_0x5955dd.url));
        }
        _0x67b601.delete(_0x5b66cb[_0x2f8954][0]);
      }
    }
    return true;
  }
  function _0xa76929() {
    const _0x4251be = Date.now();
    const _0x5a8ab4 = [];
    _0x67b601.forEach(function (_0x5a740d, _0x24ff31) {
      if (_0x4251be > _0x5a740d.expireAt) {
        _0x5a8ab4.push(_0x24ff31);
      }
    });
    for (let _0x201a17 = 0; _0x201a17 < _0x5a8ab4.length; _0x201a17++) {
      const _0x5b3a4e = _0x67b601.get(_0x5a8ab4[_0x201a17]);
      if (_0x5b3a4e) {
        _0x54c27e.delete(String(_0x5b3a4e.url));
      }
      _0x67b601.delete(_0x5a8ab4[_0x201a17]);
    }
    _0x3ae829.forEach(function (_0x30703e, _0x22e4c5) {
      if (_0x4251be > _0x30703e) {
        _0x3ae829.delete(_0x22e4c5);
      }
    });
  }
  function _0x48b781(_0x250753) {
    return Date.now() - _0x250753.pendingTs >= _0x2aeb9e;
  }
  function _0x17ee18() {
    for (let _0x41dab0 = _0x2ec6e0.length - 1; _0x41dab0 >= 0; _0x41dab0--) {
      if (_0x48b781(_0x2ec6e0[_0x41dab0])) {
        const _0x2282d6 = _0x2ec6e0.splice(_0x41dab0, 1)[0];
        if (_0x2282d6.reject) {
          _0x2282d6.reject(new Error("pending timeout"));
        }
      }
    }
  }
  function _0x23ada7() {
    _0x17ee18();
    while (Object.keys(_0x1c1065).length < _0x478a5d && _0x2ec6e0.length > 0) {
      const _0x2d3562 = _0x2ec6e0.shift();
      if (_0x48b781(_0x2d3562)) {
        if (_0x2d3562.reject) {
          _0x2d3562.reject(new Error("pending timeout"));
        }
        continue;
      }
      _0x587d4b(_0x2d3562);
    }
  }
  function _0x587d4b(_0x39675c) {
    _0x39675c.ts = Date.now();
    _0x1c1065[_0x39675c.id] = _0x39675c;
    (async function () {
      let _0xf2a3f0 = null;
      try {
        _0xf2a3f0 = await _0x43b9e7(_0x39675c.source, _0x39675c.musicInfo, _0x39675c.quality);
      } catch (_0x515cd9) {
        _0x48d290("  ⛔ 获取失败 | " + _0x39675c.id + " | " + _0x515cd9.message);
      }
      if (_0x3a4bfc(_0xf2a3f0)) {
        _0x1373b5(_0x39675c.key, _0xf2a3f0);
        _0x48d290("  ✅ 获取成功 | " + _0x39675c.id);
        if (_0x39675c.resolve) {
          _0x39675c.resolve(_0xf2a3f0);
        }
      } else if (_0x39675c.reject) {
        _0x39675c.reject(new Error("音源返回了无效的播放地址"));
      }
      if (_0x1c1065[_0x39675c.id] === _0x39675c) {
        delete _0x1c1065[_0x39675c.id];
      }
      _0x23ada7();
    })();
  }
  function _0x246dfa(_0x1ace3a) {
    while (Object.keys(_0x1c1065).length >= _0x478a5d) {
      let _0x12d47c = null;
      let _0x247e22 = Infinity;
      for (const _0x13eb4f in _0x1c1065) {
        if (_0x13eb4f === _0x1ace3a || _0x13eb4f === _0x2d7187) {
          continue;
        }
        if (_0x1c1065[_0x13eb4f].ts < _0x247e22) {
          _0x247e22 = _0x1c1065[_0x13eb4f].ts;
          _0x12d47c = _0x13eb4f;
        }
      }
      if (!_0x12d47c) {
        break;
      }
      const _0x13c9c0 = _0x1c1065[_0x12d47c];
      _0x13c9c0.pendingTs = Date.now();
      delete _0x1c1065[_0x12d47c];
      if (_0x2ec6e0.length >= _0x32d36f) {
        const _0x5e3640 = _0x2ec6e0.shift();
        if (_0x5e3640.reject) {
          _0x5e3640.reject(new Error("pending overflow"));
        }
      }
      _0x2ec6e0.push(_0x13c9c0);
    }
  }
  async function _0x115434(_0x1877be, _0x4afa94, _0x3c7c95) {
    const _0x4dbf3a = _0x5504a5(_0x1877be, _0x4afa94, _0x3c7c95);
    _0x2d7187 = _0x4dbf3a;
    const _0x45634c = _0x3d117a(_0x4dbf3a);
    if (_0x45634c) {
      _0x48d290("  💾 命中缓存 | " + _0x4dbf3a);
      return Promise.resolve({
        _url: _0x45634c,
        _fromCache: true
      });
    }
    for (const _0x1b1a4f in _0x1c1065) {
      if (_0x1c1065[_0x1b1a4f].key === _0x4dbf3a) {
        return _0x1c1065[_0x1b1a4f].promise.then(function (_0x19f278) {
          return {
            _url: _0x19f278,
            _fromCache: false
          };
        });
      }
    }
    for (let _0x409607 = 0; _0x409607 < _0x2ec6e0.length; _0x409607++) {
      if (_0x2ec6e0[_0x409607].key === _0x4dbf3a) {
        const _0x396e77 = _0x2ec6e0.splice(_0x409607, 1)[0];
        if (_0x48b781(_0x396e77)) {
          if (_0x396e77.reject) {
            _0x396e77.reject(new Error("pending timeout"));
          }
          break;
        }
        if (Object.keys(_0x1c1065).length >= _0x478a5d) {
          _0x246dfa(_0x4dbf3a);
        }
        _0x587d4b(_0x396e77);
        return _0x396e77.promise.then(function (_0x5c0b54) {
          return {
            _url: _0x5c0b54,
            _fromCache: false
          };
        });
      }
    }
    _0x17ee18();
    let _0x4f7b37;
    let _0x39138f;
    const _0x2636ee = new Promise(function (_0x59cbe2, _0x1a4644) {
      _0x4f7b37 = _0x59cbe2;
      _0x39138f = _0x1a4644;
    });
    const _0x2c22bc = {
      id: _0x4dbf3a,
      key: _0x4dbf3a,
      source: _0x1877be,
      musicInfo: _0x4afa94,
      quality: _0x3c7c95,
      promise: _0x2636ee,
      resolve: _0x4f7b37,
      reject: _0x39138f,
      ts: 0,
      pendingTs: 0
    };
    if (Object.keys(_0x1c1065).length >= _0x478a5d) {
      _0x246dfa(_0x4dbf3a);
    }
    _0x587d4b(_0x2c22bc);
    return _0x2636ee.then(function (_0x414151) {
      return {
        _url: _0x414151,
        _fromCache: false
      };
    });
  }
  async function _0x4fb5d8(_0x404903, _0x29ef61, _0x5a997c, _0x19bde9) {
    const _0x389e9c = _0x86b150(_0x404903, _0x29ef61);
    const _0x582453 = {
      "User-Agent": "lx-music-desktop/2.10.1"
    };
    if (_0x19bde9) {
      _0x582453["X-Api-Key"] = _0x33711b;
    }
    const _0x5ca8b5 = await _0x52dfe3("https://c.wwwweb.top/music/url", {
      source: _0x29ef61,
      musicId: _0x389e9c,
      quality: _0x5a997c
    }, _0x582453);
    if (!_0x5ca8b5 || _0x5ca8b5.code !== 200) {
      throw new Error("ikun获取URL失败");
    }
    if (!_0x3a4bfc(_0x5ca8b5.url)) {
      throw new Error("ikun无URL");
    }
    return _0x4214e2(_0x5ca8b5.url);
  }
  async function _0x2a8384(_0x1bc749, _0x3ddc49) {
    return _0x4fb5d8(_0x1bc749, "tx", _0x3ddc49, true);
  }
  async function _0x249e9e(_0x1aae21, _0x1c469b) {
    return _0x4fb5d8(_0x1aae21, "wy", _0x1c469b, false);
  }
  async function _0x34b76c(_0xf4d9be, _0x314ba3) {
    return _0x4fb5d8(_0xf4d9be, "wy", _0x314ba3, true);
  }
  async function _0x277df5(_0x46c8de, _0x3d5a68) {
    return _0x4fb5d8(_0x46c8de, "kg", _0x3d5a68, true);
  }
  async function _0x3f129a(_0x4c0370, _0x423797) {
    return _0x4fb5d8(_0x4c0370, "kw", _0x423797, false);
  }
  async function _0x140368(_0x591aa2, _0x1218ba) {
    return _0x4fb5d8(_0x591aa2, "kw", _0x1218ba, true);
  }
  const _0x42077a = {
    tx: ["128k", "320k", "flac", "flac24bit", "hires", "atmos", "atmos_plus", "master"],
    wy: ["128k", "320k", "flac", "flac24bit", "hires", "atmos", "atmos_plus", "master", "jymaster"],
    kg: ["128k", "320k", "flac", "flac24bit", "hires", "atmos", "master"],
    kw: ["128k", "320k", "flac", "flac24bit", "hires"]
  };
  async function _0x44ea44(_0x3557f, _0x343a9b, _0x2867ba) {
    const _0x4db2a2 = _0x42077a[_0x343a9b];
    if (!_0x4db2a2 || _0x4db2a2.indexOf(_0x2867ba) < 0) {
      throw new Error("ikun2不支持 " + _0x2867ba);
    }
    const _0x50f339 = _0x86b150(_0x3557f, _0x343a9b);
    if (!_0x50f339) {
      throw new Error("ikun2缺ID");
    }
    const _0x1ee094 = await _0x52dfe3("https://c.wwwweb.top/music/url", {
      source: _0x343a9b,
      musicId: _0x50f339,
      quality: _0x2867ba
    }, {
      "User-Agent": "lx-music-desktop/2.10.1",
      "X-Api-Key": _0xe4c1b5
    });
    if (!_0x1ee094 || _0x1ee094.code !== 200) {
      throw new Error("ikun2获取URL失败");
    }
    if (!_0x3a4bfc(_0x1ee094.url)) {
      throw new Error("ikun2无URL");
    }
    return _0x4214e2(_0x1ee094.url);
  }
  async function _0x8e7228(_0x5c37c, _0xdf4737) {
    return _0x44ea44(_0x5c37c, "tx", _0xdf4737);
  }
  async function _0x2a357a(_0x5cfb3a, _0x38bfbc) {
    return _0x44ea44(_0x5cfb3a, "wy", _0x38bfbc);
  }
  async function _0x7c9a4(_0x4009ed, _0x1eb334) {
    return _0x44ea44(_0x4009ed, "kg", _0x1eb334);
  }
  async function _0x776853(_0x496ec2, _0x411cfb) {
    return _0x44ea44(_0x496ec2, "kw", _0x411cfb);
  }
  async function _0x2a3259(_0x50809e, _0x37d232) {
    const _0x5cfccb = _0x86b150(_0x50809e, "tx");
    if (!_0x5cfccb) {
      throw new Error("anime缺mid");
    }
    const _0x3688a5 = {
      "128k": "128k",
      "320k": "192k",
      flac: "flac",
      master: "master",
      atmos: "320k"
    };
    const _0x4bd840 = await _0x52dfe3("https://animemusic.bzxhkj.com/v1/index.php/music/url?key=", {
      source: "tx",
      musicId: _0x5cfccb,
      quality: _0x3688a5[_0x37d232] || _0x37d232
    }, {
      "User-Agent": "lx-music-desktop/2.10.1",
      "X-Api-Key": ""
    });
    if (!_0x4bd840 || _0x4bd840.code !== 200) {
      throw new Error("anime获取URL失败");
    }
    if (!_0x3a4bfc(_0x4bd840.url)) {
      throw new Error("anime无URL");
    }
    return _0x4214e2(_0x4bd840.url);
  }
  async function _0x4e6df9(_0x13f92a, _0x3f61fc) {
    const _0x483c1b = _0x86b150(_0x13f92a, "wy");
    if (!_0x483c1b) {
      throw new Error("anime缺id");
    }
    const _0x167c13 = {
      "128k": "128k"
    };
    const _0x4542f3 = await _0x52dfe3("https://animemusic.bzxhkj.com/v1/index.php/music/url?key=", {
      source: "wy",
      musicId: _0x483c1b,
      quality: _0x167c13[_0x3f61fc] || _0x3f61fc
    }, {
      "User-Agent": "lx-music-desktop/2.10.1",
      "X-Api-Key": ""
    });
    if (!_0x4542f3 || _0x4542f3.code !== 200) {
      throw new Error("anime获取URL失败");
    }
    if (!_0x3a4bfc(_0x4542f3.url)) {
      throw new Error("anime无URL");
    }
    return _0x4214e2(_0x4542f3.url);
  }
  async function _0x26b311(_0x43c45b, _0x48b7cb) {
    const _0x516022 = _0x86b150(_0x43c45b, "kg");
    if (!_0x516022) {
      throw new Error("anime缺hash");
    }
    const _0x3be6b4 = {
      "128k": "128k",
      "320k": "320k",
      flac: "flac",
      master: "master"
    };
    const _0x363db9 = await _0x52dfe3("https://animemusic.bzxhkj.com/v1/index.php/music/url?key=", {
      source: "kg",
      musicId: _0x516022,
      quality: _0x3be6b4[_0x48b7cb] || _0x48b7cb
    }, {
      "User-Agent": "lx-music-desktop/2.10.1",
      "X-Api-Key": ""
    });
    if (!_0x363db9 || _0x363db9.code !== 200) {
      throw new Error("anime获取URL失败");
    }
    if (!_0x3a4bfc(_0x363db9.url)) {
      throw new Error("anime无URL");
    }
    return _0x4214e2(_0x363db9.url);
  }
  async function _0xce50be(_0x27ddb2, _0x54583a) {
    const _0x4bc025 = _0x86b150(_0x27ddb2, "kw");
    if (!_0x4bc025) {
      throw new Error("anime缺rid");
    }
    const _0x5418d5 = {
      "128k": "128k",
      "320k": "192k",
      flac: "flac"
    };
    const _0x23c7ed = await _0x52dfe3("https://animemusic.bzxhkj.com/v1/index.php/music/url?key=", {
      source: "kw",
      musicId: _0x4bc025,
      quality: _0x5418d5[_0x54583a] || _0x54583a
    }, {
      "User-Agent": "lx-music-desktop/2.10.1",
      "X-Api-Key": ""
    });
    if (!_0x23c7ed || _0x23c7ed.code !== 200) {
      throw new Error("anime获取URL失败");
    }
    if (!_0x3a4bfc(_0x23c7ed.url)) {
      throw new Error("anime无URL");
    }
    return _0x4214e2(_0x23c7ed.url);
  }
  async function _0x4098e7(_0x3f586f, _0x5578f8) {
    const _0xdd0798 = _0x86b150(_0x3f586f, "tx");
    if (_0x569f58("tx_cy", _0xdd0798)) {
      throw new Error("迟言已标记无源");
    }
    const _0x3cc225 = {
      "128k": "m4a",
      "320k": "320k",
      flac: "flac",
      flac24bit: "flac"
    };
    const _0x5597ef = await _0x4fd82a("https://cyapi.top/API/qq_music.php", {
      apikey: _0x14f95e,
      type: "json",
      mid: _0xdd0798,
      quality: _0x3cc225[_0x5578f8] || "320k"
    });
    if (!_0x5597ef || !_0x3a4bfc(_0x5597ef.url)) {
      _0x45f8a2("tx_cy", _0xdd0798);
      throw new Error("迟言无URL");
    }
    if (!/stream\.qqmusic\.qq\.com/i.test(_0x5597ef.url)) {
      _0x45f8a2("tx_cy", _0xdd0798);
      throw new Error("迟言假链接");
    }
    return _0x4214e2(_0x5597ef.url);
  }
  async function _0x335ba6(_0x4256f0) {
    const _0x2c9d2d = _0x86b150(_0x4256f0, "tx");
    const _0xb64ddd = await _0x4fd82a("https://api.xunhuisi.store/API/QQMusic/Song.php", {
      id: _0x2c9d2d,
      quality: "high",
      type: "json"
    });
    if (!_0xb64ddd || !_0x3a4bfc(_0xb64ddd.music_url)) {
      throw new Error("巡回寺无URL");
    }
    return _0x4214e2(_0xb64ddd.music_url);
  }
  async function _0x430be9(_0x489e10, _0x5c38f3) {
    const _0x3b76b0 = _0x86b150(_0x489e10, "tx");
    const _0x2a22d6 = await _0x4fd82a("http://103.79.184.97/api/music/url", {
      source: "tx",
      songId: _0x3b76b0,
      quality: _0x5c38f3,
      key: _0xa6236c
    }, {
      "User-Agent": "Mozilla/5.0",
      "X-Card-Key": _0xa6236c
    });
    const _0x3388a1 = _0xa11113(_0x2a22d6, ["url", "data.url"]);
    if (!_0x3388a1) {
      throw new Error("HYW无URL");
    }
    return _0x3388a1;
  }
  async function _0x5e4183(_0x558a81, _0x50aeb6) {
    const _0x59144f = _0x86b150(_0x558a81, "tx");
    const _0x5836b7 = await _0x4fd82a("https://tang.api.s01s.cn/music_open_api.php", {
      mid: _0x59144f
    });
    if (!_0x5836b7 || typeof _0x5836b7 !== "object") {
      throw new Error("tang无响应");
    }
    const _0x33fb21 = {
      master: "song_play_url_sq",
      jymaster: "song_play_url_sq",
      atmos_plus: "song_play_url_pq",
      atmos: "song_play_url_pq",
      jyeffect: "song_play_url_pq",
      sky: "song_play_url_pq",
      flac24bit: "song_play_url_sq",
      hires: "song_play_url_sq",
      flac: "song_play_url_sq",
      "320k": "song_play_url_hq",
      "128k": "song_play_url_standard"
    };
    const _0x5814c1 = _0x33fb21.hasOwnProperty(_0x50aeb6) ? _0x33fb21[_0x50aeb6] : "song_play_url_sq";
    if (_0x5836b7[_0x5814c1] && typeof _0x5836b7[_0x5814c1] === "string" && _0x5836b7[_0x5814c1].trim()) {
      return _0x4214e2(_0x5836b7[_0x5814c1].trim());
    }
    throw new Error("tang无 " + _0x50aeb6 + " 链接");
  }
  async function _0x582646(_0x4e5ceb, _0x27196f) {
    const _0x213741 = _0x86b150(_0x4e5ceb, "tx");
    const _0x519345 = {
      master: "jymaster",
      atmos_plus: "2999",
      atmos: "jyeffect",
      flac: "lossless",
      flac24bit: "lossless",
      "320k": "exhigh",
      "128k": "standard"
    };
    const _0x3d94ed = await _0x52dfe3("https://musicserver.haitangw.cc/v1/music/resolve-url", {
      source: "tx",
      rid: _0x213741,
      level: _0x519345[_0x27196f] || "exhigh"
    }, {
      "User-Agent": "Mozilla/5.0"
    });
    const _0x394168 = _0xa11113(_0x3d94ed, ["data.url"]);
    if (!_0x394168) {
      throw new Error("长青海棠无URL");
    }
    return _0x394168;
  }
  async function _0xf03f21(_0x5c219c, _0x3fdb20) {
    const _0x357cd3 = _0x86b150(_0x5c219c, "tx");
    if (!_0x357cd3) {
      throw new Error("西瓜糖缺mid");
    }
    const _0x23f357 = await _0x4fd82a("https://api.nki.pw/API/music_open_api.php", {
      apikey: _0x11a977,
      mid: _0x357cd3,
      json: 1
    });
    if (!_0x23f357) {
      throw new Error("西瓜糖无响应");
    }
    const _0x3f1ffa = {
      hires: "song_play_url_accom",
      flac24bit: "song_play_url_accom",
      atmos: "song_play_url_pq",
      flac: "song_play_url_sq",
      "320k": "song_play_url_hq",
      "128k": "song_play_url_standard"
    };
    const _0x3df27b = _0x3f1ffa[_0x3fdb20];
    if (!_0x3df27b) {
      throw new Error("西瓜糖不支持 " + _0x3fdb20);
    }
    const _0x467ba8 = _0x23f357[_0x3df27b];
    if (!_0x3a4bfc(_0x467ba8)) {
      throw new Error("西瓜糖无 " + _0x3fdb20 + " 链接");
    }
    return _0x4214e2(_0x467ba8);
  }
  async function _0x442e9f(_0x203f54, _0x396900) {
    const _0x30b13a = _0x203f54 && (_0x203f54.title || _0x203f54.name) || "";
    if (!_0x30b13a) {
      throw new Error("云汐缺歌名");
    }
    const _0x43fe74 = _0x86b150(_0x203f54, "tx");
    const _0x2e3c8c = _0x203f54 && (_0x203f54.artist || _0x203f54.singer) || "";
    const _0x4737a0 = _0x2e3c8c.split(/[\/&、,，]/)[0].trim();
    const _0x303eb2 = _0x4737a0 ? _0x30b13a + " " + _0x4737a0 : _0x30b13a;
    const _0x5f5971 = {
      "128k": "1",
      "192k": "1",
      "320k": "1",
      flac: "4",
      flac24bit: "4",
      master: "5",
      jymaster: "5",
      hires: "5",
      atmos_plus: "7",
      atmos: "1"
    };
    const _0x3933a6 = _0x5f5971[_0x396900] || "1";
    _0x48d290("  [yx] ▶ 云汐双路并发 | 目标 mid=" + _0x43fe74 + " | kw=\"" + _0x303eb2 + "\" | type=" + _0x3933a6);
    const _0x4791ee = _0x4fd82a("https://a.aa.cab/qq.music", {
      msg: _0x303eb2,
      num: 1,
      n: 1,
      type: _0x3933a6,
      html: "true"
    }).catch(_0x136103 => {
      return null;
    });
    const _0x55834a = _0x4fd82a("https://a.aa.cab/qq.music", {
      msg: _0x303eb2,
      num: 10,
      type: _0x3933a6,
      html: "true"
    }).catch(_0x2aff09 => {
      return null;
    });
    function _0x2f4b9d(_0x5dbad3) {
      if (!_0x5dbad3) {
        return false;
      }
      const _0x15639b = String(_0x5dbad3.song || "").trim().toLowerCase();
      const _0x5c5de0 = String(_0x5dbad3.singer || "").trim().toLowerCase();
      const _0x2d4ace = _0x30b13a.trim().toLowerCase();
      const _0x523ce0 = _0x4737a0.toLowerCase();
      const _0x1a7db9 = _0x15639b === _0x2d4ace;
      const _0x2104fe = !_0x523ce0 || _0x5c5de0.indexOf(_0x523ce0) >= 0 || _0x523ce0.indexOf(_0x5c5de0) >= 0;
      return _0x1a7db9 && _0x2104fe;
    }
    let _0x59c91a = null;
    try {
      const _0x41be3d = await _0x4791ee;
      const _0x5c00aa = _0x41be3d && _0x41be3d.data && (Array.isArray(_0x41be3d.data) ? _0x41be3d.data[0] : _0x41be3d.data);
      if (_0x5c00aa) {
        const _0x54bf2e = _0xa11113(_0x41be3d, ["data.music", "data.data.music", "music", "playUrl", "url", "data.url"]);
        if (_0x54bf2e) {
          _0x59c91a = _0x54bf2e;
        }
        if (_0x2f4b9d(_0x5c00aa)) {
          _0x48d290("  [yx] 🎯 极速命中 | " + _0x5c00aa.song + " - " + _0x5c00aa.singer);
          if (_0x59c91a) {
            return _0x59c91a;
          }
        }
      }
    } catch (_0x316ec2) {
      _0x48d290("  [yx] ⚠️ 极速错误: " + _0x316ec2.message);
    }
    let _0xe814ee = [];
    try {
      const _0x4117f8 = await _0x55834a;
      if (_0x4117f8 && Array.isArray(_0x4117f8.data)) {
        _0xe814ee = _0x4117f8.data;
      } else if (_0x4117f8 && _0x4117f8.data && _0x4117f8.data.mid) {
        _0xe814ee = [_0x4117f8.data];
      } else if (_0x4117f8 && Array.isArray(_0x4117f8.data.list)) {
        _0xe814ee = _0x4117f8.data.list;
      }
    } catch (_0x2244c4) {
      _0x48d290("  [yx] ⚠️ 列表错误: " + _0x2244c4.message);
    }
    let _0x3dea6e = null;
    if (_0xe814ee.length > 0) {
      if (_0x43fe74) {
        for (let _0x526cbe = 0; _0x526cbe < _0xe814ee.length; _0x526cbe++) {
          if (String(_0xe814ee[_0x526cbe].mid) === String(_0x43fe74)) {
            _0x3dea6e = _0xe814ee[_0x526cbe];
            _0x48d290("  [yx] 🎯 列表命中 MID | n=" + _0x3dea6e.num);
            break;
          }
        }
      }
      if (!_0x3dea6e) {
        for (let _0x13a640 = 0; _0x13a640 < _0xe814ee.length; _0x13a640++) {
          if (_0x2f4b9d(_0xe814ee[_0x13a640])) {
            _0x3dea6e = _0xe814ee[_0x13a640];
            _0x48d290("  [yx] 🎯 列表模糊命中 | " + _0x3dea6e.song + " | n=" + _0x3dea6e.num);
            break;
          }
        }
      }
      if (!_0x3dea6e) {
        _0x3dea6e = _0xe814ee[0];
        _0x48d290("  [yx] ⚠️ 强行兜底取第 1 首 | " + _0x3dea6e.song + " | n=" + _0x3dea6e.num);
      }
    }
    if (_0x3dea6e) {
      try {
        const _0x3577a5 = _0x3dea6e.num;
        const _0x20569e = await _0x4fd82a("https://a.aa.cab/qq.music", {
          msg: _0x303eb2,
          num: _0x3577a5,
          n: _0x3577a5,
          type: _0x3933a6,
          html: "true"
        });
        const _0x4e66b3 = _0xa11113(_0x20569e, ["data.music", "data.data.music", "music", "playUrl", "url", "data.url"]);
        if (_0x4e66b3) {
          _0x48d290("  [yx] ✅ 列表取链成功 (num=" + _0x3577a5 + ", n=" + _0x3577a5 + ")");
          return _0x4e66b3;
        }
      } catch (_0x7073d4) {
        _0x48d290("  [yx] ⚠️ 列表取链失败: " + _0x7073d4.message);
      }
    }
    if (_0x59c91a) {
      _0x48d290("  [yx] 🚑 兜底使用极速备用链接");
      return _0x59c91a;
    }
    throw new Error("云汐彻底无源");
  }
  async function _0x313af5(_0x5c4452, _0x288074) {
    const _0x8c0cfc = _0x86b150(_0x5c4452, "tx");
    const _0x16095d = {
      master: "master",
      hires: "hires",
      flac: "flac",
      "320k": "320k",
      "128k": "128k"
    };
    const _0x2e5fc2 = _0x16095d[_0x288074] || "320k";
    const _0x55bb64 = await _0x3ec798();
    const _0x10b768 = await _0x4fd82a("https://yy1.zddyr.top/lx/api/", {
      source: "tx",
      songmid: _0x8c0cfc,
      quality: _0x2e5fc2
    }, {
      "X-Token": _0x55bb64,
      "X-Client": "XingHaiMusicSource/v3.2.17 (Android)",
      "User-Agent": "lx-music"
    });
    const _0xb591aa = _0xa11113(_0x10b768, ["url", "data.url"]);
    if (!_0xb591aa) {
      throw new Error("星海(tx)无URL: " + (_0x10b768 && _0x10b768.msg || ""));
    }
    return _0xb591aa;
  }
  async function _0x3673dd(_0x27f849, _0x59f61a) {
    const _0x1d5981 = _0x86b150(_0x27f849, "tx");
    const _0x29c8a3 = {
      "128k": "4",
      "320k": "8",
      flac: "10",
      flac24bit: "10",
      hires: "10",
      atmos: "12",
      master: "16"
    };
    const _0xe7e80e = _0x29c8a3[_0x59f61a] || "8";
    const _0x36dbb6 = `https://api.vkeys.cn/v2/music/tencent/geturl?mid=${_0x1d5981}&quality=${_0xe7e80e}`;
    const _0x463547 = await _0x4fd82a(_0x36dbb6);
    if (!_0x463547 || _0x463547.code !== 200 || !_0x463547.data || !_0x463547.data.url) {
      throw new Error("落月无URL");
    }
    const _0x2703c7 = _0x463547.data.quality || "";
    if (_0x2703c7.indexOf("试听") >= 0) {
      throw new Error("落月返回了试听片段");
    }
    return _0x4214e2(_0x463547.data.url);
  }
  async function _0x14b547(_0x7f80c8, _0x4b7048) {
    const _0x36f884 = _0x86b150(_0x7f80c8, "tx");
    if (!_0x36f884) {
      throw new Error("落月缺 mid");
    }
    const _0x1a6182 = {
      master: "14",
      jymaster: "14",
      atmos_plus: "16",
      atmos: "13",
      hires: "10",
      flac24bit: "10",
      flac: "10",
      "320k": "8",
      "128k": "4"
    };
    const _0x2b75c6 = _0x1a6182[_0x4b7048];
    if (!_0x2b75c6) {
      throw new Error("落月不支持该档位");
    }
    const _0x820819 = `https://api.vkeys.cn/music/tencent/song/link?mid=${_0x36f884}&quality=${_0x2b75c6}`;
    const _0x45e091 = await _0x4fd82a(_0x820819);
    if (!_0x45e091 || _0x45e091.code !== 0 || !_0x45e091.data || !_0x45e091.data.url) {
      throw new Error("落月无源");
    }
    return _0x4214e2(_0x45e091.data.url);
  }
  async function _0x39a6dc(_0x4d8f21, _0x25a1ec) {
    const _0x84da3d = _0x86b150(_0x4d8f21, "tx");
    if (!_0x84da3d) {
      throw new Error("明明缺ID");
    }
    const _0x275cd4 = await _0x4e1a1e("https://music.lzmhhh.com/api/music/url", {
      id: _0x84da3d,
      type: "qq"
    }, {
      Referer: "https://music.lzmhhh.com/"
    });
    const _0x5aa20d = _0xa11113(_0x275cd4, ["url", "data.url", "data"]);
    if (!_0x5aa20d) {
      throw new Error("明明无URL");
    }
    return _0x5aa20d;
  }
  async function _0x335d7f(_0x52801d, _0xd70cdc) {
    const _0x2f3763 = _0x86b150(_0x52801d, "wy");
    const _0x6a81ef = {
      master: "jymaster",
      jymaster: "jymaster",
      atmos: "hires",
      atmos_plus: "lossless",
      sky: "lossless",
      jyeffect: "lossless",
      hires: "hires",
      flac24bit: "hires",
      flac: "lossless",
      "320k": "exhigh",
      "128k": "standard"
    };
    const _0x36a3c5 = await _0x4fd82a("https://www.cunyuapi.top/163music_play", {
      id: _0x2f3763,
      quality: _0x6a81ef[_0xd70cdc] || "exhigh",
      api_token: _0x4dde6d
    });
    const _0x4218bf = _0x36a3c5 && _0x36a3c5.song_file_url;
    if (!_0x3a4bfc(_0x4218bf)) {
      throw new Error("存雨无URL");
    }
    return _0x4214e2(_0x4218bf);
  }
  async function _0x4e0a93(_0x54833b, _0x45c932) {
    const _0x2c7738 = _0x86b150(_0x54833b, "wy");
    if (!_0x2c7738 || !/^\d+$/.test(_0x2c7738)) {
      throw new Error("xt: 缺少有效数字 ID");
    }
    const _0x3b7cab = {
      "128k": 1,
      "320k": 2,
      flac: 3,
      flac24bit: 4,
      hires: 4,
      atmos: 5,
      atmos_plus: 5,
      master: 7,
      jymaster: 7
    };
    const _0x2315f6 = _0x3b7cab[_0x45c932] || 7;
    const _0xe2e4dc = `https://api.s0o1.com/API/wyy_music/?id=${_0x2c7738}&yz=${_0x2315f6}`;
    const _0x2c607d = await _0x4fd82a(_0xe2e4dc);
    if (!_0x2c607d || !_0x2c607d.data || !_0x2c607d.data.url) {
      throw new Error("xt 接口未返回 URL");
    }
    return _0x2c607d.data.url.replace(/^https:\/\//i, "http://");
  }
  async function _0xcb289d(_0x22f771, _0x3ba91b) {
    const _0x25b0b0 = _0x86b150(_0x22f771, "wy");
    if (!_0x25b0b0 || !/^\d+$/.test(_0x25b0b0)) {
      throw new Error("xtv2: 缺少有效数字 ID");
    }
    const _0x352c65 = {
      "128k": "standard",
      "320k": "exhigh",
      flac: "lossless",
      flac24bit: "hires",
      hires: "hires",
      atmos: "jyeffect",
      atmos_plus: "jyeffect",
      master: "jymaster",
      jymaster: "jymaster"
    };
    const _0x1f240d = _0x352c65[_0x3ba91b] || "lossless";
    const _0x2dfd55 = `https://api.s0o1.com/API/wyy_v2/?action=song&url=${_0x25b0b0}&level=${_0x1f240d}&type=json`;
    const _0x4e969a = await _0x4fd82a(_0x2dfd55);
    if (!_0x4e969a || _0x4e969a.status !== 200 || !_0x4e969a.data || !_0x4e969a.data.url) {
      throw new Error("xtv2 接口未返回 URL");
    }
    return _0x4e969a.data.url.replace(/^https:\/\//i, "http://");
  }
  async function _0x29eb42(_0x3932cc, _0x5f0174) {
    const _0x3fb3fd = _0x86b150(_0x3932cc, "wy");
    const _0x5525cc = {
      master: "jymaster",
      jymaster: "jymaster",
      atmos: "jyeffect",
      atmos_plus: "lossless",
      sky: "lossless",
      jyeffect: "lossless",
      hires: "hires",
      flac24bit: "hires",
      flac: "lossless",
      "320k": "exhigh",
      "128k": "standard"
    };
    const _0x69b1d9 = await _0x4fd82a("https://mcp.nianxinxz.com/share/ceshi/wy.php", {
      id: _0x3fb3fd,
      level: _0x5525cc[_0x5f0174] || "exhigh"
    });
    if (!_0x69b1d9 || _0x69b1d9.code !== 200) {
      throw new Error("念心无数据");
    }
    if (!_0x3a4bfc(_0x69b1d9.url)) {
      throw new Error("念心无URL");
    }
    return _0x4214e2(_0x69b1d9.url);
  }
  async function _0x294929(_0x26e7e5, _0x1b4442) {
    const _0x5762ce = _0x86b150(_0x26e7e5, "wy");
    if (!_0x5762ce) {
      throw new Error("迟言缺ID");
    }
    const _0x4f68eb = _0x26e7e5 && (_0x26e7e5.title || _0x26e7e5.name) || "";
    const _0x512d83 = _0x26e7e5 && (_0x26e7e5.artist || _0x26e7e5.singer) || "";
    const _0x499ba9 = `${_0x4f68eb} ${_0x512d83}`.trim();
    if (!_0x499ba9) {
      throw new Error("迟言缺搜索词");
    }
    const _0x57ab37 = await _0x4fd82a("https://cyapi.top/API/netease.php", {
      apikey: _0x14f95e,
      msg: _0x499ba9,
      type: "json"
    });
    const _0x33afe8 = _0x57ab37 && _0x57ab37.list ? _0x57ab37.list : [];
    if (!_0x33afe8.length) {
      throw new Error("迟言搜索无结果");
    }
    let _0x4d7c8e = 1;
    let _0x66d73b = _0x33afe8.findIndex(_0x53f9db => String(_0x53f9db.id) === String(_0x5762ce));
    if (_0x66d73b !== -1) {
      _0x4d7c8e = _0x66d73b + 1;
    } else {
      for (let _0x9e1804 = 0; _0x9e1804 < _0x33afe8.length; _0x9e1804++) {
        if ((_0x33afe8[_0x9e1804].name || "").includes(_0x4f68eb) && (_0x33afe8[_0x9e1804].artists || "").includes(_0x512d83)) {
          _0x4d7c8e = _0x9e1804 + 1;
          break;
        }
      }
    }
    const _0x4d462d = await _0x4fd82a("https://cyapi.top/API/netease.php", {
      apikey: _0x14f95e,
      msg: _0x499ba9,
      n: String(_0x4d7c8e),
      type: "json"
    });
    if (!_0x4d462d || !_0x3a4bfc(_0x4d462d.url)) {
      throw new Error("迟言无URL");
    }
    return _0x4214e2(_0x4d462d.url);
  }
  async function _0x528318(_0x4f99c1, _0x382917) {
    const _0xa1085e = _0x86b150(_0x4f99c1, "wy");
    const _0x21c747 = {
      master: "jymaster",
      jymaster: "jymaster",
      atmos: "jyeffect",
      atmos_plus: "lossless",
      sky: "lossless",
      jyeffect: "lossless",
      hires: "hires",
      flac24bit: "hires",
      flac: "lossless",
      "320k": "exhigh",
      "128k": "standard"
    };
    const _0x4b6abd = await _0x52dfe3("https://musicserver.haitangw.cc/v1/music/resolve-url", {
      source: "wy",
      rid: _0xa1085e,
      level: _0x21c747[_0x382917] || "exhigh"
    }, {
      "User-Agent": "Mozilla/5.0"
    });
    const _0x338eea = _0xa11113(_0x4b6abd, ["data.url"]);
    if (!_0x338eea) {
      throw new Error("长青海棠无URL");
    }
    return _0x338eea;
  }
  async function _0x213bfb(_0x3ae2ae, _0x51c61e) {
    const _0xfb07b = _0x86b150(_0x3ae2ae, "wy");
    const _0x399412 = {
      master: "jymaster",
      jymaster: "jymaster",
      atmos: "sky",
      atmos_plus: "lossless",
      sky: "sky",
      jyeffect: "jyeffect",
      hires: "hires",
      flac24bit: "hires",
      flac: "lossless",
      "320k": "exhigh",
      "128k": "standard"
    };
    const _0x104f1f = _0x399412[_0x51c61e];
    if (!_0x104f1f) {
      throw new Error("海棠(net)不支持 " + _0x51c61e);
    }
    const _0x59e6c3 = await _0x4fd82a("https://musicapi.haitangw.net/music/wy_song_kw.php", {
      type: "json",
      id: _0xfb07b,
      level: _0x104f1f
    });
    const _0x1bee7c = _0x59e6c3?.data?.url;
    if (!_0x3a4bfc(_0x1bee7c)) {
      throw new Error("海棠(net)无URL");
    }
    return _0x4214e2(_0x1bee7c);
  }
  async function _0x247f9f(_0x4fff98, _0x1ce115) {
    const _0x114eb1 = _0x86b150(_0x4fff98, "wy");
    const _0xc3301f = {
      master: "jymaster",
      jymaster: "jymaster",
      atmos: "sky",
      atmos_plus: "lossless",
      sky: "sky",
      jyeffect: "jyeffect",
      hires: "hires",
      flac24bit: "hires",
      flac: "lossless",
      "320k": "exhigh",
      "128k": "standard"
    };
    const _0x5d6224 = _0xc3301f[_0x1ce115];
    if (!_0x5d6224) {
      throw new Error("海棠(cc)不支持 " + _0x1ce115);
    }
    const _0xd04ac8 = await _0x4fd82a("https://music.haitangw.cc/music/wy_song_kw.php", {
      type: "json",
      id: _0x114eb1,
      level: _0x5d6224
    });
    const _0x19f05c = _0xd04ac8?.data?.url;
    if (!_0x3a4bfc(_0x19f05c)) {
      throw new Error("海棠(cc)无URL");
    }
    return _0x4214e2(_0x19f05c);
  }
  async function _0x12f6b4(_0x1b99b4, _0x4c1b73) {
    const _0x382d87 = _0x86b150(_0x1b99b4, "wy");
    const _0x4bf0fc = await _0x4fd82a("http://103.79.184.97/api/music/url", {
      platform: "wy",
      songId: _0x382d87,
      quality: _0x4c1b73,
      key: _0xa6236c
    }, {
      "User-Agent": "lx-music-mobile/2.0.0",
      "X-Card-Key": _0xa6236c
    });
    const _0x3ceab3 = _0xa11113(_0x4bf0fc, ["url", "data.url", "data"]);
    if (!_0x3ceab3) {
      throw new Error("HYW无URL");
    }
    return _0x3ceab3;
  }
  async function _0x517731(_0x206f06, _0x292d64) {
    const _0x72e691 = _0x86b150(_0x206f06, "wy");
    const _0x884703 = {
      hires: "hires",
      flac: "flac",
      "320k": "320k",
      "128k": "128k"
    };
    const _0x2341ca = _0x884703[_0x292d64];
    if (!_0x2341ca) {
      throw new Error("星海(wy)不支持 " + _0x292d64);
    }
    const _0x5d7eef = await _0x3ec798();
    const _0x492834 = await _0x4fd82a("https://yy1.zddyr.top/lx/api/", {
      source: "wy",
      songmid: _0x72e691,
      quality: _0x2341ca
    }, {
      "X-Token": _0x5d7eef,
      "X-Client": "XingHaiMusicSource/v3.2.17 (Android)",
      "User-Agent": "lx-music"
    });
    const _0x35a713 = _0xa11113(_0x492834, ["url", "data.url"]);
    if (!_0x35a713) {
      throw new Error("星海(wy)无URL");
    }
    return _0x35a713;
  }
  async function _0x20a2bd(_0x1a4610, _0x37e365) {
    const _0x5942ad = _0x86b150(_0x1a4610, "wy");
    const _0x5af757 = {
      "128k": "standard",
      "320k": "exhigh",
      flac: "lossless",
      flac24bit: "hires"
    };
    const _0x1b9ab7 = _0x5af757[_0x37e365];
    if (!_0x1b9ab7) {
      throw new Error("芩鬼鬼不支持 " + _0x37e365);
    }
    const _0x2e29c0 = await _0x4fd82a("https://api.cenguigui.cn/api/netease/music_v1.php", {
      id: _0x5942ad,
      type: "json",
      level: _0x1b9ab7
    });
    const _0x413fac = _0xa11113(_0x2e29c0, ["data.url"]);
    if (!_0x413fac) {
      throw new Error("芩鬼鬼无URL");
    }
    return _0x413fac;
  }
  async function _0xc1136c(_0x510555, _0x3d413e) {
    const _0x1a9b21 = _0x86b150(_0x510555, "wy");
    const _0x50835b = {
      "128k": "128",
      "320k": "320",
      flac: "999",
      flac24bit: "999",
      hires: "1999",
      atmos: "2999",
      master: "9999"
    };
    const _0x9f908c = _0x50835b[_0x3d413e] || "320";
    const _0x905a67 = `https://metingapi.nanorocky.top/?server=netease&type=url&br=${_0x9f908c}&id=${_0x1a9b21}`;
    return new Promise((_0x20b6b2, _0x3d1f20) => {
      _0x22be7(_0x905a67, {
        method: "GET",
        timeout: 8000,
        headers: {
          Range: "bytes=0-10",
          "User-Agent": "Mozilla/5.0"
        }
      }, (_0xaefa5a, _0x43747b) => {
        if (_0xaefa5a) {
          return _0x20b6b2(_0x905a67);
        }
        if (_0x43747b.statusCode === 200 || _0x43747b.statusCode === 206) {
          return _0x20b6b2(_0x905a67);
        }
        _0x3d1f20(new Error("nanorocky状态码异常: " + _0x43747b.statusCode));
      });
    });
  }
  async function _0x21d6af(_0x11e48a, _0x54835b) {
    const _0x54a7f4 = _0x86b150(_0x11e48a, "wy");
    const _0x3fca14 = {
      master: "jymaster",
      atmos: "sky",
      hires: "hires",
      flac24bit: "lossless",
      flac: "lossless",
      "320k": "exhigh",
      "128k": "standard"
    };
    const _0x254e3e = _0x3fca14[_0x54835b] || "standard";
    const _0xc4269a = await _0x22be7(`https://api.bugpk.com/api/163_music?type=json&ids=${_0x54a7f4}&level=${_0x254e3e}`, {
      method: "GET",
      timeout: 15000
    });
    if (_0xc4269a.body && _0xc4269a.body.status === 200 && _0xc4269a.body.url) {
      return _0x4214e2(_0xc4269a.body.url);
    }
    throw new Error("BugPk无有效URL");
  }
  async function _0x384d04(_0x45ed75, _0x3f285d) {
    const _0xff70ff = _0x86b150(_0x45ed75, "wy");
    if (!_0xff70ff) {
      throw new Error("gdstudio缺ID");
    }
    const _0x2a0627 = {
      "128k": 128,
      "320k": 320,
      flac: 1411
    };
    const _0x218362 = _0x2a0627[_0x3f285d] || 1411;
    const _0x16aa2f = {
      use_xbridge3: "true",
      loader_name: "forest",
      need_sec_link: "1",
      sec_link_scene: "im",
      theme: "light",
      types: "url",
      source: "netease",
      id: _0xff70ff
    };
    const _0x310f2f = "https://music-api.gdstudio.xyz/api.php";
    async function _0xed7605(_0x395d4d) {
      const _0x42371d = await _0x4fd82a(_0x310f2f, Object.assign({
        br: _0x395d4d
      }, _0x16aa2f));
      if (!_0x42371d || !_0x3a4bfc(_0x42371d.url)) {
        throw new Error("gdstudio无URL");
      }
      return _0x42371d.url;
    }
    try {
      return await _0xed7605(_0x218362);
    } catch (_0x20b6ea) {
      await new Promise(function (_0x344f74) {
        setTimeout(_0x344f74, 1200);
      });
      try {
        return await _0xed7605(_0x218362);
      } catch (_0x1d0650) {
        if (_0x218362 !== 320) {
          try {
            return await _0xed7605(320);
          } catch (_0x3c1702) {}
        }
        if (_0x218362 !== 128) {
          try {
            return await _0xed7605(128);
          } catch (_0x58a1ce) {}
        }
        throw new Error("gdstudio失败");
      }
    }
  }
  async function _0x33ede8(_0x286821, _0x151b1c) {
    const _0x41c093 = _0x86b150(_0x286821, "wy");
    const _0xdbe8bb = {
      master: "jymaster",
      jymaster: "jymaster",
      atmos_plus: "jyeffect",
      atmos: "jyeffect",
      sky: "sky",
      jyeffect: "jyeffect",
      flac24bit: "hires",
      hires: "hires",
      flac: "lossless",
      "320k": "exhigh",
      "128k": "standard"
    };
    const _0x1abb98 = _0xdbe8bb[_0x151b1c];
    if (!_0x1abb98) {
      throw new Error("LeiZ不支持");
    }
    const _0x3d0531 = `https://api.bileizhen.top/api/netease?id=${_0x41c093}&level=${_0x1abb98}`;
    return new Promise((_0x493c0e, _0x445fc2) => {
      _0x29d314(_0x3d0531, {
        method: "GET",
        headers: {
          Range: "bytes=0-0",
          "User-Agent": "Mozilla/5.0"
        },
        timeout: 4000
      }, function (_0x31084b, _0x8da27) {
        if (_0x31084b || !_0x8da27 || !_0x8da27.url || _0x8da27.url === _0x3d0531) {
          return _0x445fc2(new Error("LeiZ无URL"));
        }
        _0x493c0e(_0x8da27.url);
      });
    });
  }
  async function _0x57ca66(_0x11ef5e, _0x87807a) {
    const _0x30006a = _0x86b150(_0x11ef5e, "wy");
    const _0x2fd69f = {
      master: "jymaster",
      jymaster: "jymaster",
      atmos_plus: "lossless",
      atmos: "jyeffect",
      sky: "sky",
      jyeffect: "jyeffect",
      flac24bit: "hires",
      hires: "hires",
      flac: "lossless",
      "320k": "exhigh",
      "128k": "standard"
    };
    const _0x306cb8 = _0x2fd69f[_0x87807a];
    if (!_0x306cb8) {
      throw new Error("KangQi不支持");
    }
    const _0x4fa11e = await _0x4fd82a("https://ncm.kangqiovo.com/Song_V1", {
      id: _0x30006a,
      level: _0x306cb8,
      type: "json"
    });
    const _0x518b3d = _0xa11113(_0x4fa11e, ["url", "data.url"]);
    if (!_0x518b3d) {
      throw new Error("KangQi无URL");
    }
    return _0x518b3d;
  }
  async function _0x3aef74(_0x5b39e3, _0x3b24f2) {
    const _0x9278fd = _0x86b150(_0x5b39e3, "wy");
    const _0x365151 = {
      flac24bit: "hires",
      hires: "hires",
      flac: "lossless",
      "320k": "exhigh",
      "128k": "standard"
    };
    const _0x381388 = _0x365151[_0x3b24f2];
    if (!_0x381388) {
      throw new Error("雨棠小屋不支持");
    }
    const _0x336ecb = await _0x4fd82a("https://api.yutangxiaowu.cn/api/music/Song_V1", {
      url: _0x9278fd,
      level: _0x381388,
      type: "json"
    });
    const _0xe68ea9 = _0xa11113(_0x336ecb, ["url", "data.url"]);
    if (!_0xe68ea9) {
      throw new Error("雨棠小屋无URL");
    }
    return _0xe68ea9;
  }
  async function _0x4d926d(_0x4a627e, _0x581e37) {
    const _0x2f8132 = _0x86b150(_0x4a627e, "wy");
    if (!_0x2f8132) {
      throw new Error("明明音乐缺ID");
    }
    const _0x5bff76 = await _0x4e1a1e("https://music.lzmhhh.com/api/music/url", {
      id: _0x2f8132,
      type: "wy"
    }, {
      Referer: "https://music.lzmhhh.com/"
    });
    const _0x2746aa = _0xa11113(_0x5bff76, ["url", "data.url", "data"]);
    if (!_0x2746aa) {
      throw new Error("明明音乐无URL");
    }
    return _0x2746aa;
  }
  async function _0x37d83a(_0x8a2cf3, _0x2777b4) {
    const _0x48a054 = _0x86b150(_0x8a2cf3, "kg");
    if (!_0x48a054) {
      throw new Error("迟言缺 hash");
    }
    const _0x1a50cf = {
      "128k": "128",
      "320k": "320",
      flac: "flac"
    };
    const _0x4e8e56 = _0x1a50cf[_0x2777b4] || "320";
    const _0x16bcb2 = await _0x4fd82a("https://cyapi.top/API/kugou_music.php", {
      apikey: _0x14f95e,
      id: _0x48a054,
      quality: _0x4e8e56
    });
    const _0x570bf3 = _0x16bcb2 && _0x16bcb2.data && _0x16bcb2.data.url;
    if (!_0x3a4bfc(_0x570bf3)) {
      throw new Error("迟言无URL");
    }
    return _0x4214e2(_0x570bf3);
  }
  async function _0x5dfddf(_0xa9f598, _0x10196f) {
    const _0x3c6dbc = _0x86b150(_0xa9f598, "kg");
    const _0x4524e7 = {
      master: "master",
      jymaster: "jymaster",
      hires: "hires",
      atmos: "atmos",
      flac24bit: "flac24bit",
      flac: "lossless",
      "320k": "320k",
      "128k": "128k"
    };
    const _0x2128c4 = _0x4524e7[_0x10196f] || "320k";
    const _0xafa6d4 = await _0x52dfe3("https://musicserver.haitangw.cc/v1/music/resolve-url", {
      source: "kg",
      rid: _0x3c6dbc,
      level: _0x2128c4
    }, {
      "User-Agent": "Mozilla/5.0"
    });
    const _0xf3c748 = _0xa11113(_0xafa6d4, ["data.url"]);
    if (!_0xf3c748) {
      throw new Error("长青海棠无URL");
    }
    return _0xf3c748;
  }
  async function _0xe8361c(_0x3d54fc, _0x489cb3) {
    const _0xd78e4e = _0x86b150(_0x3d54fc, "kg");
    const _0x459e84 = {
      master: "master",
      hires: "hires",
      flac24bit: "hires",
      flac: "flac",
      "320k": "320k",
      "128k": "128k"
    };
    const _0x553abe = _0x459e84[_0x489cb3] || "320k";
    const _0x46ee05 = await _0x3ec798();
    const _0x4a142a = await _0x4fd82a("https://yy1.zddyr.top/lx/api/", {
      source: "kg",
      mainHash: _0xd78e4e,
      quality: _0x553abe
    }, {
      "X-Token": _0x46ee05,
      "X-Client": "XingHaiMusicSource/v3.2.17 (Android)",
      "User-Agent": "lx-music"
    });
    if (!_0x4a142a || !_0x3a4bfc(_0x4a142a.url)) {
      throw new Error("星海无URL");
    }
    return _0x4214e2(_0x4a142a.url);
  }
  async function _0x42d897(_0x23a825, _0x5ab23e) {
    const _0x2c8d08 = _0x86b150(_0x23a825, "kg");
    const _0xc5b825 = {
      master: "master",
      hires: "hires",
      flac24bit: "hires",
      flac: "flac",
      "320k": "320k",
      "128k": "128k"
    };
    const _0x52bb69 = _0xc5b825[_0x5ab23e] || "320k";
    const _0x510724 = "http://103.79.184.97/api/music/url?source=kg&songId=" + encodeURIComponent(_0x2c8d08) + "&quality=" + encodeURIComponent(_0x52bb69) + "&key=" + encodeURIComponent(_0xa6236c);
    const _0x1cb3c5 = await _0x22be7(_0x510724, {
      method: "GET",
      headers: {
        "User-Agent": "Mozilla/5.0",
        "X-Card-Key": _0xa6236c
      },
      timeout: 3000
    });
    const _0x925e2a = _0xa11113(_0x1cb3c5.body, ["url", "data.url"]);
    if (!_0x925e2a) {
      throw new Error("HYW无URL");
    }
    return _0x925e2a;
  }
  async function _0x3ca724(_0x58b4ce) {
    const _0x7da7b1 = "http://search.kuwo.cn/r.s?client=kt&all=" + encodeURIComponent(_0x58b4ce) + "&pn=0&rn=30&uid=794762570&ver=kwplayer_ar_9.2.2.1&vipver=1&show_copyright_off=1&newver=1&ft=music&cluster=0&strategy=2012&encoding=utf8&rformat=json&vermerge=1&mobi=1&issubtitle=1&_=" + Date.now();
    try {
      let _0x1d8658 = await _0x4fd82a(_0x7da7b1, null, {
        "User-Agent": "Mozilla/5.0"
      });
      if (typeof _0x1d8658 === "string") {
        let _0x306969 = _0x1d8658.trim();
        if (_0x306969.charAt(0) === "(") {
          _0x306969 = _0x306969.slice(1);
        }
        if (_0x306969.charAt(_0x306969.length - 1) === ")") {
          _0x306969 = _0x306969.slice(0, -1);
        }
        try {
          _0x1d8658 = JSON.parse(_0x306969);
        } catch (_0x184d80) {
          return [];
        }
      }
      const _0x106bc4 = _0x1d8658 && _0x1d8658.abslist ? _0x1d8658.abslist : [];
      return _0x106bc4.map(_0x5c6431 => ({
        id: _0x5c6431.MUSICRID ? String(_0x5c6431.MUSICRID).replace(/^MUSIC_/, "") : _0x5c6431.DC_TARGETID || _0x5c6431.rid || "",
        title: _0x5c6431.SONGNAME || _0x5c6431.NAME || "",
        artist: _0x5c6431.ARTIST || _0x5c6431.FARTIST || "",
        duration: Number(_0x5c6431.DURATION || 0) * 1000
      }));
    } catch (_0x1a8fbc) {
      return [];
    }
  }
  async function _0x3a25be(_0x1dc5b9) {
    const _0x4c95b1 = "https://music.163.com/api/cloudsearch/pc?s=" + encodeURIComponent(_0x1dc5b9) + "&type=1&limit=30&offset=0";
    try {
      let _0x2e96c7 = await _0x4fd82a(_0x4c95b1, null, {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        Referer: "https://music.163.com/"
      });
      if (typeof _0x2e96c7 === "string") {
        try {
          _0x2e96c7 = JSON.parse(_0x2e96c7);
        } catch (_0x355e87) {
          return [];
        }
      }
      const _0xba560f = _0x2e96c7 && _0x2e96c7.result && _0x2e96c7.result.songs || [];
      if (!Array.isArray(_0xba560f)) {
        return [];
      }
      return _0xba560f.map(_0x362197 => ({
        id: String(_0x362197.id),
        title: _0x362197.name || "",
        artist: (_0x362197.ar || _0x362197.artists || []).map(_0x29f7d1 => _0x29f7d1.name).filter(Boolean).join("&"),
        duration: Number(_0x362197.dt || 0)
      }));
    } catch (_0x2de283) {
      return [];
    }
  }
  async function _0x1c2b6b(_0xfe3a5) {
    const _0x2758ad = "https://c.y.qq.com/soso/fcgi-bin/client_search_cp?n=30&w=" + encodeURIComponent(_0xfe3a5);
    try {
      const _0x4cdb95 = await _0x22be7(_0x2758ad, {
        method: "GET",
        headers: {
          "User-Agent": "Mozilla/5.0"
        }
      });
      let _0x19956d = _0x4cdb95.body;
      if (typeof _0x19956d === "string") {
        const _0x2cdd91 = _0x19956d.trim();
        if (_0x2cdd91.indexOf("callback(") === 0) {
          const _0x149692 = _0x2cdd91.replace(/^callback\(/, "").replace(/\);?$/, "");
          try {
            _0x19956d = JSON.parse(_0x149692);
          } catch (_0x4bc687) {
            return [];
          }
        } else {
          try {
            _0x19956d = JSON.parse(_0x2cdd91);
          } catch (_0x54903a) {
            return [];
          }
        }
      }
      if (!_0x19956d || typeof _0x19956d !== "object") {
        return [];
      }
      const _0x34f306 = _0x19956d.data && _0x19956d.data.song && _0x19956d.data.song.list;
      if (!Array.isArray(_0x34f306)) {
        return [];
      }
      return _0x34f306.map(_0x13538c => ({
        songmid: String(_0x13538c.mid || _0x13538c.songmid || ""),
        title: _0x13538c.songname || "",
        artist: Array.isArray(_0x13538c.singer) ? _0x13538c.singer.map(_0xdfe771 => _0xdfe771.name).filter(Boolean).join("&") : "",
        duration: Number(_0x13538c.interval || 0) * 1000
      }));
    } catch (_0x3a4250) {
      _0x48d290("[搜索QQ] 异常: " + _0x3a4250.message);
      return [];
    }
  }
  async function _0x409974(_0x2b6225, _0x1fe98b, _0x4af88d) {
    if (_0x2b6225.__in_fallback) {
      throw new Error("已在兜底中，禁止递归");
    }
    const _0xd92464 = Object.assign({}, _0x2b6225, {
      __in_fallback: true
    });
    await new Promise(_0x56bbb9 => setTimeout(_0x56bbb9, _0x4af88d.delay));
    if (_0xd92464.__is_resolved) {
      throw new Error("静默退出");
    }
    const _0xd407d7 = _0xd92464.title || _0xd92464.name || "";
    const _0x15333b = _0xd92464.artist || _0xd92464.singer || "";
    if (!_0xd407d7 || !_0x15333b) {
      throw new Error("缺少歌名或歌手");
    }
    let _0x7c886b = 0;
    if (_0xd92464.interval) {
      if (typeof _0xd92464.interval === "string" && _0xd92464.interval.indexOf(":") > -1) {
        const _0x19dc22 = _0xd92464.interval.split(":");
        if (_0x19dc22.length === 2) {
          _0x7c886b = (parseInt(_0x19dc22[0], 10) * 60 + parseInt(_0x19dc22[1], 10)) * 1000;
        }
      } else {
        _0x7c886b = Number(_0xd92464.interval || 0);
        if (_0x7c886b > 0 && _0x7c886b < 10000) {
          _0x7c886b *= 1000;
        }
      }
    }
    const _0x4aff53 = String(_0x15333b).split(/[\/&、,，]/)[0].trim();
    const _0x3b0a1b = _0x26ed9c => String(_0x26ed9c || "").replace(/&nbsp;/g, " ").replace(/<[^>]+>/g, "").trim();
    const _0xd7e65f = _0x1ce9a2 => _0x3b0a1b(_0x1ce9a2).toLowerCase().replace(/[\s\u3000]+/g, "");
    const _0xa4196e = _0xd7e65f(_0xd407d7);
    const _0x418a99 = _0xd7e65f(_0x4aff53);
    if (!_0xa4196e || !_0x418a99) {
      throw new Error("歌名或歌手为空");
    }
    function _0x1baff1(_0x2b86fb, _0x3ed781) {
      let _0x4c933a = _0x2b86fb.split("");
      let _0x101d3e = _0x3ed781.split("");
      let _0x5f43f = 0;
      for (let _0x4267c2 = 0; _0x4267c2 < _0x4c933a.length; _0x4267c2++) {
        const _0x234d67 = _0x101d3e.indexOf(_0x4c933a[_0x4267c2]);
        if (_0x234d67 !== -1) {
          _0x5f43f++;
          _0x101d3e.splice(_0x234d67, 1);
        }
      }
      return _0x5f43f;
    }
    function _0x4d81ee(_0x1f110b, _0x46a1ca) {
      if (!_0x1f110b || !_0x46a1ca) {
        return 0;
      }
      if (_0x1f110b === _0x46a1ca) {
        return 1;
      }
      const _0x20a484 = _0x1baff1(_0x1f110b, _0x46a1ca);
      if (_0x20a484 === 0) {
        return 0;
      }
      const _0x8a547d = _0x1f110b.length + _0x46a1ca.length - _0x20a484;
      return _0x20a484 / _0x8a547d;
    }
    function _0x5dbfdf(_0x53a605) {
      let _0x31feb7 = null;
      let _0x352d47 = -1;
      for (let _0x3ac06d = 0; _0x3ac06d < _0x53a605.length; _0x3ac06d++) {
        const _0x40e275 = _0x53a605[_0x3ac06d];
        const _0x19f08a = _0x40e275.songmid || _0x40e275.id || _0x40e275.rid;
        if (!_0x19f08a) {
          continue;
        }
        const _0x31024d = _0xd7e65f(_0x40e275.title || "");
        const _0x51ac9a = _0xd7e65f(_0x40e275.artist || "");
        const _0x48c5d3 = Number(_0x40e275.duration || 0);
        const _0xdeb482 = _0x7c886b > 0 && _0x48c5d3 > 0 ? Math.abs(_0x48c5d3 - _0x7c886b) : -1;
        if (_0x7c886b > 0 && _0x48c5d3 > 0 && _0xdeb482 > 1500) {
          continue;
        }
        const _0xd7eea5 = _0x4d81ee(_0xa4196e, _0x31024d);
        const _0x1a5e83 = _0x4d81ee(_0x418a99, _0x51ac9a);
        const _0x46fe4a = _0xd7eea5 >= 0.3 && _0x1a5e83 >= 0.2;
        const _0x4406a2 = _0x3ac06d <= 2 && _0x7c886b > 0 && _0x48c5d3 > 0 && _0xdeb482 <= 150 && _0xd7eea5 >= 0.1 && _0x1a5e83 >= 0.3;
        const _0x1c0dc9 = _0x3ac06d <= 2 && _0x7c886b > 0 && _0x48c5d3 > 0 && _0xdeb482 <= 150 && _0xd7eea5 >= 0.8;
        if (!_0x46fe4a && !_0x4406a2 && !_0x1c0dc9) {
          continue;
        }
        const _0x4c49ac = (_0xd7eea5 + _0x1a5e83) / 2;
        if (_0x4c49ac > _0x352d47) {
          _0x352d47 = _0x4c49ac;
          _0x31feb7 = {
            id: _0x19f08a,
            title: _0x40e275.title || "",
            artist: _0x40e275.artist || ""
          };
        }
      }
      return _0x31feb7;
    }
    const _0x6f74f1 = {
      tx: "QQ",
      wy: "网易",
      kg: "酷狗",
      kw: "酷我",
      mg: "咪咕"
    };
    const _0x12c68e = "[" + (_0x6f74f1[_0x4af88d.platform] || _0x4af88d.platform) + "兜底]";
    let _0x2ab86c = null;
    const _0xee1b61 = await _0x4af88d.search(_0xd407d7 + " " + _0x4aff53);
    if (_0xee1b61 && _0xee1b61.length) {
      _0x2ab86c = _0x5dbfdf(_0xee1b61);
      if (_0x2ab86c) {
        _0x48d290(_0x12c68e + " L1(歌曲+歌手) 命中 → " + _0x2ab86c.title + " - " + _0x2ab86c.artist);
      }
    }
    if (!_0x2ab86c) {
      const _0xb88b05 = await _0x4af88d.search(_0x4aff53);
      if (_0xb88b05 && _0xb88b05.length) {
        _0x2ab86c = _0x5dbfdf(_0xb88b05);
        if (_0x2ab86c) {
          _0x48d290(_0x12c68e + " L2(歌手) 命中 → " + _0x2ab86c.title + " - " + _0x2ab86c.artist);
        }
      }
    }
    if (!_0x2ab86c) {
      _0x48d290(_0x12c68e + " 未匹配到合适音源");
      throw new Error("未匹配到合适音源");
    }
    if (_0xd92464.__is_resolved) {
      throw new Error("静默退出");
    }
    const _0x12ae05 = _0x4af88d.makeMi(_0xd92464, _0x2ab86c.id);
    return await _0x4af88d.getUrl(_0x12ae05, _0x1fe98b);
  }
  async function _0xe8f4ee(_0x3cfdf7, _0x1df3a1) {
    return await _0x409974(_0x3cfdf7, _0x1df3a1, {
      platform: "kw",
      delay: _0x1b5d15,
      search: _0x3ca724,
      getUrl: _0x51cee7,
      makeMi: (_0x528dce, _0x1de7e4) => Object.assign({}, _0x528dce, {
        rid: _0x1de7e4,
        songmid: _0x1de7e4,
        id: "kw_" + _0x1de7e4,
        source: "kw"
      })
    });
  }
  async function _0x2dee69(_0x125821, _0x2ba7ad) {
    return await _0x409974(_0x125821, _0x2ba7ad, {
      platform: "wy",
      delay: _0xa75eb0,
      search: _0x3a25be,
      getUrl: _0x41d860,
      makeMi: (_0x5f24b5, _0x51da0e) => {
        const _0x1ec66d = Object.assign({}, _0x5f24b5, {
          songmid: _0x51da0e,
          id: "wy_" + _0x51da0e,
          source: "wy"
        });
        delete _0x1ec66d._types;
        return _0x1ec66d;
      }
    });
  }
  async function _0x4beb45(_0x5c94b6, _0x3f00d8) {
    return await _0x409974(_0x5c94b6, _0x3f00d8, {
      platform: "tx",
      delay: _0x44b233,
      search: _0x1c2b6b,
      getUrl: _0x49ebfb,
      makeMi: (_0x13dc66, _0x80cea) => {
        const _0x1e060d = Object.assign({}, _0x13dc66, {
          songmid: _0x80cea,
          mid: _0x80cea,
          id: "tx_" + _0x80cea,
          source: "tx"
        });
        delete _0x1e060d._types;
        return _0x1e060d;
      }
    });
  }
  async function _0x4e01fb(_0x1b99c5, _0x33233e) {
    const _0x1a903b = _0x86b150(_0x1b99c5, "kw");
    const _0x1b3ce2 = {
      master: "20900kmflac",
      atmos_plus: "20501kmflac",
      atmos: "20201kmflac",
      hires: "2000kflac",
      flac24bit: "2000kflac",
      flac: "2000kflac",
      "320k": "320kmp3",
      "128k": "128kmp3"
    };
    const _0xb22ab4 = await _0x4fd82a("http://nmobi.kuwo.cn/mobi.s", {
      f: "web",
      user: 0,
      source: "kwplayerhd_ar_6.6.6.6_tianbao_T1A_qirui.apk",
      type: "convert_url_with_sign",
      rid: _0x1a903b,
      br: _0x1b3ce2[_0x33233e] || "320kmp3"
    }, {
      "User-Agent": "Mozilla/5.0 (Linux; Android) AppleWebKit/537.36"
    });
    const _0x3a5699 = _0xa11113(_0xb22ab4, ["data.url"]);
    if (!_0x3a5699) {
      throw new Error("酷我手机无URL");
    }
    return _0x3a5699;
  }
  async function _0x39b093(_0x4775ad, _0x1eae97) {
    const _0x56aaaa = _0x86b150(_0x4775ad, "kw");
    const _0x1fce3b = {
      "128k": "128kmp3",
      "320k": "320kmp3",
      flac: "2000kflac",
      flac24bit: "2000kflac",
      hires: "2000kflac"
    };
    const _0x1a3340 = await _0x4fd82a("http://mobi.kuwo.cn/mobi.s", {
      f: "web",
      user: 0,
      source: "kwplayercar_ar_6.0.0.9_B_jiakong_vh.apk",
      type: "convert_url_with_sign",
      br: _0x1fce3b[_0x1eae97] || "320kmp3",
      sig: 0,
      rid: _0x56aaaa
    }, {
      "User-Agent": "Mozilla/5.0 (Linux; Android) AppleWebKit/537.36"
    });
    const _0x16ee45 = _0xa11113(_0x1a3340, ["data.url"]);
    if (!_0x16ee45) {
      throw new Error("酷我车机无URL");
    }
    return _0x16ee45;
  }
  async function _0x1f979b(_0x2000d8, _0x1f1be8) {
    const _0x5d1335 = _0x86b150(_0x2000d8, "kw");
    const _0x344fea = {
      master: "master",
      atmos_plus: "atmos_plus",
      atmos: "atmos"
    };
    const _0x57f50b = _0x344fea[_0x1f1be8];
    if (!_0x57f50b) {
      throw new Error("酷我专线不支持 " + _0x1f1be8);
    }
    return "http://175.27.166.236:8928/kwstream?id=" + encodeURIComponent(_0x5d1335) + "&level=" + encodeURIComponent(_0x57f50b) + "&stream=1";
  }
  async function _0x3c9c1f(_0xc14be, _0x25df22) {
    const _0x45834c = _0x86b150(_0xc14be, "kw");
    const _0x5257db = {
      master: "master",
      atmos_plus: "atmos_plus",
      atmos: "atmos"
    };
    const _0x32e5b2 = _0x5257db[_0x25df22];
    if (!_0x32e5b2) {
      throw new Error("长青海棠(kw)不支持 " + _0x25df22);
    }
    const _0x3987ed = await _0x52dfe3("https://musicserver.haitangw.cc/v1/music/resolve-url", {
      source: "kw",
      rid: _0x45834c,
      level: _0x32e5b2
    }, {
      "User-Agent": "Mozilla/5.0"
    });
    const _0xb74392 = _0xa11113(_0x3987ed, ["data.url"]);
    if (!_0xb74392) {
      throw new Error("长青海棠(kw)无URL");
    }
    return _0xb74392;
  }
  async function _0x101c3e(_0x60e52f, _0x18652e) {
    const _0x2662fa = {
      "128k": "PQ",
      "320k": "HQ",
      flac: "SQ",
      flac24bit: "SQ",
      hires: "SQ",
      master: "SQ",
      atmos: "SQ",
      atmos_plus: "SQ"
    };
    const _0x467102 = _0x2662fa[_0x18652e] || "HQ";
    const _0x109004 = await _0x1e214a(_0x60e52f);
    const _0xd8db43 = await _0x4fd82a("http://101.200.224.166/musicfree/index.php", {
      key: _0x37104c,
      action: "musicSource",
      id: _0x109004,
      quality: _0x467102
    });
    if (!_0xd8db43 || !_0x3a4bfc(_0xd8db43.url)) {
      throw new Error("温部署无URL");
    }
    return _0x4214e2(_0xd8db43.url);
  }
  async function _0x274093(_0x4a9262, _0x4f7b7f) {
    const _0x2b9b9b = {
      "128k": "PQ",
      "320k": "HQ",
      flac: "SQ",
      flac24bit: "ZQ24",
      hires: "ZQ24",
      master: "ZQ32",
      atmos: "ZQ24",
      atmos_plus: "ZQ32"
    };
    const _0x3f5415 = _0x2b9b9b[_0x4f7b7f] || "HQ";
    const _0x4dddb4 = _0x4a9262 && _0x4a9262.copyrightId ? String(_0x4a9262.copyrightId) : "";
    if (!_0x4dddb4) {
      throw new Error("溯音缺 cid");
    }
    const _0x199ebd = [_0x4a9262 && (_0x4a9262.title || _0x4a9262.name), _0x4a9262 && (_0x4a9262.artist || _0x4a9262.singer)].filter(Boolean).join(" ").trim();
    if (!_0x199ebd) {
      throw new Error("溯音缺关键词");
    }
    const _0x140dde = async function () {
      const _0x48446d = await _0x4fd82a("https://oiapi.net/api/MiGu_Music", {
        msg: _0x199ebd,
        br: _0x3f5415,
        n: 1
      });
      if (!_0x48446d || _0x48446d.code !== 1 || !_0x48446d.data || !_0x3a4bfc(_0x48446d.data.url)) {
        throw new Error("极速无URL");
      }
      if (String(_0x48446d.data.copyrightId || "") !== _0x4dddb4) {
        throw new Error("极速 cid 不符");
      }
      return _0x48446d.data.url;
    }();
    const _0x678b43 = async function () {
      const _0x227299 = await _0x4fd82a("https://oiapi.net/api/MiGu_Music", {
        msg: _0x199ebd
      });
      if (!_0x227299 || _0x227299.code !== 1) {
        throw new Error("搜索失败");
      }
      let _0x2cc235 = Array.isArray(_0x227299.data) ? _0x227299.data : _0x227299.data && typeof _0x227299.data === "object" ? [_0x227299.data] : [];
      let _0x2ae7e6 = -1;
      for (let _0x271a26 = 0; _0x271a26 < _0x2cc235.length; _0x271a26++) {
        if (String(_0x2cc235[_0x271a26].copyrightId || "") === _0x4dddb4) {
          _0x2ae7e6 = _0x271a26;
          break;
        }
      }
      if (_0x2ae7e6 < 0) {
        throw new Error("无此 cid");
      }
      const _0x179486 = await _0x4fd82a("https://oiapi.net/api/MiGu_Music", {
        msg: _0x199ebd,
        br: _0x3f5415,
        n: _0x2ae7e6 + 1
      });
      if (!_0x179486 || _0x179486.code !== 1 || !_0x179486.data || !_0x3a4bfc(_0x179486.data.url)) {
        throw new Error("取链失败");
      }
      if (String(_0x179486.data.copyrightId || "") !== _0x4dddb4) {
        throw new Error("cid 不符");
      }
      return _0x179486.data.url;
    }();
    try {
      return await Promise.any([_0x140dde, _0x678b43]);
    } catch (_0x235c69) {
      throw new Error("溯音无源");
    }
  }
  async function _0x151048(_0x5af68e, _0x42023d) {
    const _0x2a0c95 = {
      "128k": "128k",
      "320k": "320k",
      flac: "flac",
      flac24bit: "flac",
      hires: "flac"
    };
    const _0x6b6302 = _0x2a0c95[_0x42023d] || "320k";
    const _0x3eaa7d = await _0x1e214a(_0x5af68e);
    const _0x1dd99c = await _0x3ec798();
    const _0x5bbfb9 = _0x5af68e && (_0x5af68e.title || _0x5af68e.name) || "";
    const _0x468d7e = _0x5af68e && (_0x5af68e.artist || _0x5af68e.singer) || "";
    const _0x17a758 = "https://yy1.zddyr.top/lx/api/?source=migu&name=" + encodeURIComponent(_0x5bbfb9) + "&singer=" + encodeURIComponent(_0x468d7e) + "&songmid=" + encodeURIComponent(_0x3eaa7d) + "&quality=" + encodeURIComponent(_0x6b6302);
    const _0x43f73d = await _0x4fd82a(_0x17a758, null, {
      "X-Token": _0x1dd99c,
      "X-Client": "XingHaiMusicSource/v3.2.17 (Android)",
      "User-Agent": "lx-music"
    });
    if (!_0x43f73d || !_0x3a4bfc(_0x43f73d.url)) {
      throw new Error("星海无URL");
    }
    return _0x4214e2(_0x43f73d.url);
  }
  async function _0x3ee416(_0x584806, _0x3eb683) {
    const _0x1c60ff = {
      "128k": "128k",
      "320k": "320k",
      flac: "flac",
      flac24bit: "flac",
      hires: "flac"
    };
    const _0x2bea31 = _0x1c60ff[_0x3eb683] || "320k";
    const _0xf58603 = await _0x1e214a(_0x584806);
    const _0x47de64 = "https://yy1.zddyr.top/lx/api/?source=migu&songmid=" + encodeURIComponent(_0xf58603) + "&quality=" + encodeURIComponent(_0x2bea31);
    const _0x326e39 = await _0x4fd82a(_0x47de64);
    if (!_0x326e39 || !_0x3a4bfc(_0x326e39.url)) {
      throw new Error("星海2无URL");
    }
    return _0x4214e2(_0x326e39.url);
  }
  function _0x4d4cd5(_0x1989c1, _0x169b0d) {
    _0x169b0d = _0x169b0d || 0;
    if (_0x169b0d > 6 || _0x1989c1 == null) {
      return null;
    }
    if (typeof _0x1989c1 === "string") {
      const _0x4ce0a5 = _0x1989c1.trim();
      if (/^https?:\/\//i.test(_0x4ce0a5)) {
        return _0x4ce0a5;
      } else {
        return null;
      }
    }
    if (typeof _0x1989c1 !== "object") {
      return null;
    }
    const _0x290dda = ["playUrl", "url", "musicUrl", "play_url", "src"];
    for (let _0x281375 = 0; _0x281375 < _0x290dda.length; _0x281375++) {
      const _0xd2cacd = _0x1989c1[_0x290dda[_0x281375]];
      if (_0xd2cacd && typeof _0xd2cacd === "string") {
        const _0x10ae41 = _0x4d4cd5(_0xd2cacd, _0x169b0d + 1);
        if (_0x10ae41) {
          return _0x10ae41;
        }
      }
    }
    const _0x242c35 = Object.keys(_0x1989c1).map(function (_0x234db3) {
      return _0x1989c1[_0x234db3];
    });
    for (let _0x546bfb = 0; _0x546bfb < _0x242c35.length; _0x546bfb++) {
      const _0x5ad3af = _0x4d4cd5(_0x242c35[_0x546bfb], _0x169b0d + 1);
      if (_0x5ad3af) {
        return _0x5ad3af;
      }
    }
    return null;
  }
  async function _0x4cf4cf(_0x32fb29, _0x289c3f) {
    const _0x5361e0 = String(_0x32fb29.id || _0x32fb29.songmid || "").replace(/^mg_/, "");
    if (!_0x5361e0) {
      throw new Error(" 缺 songId");
    }
    const _0x295548 = Array.from({
      length: 32
    }, () => Math.floor(Math.random() * 16).toString(16)).join("");
    const _0x24cc4c = {
      "User-Agent": "Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36",
      channel: "014000D",
      token: "",
      aversionid: _0x295548
    };
    async function _0xccf6b4(_0x419d4b) {
      const _0x1f457e = "https://app.c.nf.migu.cn/MIGUM2.0/strategy/listen-url/v2.4?netType=01&resourceType=E&songId=" + encodeURIComponent(_0x5361e0) + "&toneFlag=" + _0x419d4b;
      const _0x329241 = await _0x22be7(_0x1f457e, {
        method: "GET",
        headers: _0x24cc4c,
        timeout: 5000
      });
      const _0x29e296 = _0x329241.body;
      let _0x4d6af2 = null;
      if (_0x29e296 && _0x29e296.code === "000000") {
        _0x4d6af2 = _0x4d4cd5(_0x29e296.data) || _0x4d4cd5(_0x29e296);
      }
      if (!_0x3a4bfc(_0x4d6af2)) {
        let _0x48ce53 = "API 拒绝";
        if (_0x29e296 && _0x29e296.data && _0x29e296.data.dialogInfo) {
          _0x48ce53 = _0x29e296.data.dialogInfo.text || "无版权";
        } else if (_0x29e296 && _0x29e296.info) {
          _0x48ce53 = _0x29e296.info;
        }
        throw new Error(_0x48ce53);
      }
      return _0x4d6af2;
    }
    let _0x5b1176;
    try {
      _0x5b1176 = await _0xccf6b4("HQ");
    } catch (_0x84e08a) {
      _0x5b1176 = await _0xccf6b4("PQ");
    }
    return _0x4214e2(_0x5b1176);
  }
  async function _0x2ff724(_0x79b9b0, _0xb2656, _0x378393, _0x240a07, _0x348f4, _0x279094) {
    if (_0x79b9b0.length === 0) {
      throw new Error("无候选源");
    }
    const _0x55f09d = Date.now();
    const _0x317ab9 = _0x46ac91.indexOf(_0x378393) >= 0;
    const _0x36112b = _0x317ab9 ? _0x4cd23f(_0xb2656, _0x378393) : 0;
    return new Promise(function (_0x277b4e, _0x23dd84) {
      let _0x4a2bee = false;
      let _0x2aef67 = 0;
      let _0x5594e3 = 0;
      const _0x584828 = _0x79b9b0.length;
      const _0x41e9c6 = [];
      const _0x15e708 = [];
      _0x15e708.push(setTimeout(function () {
        if (_0x4a2bee) {
          return;
        }
        _0x4a2bee = true;
        _0x54f5c3();
        _0x23dd84(new Error(_0x240a07 + (_0x348f4 === "download" ? "严格模式" : "播放") + "全部失败: " + _0x41e9c6.join(" | ")));
      }, _0x279094));
      function _0x54f5c3() {
        for (let _0x1be94a = 0; _0x1be94a < _0x15e708.length; _0x1be94a++) {
          clearTimeout(_0x15e708[_0x1be94a]);
        }
        _0x15e708.length = 0;
      }
      function _0x5e3f53(_0x1cc6a6, _0x162a77) {
        if (_0x4a2bee) {
          return;
        }
        _0x41e9c6.push(_0x1cc6a6.sid + ":" + _0x162a77);
        _0x145fcb(_0x348f4, _0x4fc4a9(_0x1cc6a6.sid, _0x378393));
      }
      function _0x331950() {
        if (!_0x4a2bee && _0x5594e3 === _0x584828 && _0x2aef67 === 0) {
          _0x4a2bee = true;
          _0x54f5c3();
          _0x23dd84(new Error(_0x240a07 + (_0x348f4 === "download" ? "严格模式" : "播放") + "全部失败: " + _0x41e9c6.join(" | ")));
        }
      }
      function _0x50748d() {
        if (_0x4a2bee) {
          return;
        }
        for (let _0x15a579 = 0; _0x15a579 < _0x79b9b0.length; _0x15a579++) {
          const _0x53af23 = _0x79b9b0[_0x15a579];
          _0x15e708.push(setTimeout(function () {
            if (_0x4a2bee) {
              _0x5594e3++;
              _0x331950();
              return;
            }
            _0x5594e3++;
            _0x2aef67++;
            _0x5bd2af(_0x53af23).finally(() => {
              _0x2aef67--;
              _0x331950();
            });
          }, _0x15a579 * _0xfdd4ca));
        }
      }
      async function _0x5bd2af(_0x9ffa8d) {
        const _0x567e82 = Date.now() - _0x55f09d;
        const _0x51a92d = _0x279094 - _0x567e82;
        if (_0x51a92d <= 800) {
          _0x5e3f53(_0x9ffa8d, "总超时");
          return;
        }
        const _0x8e3b62 = _0x51a92d;
        if (!_0x4a2bee) {
          _0x48d290("  🔄 [" + _0x9ffa8d.sid + "] 尝试 | " + _0x378393 + " | 剩余总超时 " + _0x8e3b62 + "ms");
        }
        const _0x343ede = Date.now();
        let _0x9ab91a;
        try {
          _0x9ab91a = await Promise.race([_0x9ffa8d.fn(_0xb2656, _0x378393), new Promise(function (_0x530cbf, _0x5ac1f9) {
            setTimeout(function () {
              _0x5ac1f9(new Error("总超时"));
            }, _0x8e3b62);
          })]);
        } catch (_0xa1eaf8) {
          if (_0x4a2bee) {
            return;
          }
          _0x5e3f53(_0x9ffa8d, _0xa1eaf8.message);
          _0x48d290("  ❌ [" + _0x9ffa8d.sid + "] 失败 | " + _0xa1eaf8.message);
          return;
        }
        if (_0x4a2bee) {
          return;
        }
        if (!_0x3a4bfc(_0x9ab91a)) {
          _0x5e3f53(_0x9ffa8d, "无效URL");
          _0x48d290("  ❌ [" + _0x9ffa8d.sid + "] 无效URL");
          return;
        }
        if (_0x240a07 === "mg" && _0x5524e5) {
          const _0x3d055f = _0x396e6b[_0x378393] || [];
          if (_0x3d055f.length > 0) {
            let _0x47a1b3 = decodeURIComponent(_0x9ab91a);
            for (let _0x2ed471 = 0; _0x2ed471 < _0x3d055f.length; _0x2ed471++) {
              const _0x46f679 = _0x3d055f[_0x2ed471];
              if (_0x46f679.re.test(_0x47a1b3)) {
                _0x47a1b3 = _0x47a1b3.replace(_0x46f679.re, _0x46f679.to);
                _0x47a1b3 = _0x47a1b3.replace(/\.(mp3|m4a|flac|wav)(?=\?|$)/i, _0x46f679.ext);
                _0x9ab91a = encodeURI(_0x47a1b3);
                _0x48d290(`  🔄 [${_0x9ffa8d.sid}] 反推命中: ${_0x378393}`);
                break;
              }
            }
          }
        }
        if (_0x2e4c6a && !_0x2381d9(_0x9ab91a, _0x240a07)) {
          _0x5e3f53(_0x9ffa8d, "串台");
          _0x48d290("  ❌ [" + _0x9ffa8d.sid + "] 串台 | " + _0x9ab91a.slice(0, 80));
          return;
        }
        if (_0x43ffee && !_0x1eb0d3(_0x9ab91a, _0x378393)) {
          _0x5e3f53(_0x9ffa8d, "格式不符");
          let _0x456522 = "unknown";
          const _0x478d40 = _0x9ab91a.toLowerCase();
          if (_0x478d40.includes(".mflac")) {
            _0x456522 = "mflac";
          } else if (_0x478d40.includes("mgg")) {
            _0x456522 = "mgg";
          } else if (_0x478d40.includes(".mp3")) {
            _0x456522 = "mp3";
          } else if (_0x478d40.includes(".m4a")) {
            _0x456522 = "m4a";
          } else if (_0x478d40.includes("m800")) {
            _0x456522 = "m800";
          } else {
            const _0x20bbd7 = _0x478d40.match(/\.([a-z0-9]+)(?:\?|$)/);
            if (_0x20bbd7) {
              _0x456522 = _0x20bbd7[1];
            }
          }
          _0x48d290("  🚫 [" + _0x9ffa8d.sid + "] 格式不符 " + _0x378393 + " → " + _0x456522);
          return;
        }
        const _0x3c3588 = _0x36b250(_0x9ab91a);
        if (_0x3c3588) {
          _0x5e3f53(_0x9ffa8d, _0x3c3588);
          _0x48d290("  🚫 [" + _0x9ffa8d.sid + "] 拦截: " + _0x3c3588 + " → " + _0x9ab91a.slice(0, 80));
          return;
        }
        if (_0x5d58e4 && _0x317ab9) {
          let _0x1daf0e = await _0x5ef796(_0x9ab91a);
          if (_0x1daf0e.size === 0) {
            _0x5e3f53(_0x9ffa8d, "测不出体积");
            if (_0x443455) {
              _0x48d290("  📉 [" + _0x9ffa8d.sid + "] 测不出体积 判定为假货/外链 直接踢掉");
            }
            return;
          }
          if (_0x36112b > 0) {
            const _0x209152 = _0x1daf0e.size / 1048576;
            const _0x11da2b = _0x36112b / 1048576;
            const _0xb67fa = Math.max(0, _0x11da2b - 5);
            const _0x361e82 = _0x11da2b + 5;
            const _0x37a50b = Math.floor(_0x11da2b / 10) * 10;
            const _0x5d7323 = _0x37a50b === 0 ? 0 : _0x37a50b;
            const _0x2031f4 = _0x37a50b + 10;
            const _0x5baa16 = Math.min(_0xb67fa, _0x5d7323);
            const _0x399a72 = Math.max(_0x361e82, _0x2031f4);
            if (_0x209152 < _0x5baa16 || _0x209152 > _0x399a72) {
              _0x5e3f53(_0x9ffa8d, "体积不符");
              if (_0x443455) {
                _0x48d290("  🚫 [" + _0x9ffa8d.sid + "] 体积异常 | 实际: " + _0x209152.toFixed(1) + "MB | 预期: " + _0x11da2b.toFixed(1) + "MB | 合法区间: " + _0x5baa16.toFixed(1) + "~" + _0x399a72.toFixed(1) + "MB | 直接踢掉");
              }
              return;
            } else if (_0x443455) {
              _0x48d290("  🎯 [" + _0x9ffa8d.sid + "] 体积通过 | 实际: " + _0x209152.toFixed(1) + "MB | 落在 " + _0x5baa16.toFixed(1) + "~" + _0x399a72.toFixed(1) + "MB");
            }
          } else {
            const _0x11af89 = _0x1daf0e.size / 1048576;
            const _0x545a1b = _0x9ab91a.toLowerCase();
            let _0x51345f = false;
            if (_0x378393 === "atmos" || _0x378393 === "atmos_plus") {
              if (_0x545a1b.includes(".mp3")) {
                _0x5e3f53(_0x9ffa8d, "假全景声(MP3)");
                if (_0x443455) {
                  _0x48d290("  🚫 [" + _0x9ffa8d.sid + "] 体积校验失败: 请求全景声却返回了 MP3");
                }
                _0x51345f = true;
              } else if (_0x11af89 < 5) {
                _0x5e3f53(_0x9ffa8d, "体积过小(盲测)");
                if (_0x443455) {
                  _0x48d290("  🚫 [" + _0x9ffa8d.sid + "] 未知预期体积 但实际只有 " + _0x11af89.toFixed(1) + "MB 直接踢掉");
                }
                _0x51345f = true;
              } else if (_0x11af89 > 250) {
                _0x5e3f53(_0x9ffa8d, "体积过大(盲测)");
                if (_0x443455) {
                  _0x48d290("  🚫 [" + _0x9ffa8d.sid + "] 未知预期体积 但实际高达 " + _0x11af89.toFixed(1) + "MB 直接踢掉");
                }
                _0x51345f = true;
              }
            } else if (_0x545a1b.includes(".mp3") || _0x545a1b.includes(".m4a")) {
              _0x5e3f53(_0x9ffa8d, "假无损(MP3/M4A)");
              if (_0x443455) {
                _0x48d290("  🚫 [" + _0x9ffa8d.sid + "] 体积校验失败: 请求无损却返回了 MP3/M4A");
              }
              _0x51345f = true;
            } else if (_0x11af89 < 10) {
              _0x5e3f53(_0x9ffa8d, "体积过小(盲测)");
              if (_0x443455) {
                _0x48d290("  🚫 [" + _0x9ffa8d.sid + "] 未知预期体积 但实际只有 " + _0x11af89.toFixed(1) + "MB 直接踢掉");
              }
              _0x51345f = true;
            } else if (_0x11af89 > 600) {
              _0x5e3f53(_0x9ffa8d, "体积过大(盲测)");
              if (_0x443455) {
                _0x48d290("  🚫 [" + _0x9ffa8d.sid + "] 未知预期体积 但实际高达 " + _0x11af89.toFixed(1) + "MB 直接踢掉");
              }
              _0x51345f = true;
            }
            if (_0x51345f) {
              return;
            }
            if (_0x443455) {
              _0x48d290("  🎯 [" + _0x9ffa8d.sid + "] 盲测通过 | 实际: " + _0x11af89.toFixed(1) + "MB (未知预期)");
            }
          }
        }
        if (_0x4a2bee) {
          return;
        }
        const _0x1f76f5 = Date.now() - _0x343ede;
        _0x233d34(_0x348f4, _0x4fc4a9(_0x9ffa8d.sid, _0x378393), _0x1f76f5);
        _0x48d290("  ✅ [" + _0x9ffa8d.sid + "] 成功 | " + _0x378393 + " | " + _0x1f76f5 + "ms | " + _0x9ab91a.slice(0, 120));
        _0x54c27e.set(String(_0x9ab91a), _0x9ffa8d.sid);
        _0x4a2bee = true;
        _0xb2656.__is_resolved = true;
        _0x54f5c3();
        _0x277b4e(_0x9ab91a);
      }
      _0x50748d();
    });
  }
  async function _0x49ebfb(_0x2900b5, _0x1fe7f7) {
    const _0x551d6b = _0x46ac91.indexOf(_0x1fe7f7) >= 0;
    const _0x478904 = _0x551d6b ? _0x1fe7f7 : _0x1f3f4c;
    const _0x437686 = _0x551d6b ? "download" : "play";
    const _0x486d74 = {
      tx_cy: _0x4098e7,
      tx_xhs: _0x335ba6,
      tx_hyw: _0x430be9,
      tx_tang: _0x5e4183,
      tx_ht: _0x582646,
      tx_nki: _0xf03f21,
      tx_yx: _0x442e9f,
      tx_zddyr: _0x313af5,
      tx_ly: _0x3673dd,
      tx_ly2: _0x14b547,
      tx_ikun1: _0x2a8384,
      tx_ikun2: _0x8e7228,
      tx_anime: _0x2a3259,
      tx_lzm: _0x39a6dc,
      sync_kw: _0xe8f4ee,
      sync_wy: _0x2dee69,
      sync_tx: _0x4beb45
    };
    let _0x1d51db = _0x551d6b ? (_0x552bfd.tx[_0x478904] || _0x552bfd.tx.flac || []).slice() : _0x5f00c6.tx.slice();
    _0x1d51db = _0x3bc7b7(_0x437686, _0x1d51db, _0x478904);
    if (!_0x2900b5.__in_fallback) {
      if (_0x308b98.tx) {
        _0x1d51db.push("sync_kw");
      }
      if (_0xd7f7ca.tx) {
        _0x1d51db.push("sync_wy");
      }
      _0x1d51db.push("sync_tx");
    }
    const _0x47b80e = [];
    for (let _0x3d5b4b = 0; _0x3d5b4b < _0x1d51db.length; _0x3d5b4b++) {
      if (_0x486d74[_0x1d51db[_0x3d5b4b]]) {
        _0x47b80e.push({
          sid: _0x1d51db[_0x3d5b4b],
          fn: _0x486d74[_0x1d51db[_0x3d5b4b]]
        });
      }
    }
    const _0x11cbac = _0x551d6b ? _0x42d9ca : _0x27c636;
    return await _0x2ff724(_0x47b80e, _0x2900b5, _0x478904, "tx", _0x437686, _0x11cbac);
  }
  async function _0x41d860(_0xeff947, _0x222ecf) {
    const _0x100cd5 = _0x46ac91.indexOf(_0x222ecf) >= 0;
    const _0x4a8440 = _0x100cd5 ? _0x222ecf : _0x1f3f4c;
    const _0x3c597e = _0x100cd5 ? "download" : "play";
    const _0x534b87 = {
      wy_cy: _0x335d7f,
      wy_cy2: _0x294929,
      wy_ikun: _0x249e9e,
      wy_ikun1: _0x34b76c,
      wy_nx: _0x29eb42,
      wy_ht: _0x528318,
      wy_ht2: _0x213bfb,
      wy_ht3: _0x247f9f,
      wy_hyw: _0x12f6b4,
      wy_zddyr: _0x517731,
      wy_qgg: _0x20a2bd,
      wy_nanorocky: _0xc1136c,
      wy_bugpk: _0x21d6af,
      wy_xt: _0x4e0a93,
      wy_xtv2: _0xcb289d,
      wy_ikun2: _0x2a357a,
      wy_gdstudio: _0x384d04,
      wy_anime: _0x4e6df9,
      wy_leiz: _0x33ede8,
      wy_kangqi: _0x57ca66,
      wy_yutang: _0x3aef74,
      wy_lzm: _0x4d926d,
      sync_kw: _0xe8f4ee,
      sync_tx: _0x4beb45,
      sync_wy: _0x2dee69
    };
    let _0x430d6f = _0x100cd5 ? (_0x552bfd.wy[_0x4a8440] || _0x552bfd.wy.flac || []).slice() : _0x5f00c6.wy.slice();
    _0x430d6f = _0x3bc7b7(_0x3c597e, _0x430d6f, _0x4a8440);
    if (!_0xeff947.__in_fallback) {
      if (_0x308b98.wy) {
        _0x430d6f.push("sync_kw");
      }
      if (_0x36c4e2.wy) {
        _0x430d6f.push("sync_tx");
      }
      _0x430d6f.push("sync_wy");
    }
    const _0xfd9618 = [];
    for (let _0x496849 = 0; _0x496849 < _0x430d6f.length; _0x496849++) {
      if (_0x534b87[_0x430d6f[_0x496849]]) {
        _0xfd9618.push({
          sid: _0x430d6f[_0x496849],
          fn: _0x534b87[_0x430d6f[_0x496849]]
        });
      }
    }
    const _0x41a958 = _0x100cd5 ? _0x42d9ca : _0x27c636;
    return await _0x2ff724(_0xfd9618, _0xeff947, _0x4a8440, "wy", _0x3c597e, _0x41a958);
  }
  async function _0x167690(_0x5d932a, _0x401135) {
    const _0x5af194 = _0x46ac91.indexOf(_0x401135) >= 0;
    const _0x2e9bd3 = _0x5af194 ? _0x401135 : _0x1f3f4c;
    const _0x177e3b = _0x5af194 ? "download" : "play";
    const _0x3f4e7f = {
      kg_cy: _0x37d83a,
      kg_ht: _0x5dfddf,
      kg_zddyr: _0xe8361c,
      kg_hyw: _0x42d897,
      kg_ikun1: _0x277df5,
      kg_ikun2: _0x7c9a4,
      kg_anime: _0x26b311,
      sync_kw: _0xe8f4ee,
      sync_wy: _0x2dee69,
      sync_tx: _0x4beb45
    };
    let _0x2e1747 = _0x5af194 ? (_0x552bfd.kg[_0x2e9bd3] || _0x552bfd.kg.flac || []).slice() : _0x5f00c6.kg.slice();
    _0x2e1747 = _0x3bc7b7(_0x177e3b, _0x2e1747, _0x2e9bd3);
    if (!_0x5d932a.__in_fallback) {
      if (_0x308b98.kg) {
        _0x2e1747.push("sync_kw");
      }
      if (_0xd7f7ca.kg) {
        _0x2e1747.push("sync_wy");
      }
      if (_0x36c4e2.kg) {
        _0x2e1747.push("sync_tx");
      }
    }
    const _0x41851e = [];
    for (let _0x1885fe = 0; _0x1885fe < _0x2e1747.length; _0x1885fe++) {
      if (_0x3f4e7f[_0x2e1747[_0x1885fe]]) {
        _0x41851e.push({
          sid: _0x2e1747[_0x1885fe],
          fn: _0x3f4e7f[_0x2e1747[_0x1885fe]]
        });
      }
    }
    const _0x1875b9 = _0x5af194 ? _0x42d9ca : _0x27c636;
    return await _0x2ff724(_0x41851e, _0x5d932a, _0x2e9bd3, "kg", _0x177e3b, _0x1875b9);
  }
  async function _0x51cee7(_0x1ed853, _0x54998a) {
    const _0x5f1482 = _0x46ac91.indexOf(_0x54998a) >= 0;
    const _0x28b2d4 = _0x5f1482 ? _0x54998a : _0x1f3f4c;
    const _0x204e71 = _0x5f1482 ? "download" : "play";
    const _0x3f5aba = {
      kw_mobi: _0x4e01fb,
      kw_car: _0x39b093,
      kw_zx: _0x1f979b,
      kw_ht: _0x3c9c1f,
      kw_ikun: _0x3f129a,
      kw_ikun1: _0x140368,
      kw_ikun2: _0x776853,
      kw_anime: _0xce50be,
      sync_wy: _0x2dee69,
      sync_tx: _0x4beb45,
      sync_kw: _0xe8f4ee
    };
    let _0x624d75 = _0x5f1482 ? (_0x552bfd.kw[_0x28b2d4] || _0x552bfd.kw.flac || []).slice() : _0x5f00c6.kw.slice();
    _0x624d75 = _0x3bc7b7(_0x204e71, _0x624d75, _0x28b2d4);
    if (!_0x1ed853.__in_fallback) {
      if (_0xd7f7ca.kw) {
        _0x624d75.push("sync_wy");
      }
      if (_0x36c4e2.kw) {
        _0x624d75.push("sync_tx");
      }
      _0x624d75.push("sync_kw");
    }
    const _0x266b53 = [];
    for (let _0x24cf2c = 0; _0x24cf2c < _0x624d75.length; _0x24cf2c++) {
      if (_0x3f5aba[_0x624d75[_0x24cf2c]]) {
        _0x266b53.push({
          sid: _0x624d75[_0x24cf2c],
          fn: _0x3f5aba[_0x624d75[_0x24cf2c]]
        });
      }
    }
    const _0x13d102 = _0x5f1482 ? _0x42d9ca : _0x27c636;
    return await _0x2ff724(_0x266b53, _0x1ed853, _0x28b2d4, "kw", _0x204e71, _0x13d102);
  }
  async function _0x3a374a(_0x49c4d5, _0x4e2194) {
    const _0xad7709 = _0x46ac91.indexOf(_0x4e2194) >= 0;
    const _0x484c8e = _0xad7709 ? _0x4e2194 : _0x1f3f4c;
    const _0x1bf555 = _0xad7709 ? "download" : "play";
    const _0x340950 = {
      mg_sy: _0x274093,
      mg_wen: _0x101c3e,
      mg_official: _0x4cf4cf,
      mg_zddyr: _0x151048,
      mg_zddyr2: _0x3ee416,
      sync_kw: _0xe8f4ee,
      sync_wy: _0x2dee69,
      sync_tx: _0x4beb45
    };
    let _0x4460a4 = _0xad7709 ? (_0x552bfd.mg[_0x484c8e] || _0x552bfd.mg.flac || []).slice() : _0x5f00c6.mg.slice();
    _0x4460a4 = _0x3bc7b7(_0x1bf555, _0x4460a4, _0x484c8e);
    if (!_0x49c4d5.__in_fallback) {
      if (_0x308b98.mg) {
        _0x4460a4.push("sync_kw");
      }
      if (_0xd7f7ca.mg) {
        _0x4460a4.push("sync_wy");
      }
      if (_0x36c4e2.mg) {
        _0x4460a4.push("sync_tx");
      }
    }
    const _0x1c712b = [];
    for (let _0x2b0385 = 0; _0x2b0385 < _0x4460a4.length; _0x2b0385++) {
      if (_0x340950[_0x4460a4[_0x2b0385]]) {
        _0x1c712b.push({
          sid: _0x4460a4[_0x2b0385],
          fn: _0x340950[_0x4460a4[_0x2b0385]]
        });
      }
    }
    const _0x11220d = _0xad7709 ? _0x42d9ca : _0x27c636;
    return await _0x2ff724(_0x1c712b, _0x49c4d5, _0x484c8e, "mg", _0x1bf555, _0x11220d);
  }
  const _0x428347 = {
    tx: _0x49ebfb,
    wy: _0x41d860,
    kg: _0x167690,
    kw: _0x51cee7,
    mg: _0x3a374a
  };
  async function _0x43b9e7(_0x50e576, _0x354170, _0x5e7b52) {
    const _0x45e396 = _0x428347[_0x50e576];
    if (!_0x45e396) {
      throw new Error("未知音源: " + _0x50e576);
    }
    return await _0x45e396(_0x354170, _0x5e7b52);
  }
  const _0x326780 = {
    tx: {
      name: "QQ音乐",
      type: "music",
      actions: ["musicUrl"],
      qualitys: ["128k", "320k", "flac", "flac24bit", "master", "hires", "atmos", "atmos_plus", "jyeffect", "sky", "jymaster"]
    },
    wy: {
      name: "网易云",
      type: "music",
      actions: ["musicUrl"],
      qualitys: ["128k", "320k", "flac", "flac24bit", "hires", "jyeffect", "sky", "atmos_plus", "atmos", "master", "jymaster"]
    },
    kg: {
      name: "酷狗",
      type: "music",
      actions: ["musicUrl"],
      qualitys: ["128k", "320k", "flac", "flac24bit", "hires", "atmos", "master", "jymaster"]
    },
    kw: {
      name: "酷我",
      type: "music",
      actions: ["musicUrl"],
      qualitys: ["128k", "320k", "flac", "flac24bit", "hires", "atmos", "atmos_plus", "master"]
    },
    mg: {
      name: "咪咕",
      type: "music",
      actions: ["musicUrl"],
      qualitys: ["128k", "320k", "flac", "flac24bit", "hires", "master", "atmos", "atmos_plus"]
    }
  };
  const _0x233a01 = async (_0xf8e7e6, _0x207dd8, _0x441d59) => {
    const _0xb62a9e = _0x207dd8.hash ?? _0x207dd8.songmid ?? _0x207dd8.id;
    if (!_0xb62a9e) {
      throw new Error("无法获取歌曲ID");
    }
    const _0x1c211b = _0x207dd8.title || _0x207dd8.name || "未知歌曲";
    const _0x562fe1 = _0x207dd8.artist || _0x207dd8.singer || "未知歌手";
    const _0x55a3fd = Date.now();
    const _0x3f6077 = _0x326780[_0xf8e7e6] ? _0x326780[_0xf8e7e6].qualitys : ["128k"];
    const _0x24a4e8 = _0x3f6077.includes(_0x441d59) ? _0x441d59 : _0x3f6077[_0x3f6077.length - 1] || "128k";
    const _0x41b7c6 = _0x4cd23f(_0x207dd8, _0x24a4e8);
    const _0x1dbfa8 = _0x41b7c6 > 0 ? (_0x41b7c6 / 1048576).toFixed(2) + "mb" : "未知";
    console.log("--- 开始 | " + _0xf8e7e6 + " | " + _0x24a4e8 + " | " + _0x1c211b + " - " + _0x562fe1 + " | id=" + _0xb62a9e + " | " + _0x1dbfa8);
    try {
      const _0x730b29 = await _0x115434(_0xf8e7e6, _0x207dd8, _0x24a4e8);
      const _0x5044aa = _0x730b29._url;
      const _0x210a02 = _0x730b29._fromCache;
      const _0x3ad85f = Date.now() - _0x55a3fd;
      const _0x424173 = _0x54c27e.get(String(_0x5044aa)) || (_0x210a02 ? "缓存" : "未知");
      if (_0x210a02) {
        console.log("--- 结束 | 成功 | " + _0x3ad85f + "ms | 最终使用源: " + _0x424173 + " | " + String(_0x5044aa));
      } else {
        console.log("--- 结束 | 成功 | " + _0x3ad85f + "ms | 最终使用源: " + _0x424173);
      }
      return _0x5044aa;
    } catch (_0x505d1d) {
      const _0x19a8d1 = Date.now() - _0x55a3fd;
      console.log("--- 结束 | 失败 | " + _0x19a8d1 + "ms | " + (_0x505d1d && _0x505d1d.message ? _0x505d1d.message : String(_0x505d1d)).slice(0, 150));
      throw _0x505d1d;
    }
  };
  const _0x2d149b = function (_0x31e990) {
    const _0x986251 = _0x31e990.action;
    const _0x4e02a4 = _0x31e990.source;
    const _0x175921 = _0x31e990.info;
    if (_0x986251 !== "musicUrl") {
      return Promise.reject(new Error("action not support"));
    }
    if (!_0x175921 || !_0x175921.musicInfo) {
      return Promise.reject(new Error("请求参数不完整"));
    }
    _0xa76929();
    const _0x997cca = _0x175921.type || _0x1f3f4c;
    return _0x233a01(_0x4e02a4, _0x175921.musicInfo, _0x997cca);
  };
  const _0x4490c6 = _0x326780;
  _0x48d290("栖弦Dev 已加载");
  return {
    config: _0x4490c6,
    handler: _0x2d149b
  };
});
const __S3 = __loadSource("杰翔", () => {
  /*!
  * @name 杰翔聚合音源
  * @description 全平台支持flac，wy，qq，kw，kg支持母带
  * @version 2.3.0
  * @author https://qm.qq.com/cgi-bin/qm/qr?k=dEBGYbmu1lIRp7bAgHFim0W1uDsYl9v5&jump_from=webapi&authKey=fmTG96MhfqDQ5KARA/OvnuWAigCAloClvYhtSiEQd0jQneXmGons54BwlAh1+bUi
  * @homepage https://github.com/haonanren118/jiexiang-Music-Source
  * @license MIT
  * @update 2026-09-13
  * @changelog
  1.修复wy音源
  2.新增QQ越权
  */
  const {
    EVENT_NAMES: _0xa8fce5,
    request: _0x288eea,
    on: _0x36d30c,
    send: _0x3be183,
    utils: _0x26ff34,
    env: _0x51826e,
    version: _0xa33cd5,
    currentScriptInfo: _0x345835
  } = globalThis.lx;
  const _0x268154 = _0x345835 ? _0x345835.rawScript : typeof document !== "undefined" ? document.currentScript?.textContent || "" : "";
  const _0x3249cb = _0x4301ff => {
    const _0xd65225 = /^\/\*!(?:.|\n)+?\*\//.exec(_0x4301ff)?.[0];
    if (!_0xd65225) {
      return {};
    }
    const _0x1d740d = {};
    const _0x5ce0d5 = [{
      key: "tx_cookie",
      regex: /\*\s*@tx_cookie\s+(.+)/
    }, {
      key: "wy_cookie",
      regex: /\*\s*@wy_cookie\s+(.+)/
    }];
    for (const {
      key: _0x3d1534,
      regex: _0x1cee76
    } of _0x5ce0d5) {
      const _0x2c65ae = _0x1cee76.exec(_0xd65225);
      const _0x19e135 = _0x2c65ae?.[1]?.trim();
      _0x1d740d[_0x3d1534] = !_0x19e135 || _0x19e135 === "null" ? "" : _0x19e135;
    }
    return _0x1d740d;
  };
  const _0x5abe1c = _0x3249cb(_0x268154);
  const _0x4953c7 = _0x5abe1c.tx_cookie;
  const _0x605d3b = _0x5abe1c.wy_cookie;
  const _0xe14af0 = !!_0x4953c7;
  const _0x5012ab = !!_0x605d3b;
  const _0x22894e = JSON.parse(_0xe14af0 && _0x5012ab ? "{\"tx\":[\"128k\",\"320k\",\"flac\",\"flac24bit\",\"hires\",\"atmos\",\"atmos_plus\",\"master\"],\"wy\":[\"128k\",\"320k\",\"flac\",\"flac24bit\",\"hires\",\"atmos\",\"master\"],\"kw\":[\"128k\",\"192k\",\"320k\",\"flac\",\"flac24bit\"],\"kg\":[\"128k\",\"320k\",\"flac\",\"hires\",\"atmos\",\"master\"],\"mg\":[\"128k\",\"320k\",\"flac\"]}" : _0xe14af0 ? "{\"tx\":[\"128k\",\"320k\",\"flac\",\"flac24bit\",\"hires\",\"atmos\",\"atmos_plus\",\"master\"],\"wy\":[\"128k\",\"320k\",\"flac\"],\"kw\":[\"128k\",\"192k\",\"320k\",\"flac\",\"flac24bit\"],\"kg\":[\"128k\",\"320k\",\"flac\",\"hires\",\"atmos\",\"master\"],\"mg\":[\"128k\",\"320k\",\"flac\"]}" : _0x5012ab ? "{\"tx\":[\"128k\",\"320k\",\"flac\"],\"wy\":[\"128k\",\"320k\",\"flac\",\"flac24bit\",\"hires\",\"atmos\",\"master\"],\"kw\":[\"128k\",\"192k\",\"320k\",\"flac\",\"flac24bit\"],\"kg\":[\"128k\",\"320k\",\"flac\",\"hires\",\"atmos\",\"master\"],\"mg\":[\"128k\",\"320k\",\"flac\"]}" : "{\"tx\":[\"128k\",\"320k\",\"flac\"],\"wy\":[\"128k\",\"320k\",\"flac\"],\"kw\":[\"128k\",\"192k\",\"320k\",\"flac\",\"flac24bit\"],\"kg\":[\"128k\",\"320k\",\"flac\",\"hires\",\"atmos\",\"master\"],\"mg\":[\"128k\",\"320k\",\"flac\"]}");
  const _0x3103b3 = Object.keys(_0x22894e);
  const _0x478fa5 = (_0x5dca10, _0x125c9d = {
    method: "GET"
  }) => new Promise((_0xffd3ae, _0x20c3d5) => {
    _0x288eea(_0x5dca10, _0x125c9d, (_0x1150dd, _0x26a517) => {
      if (_0x1150dd) {
        return _0x20c3d5(_0x1150dd);
      }
      let _0x23ae73 = _0x26a517.body;
      if (typeof _0x23ae73 === "string") {
        const _0x1e7443 = _0x23ae73.trim();
        if (_0x1e7443.startsWith("{") || _0x1e7443.startsWith("[") || _0x1e7443.startsWith("\"")) {
          try {
            _0x23ae73 = JSON.parse(_0x1e7443);
          } catch (_0x336b13) {}
        }
      }
      _0xffd3ae({
        body: _0x23ae73,
        statusCode: _0x26a517.statusCode,
        headers: _0x26a517.headers || {}
      });
    });
  });
  const _0x38272d = _0x219233 => _0x26ff34.crypto.md5(_0x219233);
  const _0x46339b = () => {
    const _0x32167a = "0123456789abcdef";
    let _0x3d2f4e = "";
    for (let _0x5ca749 = 0; _0x5ca749 < 32; _0x5ca749++) {
      _0x3d2f4e += _0x32167a[Math.floor(Math.random() * 16)];
    }
    return _0x3d2f4e;
  };
  const _0x1cdfdf = (_0x4aa78d, _0x3defe1, _0x4a5da8, _0x213125) => {
    if (!_0xa33cd5) {
      _0x213125 = _0x213125.split("-").pop();
    }
    return _0x26ff34.crypto.aesEncrypt(_0x4aa78d, _0x213125, _0x3defe1, _0x4a5da8);
  };
  const _0x3d7561 = _0x279116 => {
    if (_0xa33cd5) {
      return _0x26ff34.buffer.bufToString(_0x279116, "hex");
    } else {
      return [...new Uint8Array(_0x279116)].map(_0x3c558c => _0x3c558c.toString(16).padStart(2, "0")).join("");
    }
  };
  const _0x4e73ad = (_0x455faa, _0xa3470c) => {
    const _0x22cec0 = "e82ckenh8dichen8";
    const _0x5a6fff = typeof _0xa3470c === "object" ? JSON.stringify(_0xa3470c) : _0xa3470c;
    const _0x428f78 = _0x38272d("nobody" + _0x455faa + "use" + _0x5a6fff + "md5forencrypt");
    const _0x20a214 = _0x455faa + "-36cd479b6b5-" + _0x5a6fff + "-36cd479b6b5-" + _0x428f78;
    return {
      params: _0x3d7561(_0x1cdfdf(_0x20a214, _0x22cec0, "", "aes-128-ecb")).toUpperCase()
    };
  };
  const _0x597839 = _0x6f2b5a => Object.keys(_0x6f2b5a).map(_0x42c59a => encodeURIComponent(_0x42c59a) + "=" + encodeURIComponent(_0x6f2b5a[_0x42c59a])).join("&");
  const _0x279d90 = (_0x375490, _0x5c2cc4) => {
    for (const _0x4e32a5 of _0x5c2cc4) {
      let _0x1c622c = _0x375490;
      for (const _0x590d09 of _0x4e32a5) {
        if (_0x1c622c == null) {
          _0x1c622c = undefined;
          break;
        }
        _0x1c622c = _0x1c622c[_0x590d09];
      }
      if (Array.isArray(_0x1c622c)) {
        _0x1c622c = _0x1c622c[0];
      }
      if (typeof _0x1c622c === "string" && (_0x1c622c.startsWith("http://") || _0x1c622c.startsWith("https://"))) {
        return _0x1c622c;
      }
      if (typeof _0x1c622c === "string" && _0x1c622c.startsWith("//")) {
        return "https:" + _0x1c622c;
      }
    }
    return "";
  };
  const _0x2c8804 = _0x249723 => {
    if (!_0x249723) {
      return "";
    }
    const _0x370238 = String(_0x249723).replace(/\\?u0026/gi, "&").replace(/\\&/g, "&").replace(/\$/g, "&");
    const _0x448029 = _0x370238.indexOf("?");
    if (_0x448029 > 0) {
      return _0x370238.substring(0, _0x448029);
    } else {
      return _0x370238;
    }
  };
  const _0x1accae = _0x514d5d => {
    const _0x3521f6 = {
      "128k": "standard",
      "192k": "standard",
      "320k": "exhigh",
      flac: "lossless",
      flac24bit: "lossless",
      hires: "lossless",
      atmos: "lossless",
      atmos_plus: "lossless",
      master: "lossless"
    };
    return _0x3521f6[_0x514d5d] || "standard";
  };
  const _0x3d84d1 = function () {
    var _0x4f4580 = "0123456789abcdef".split("");
    function _0xde66f9() {
      this.blocks = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
      this.h0 = 1779033703;
      this.h1 = 3144134277;
      this.h2 = 1013904242;
      this.h3 = 2773480762;
      this.h4 = 1359893119;
      this.h5 = 2600822924;
      this.h6 = 528734635;
      this.h7 = 1541459225;
      this.block = this.start = this.bytes = this.hBytes = 0;
      this.finalized = this.hashed = false;
      this.first = true;
    }
    _0xde66f9.prototype.update = function (_0x251bb8) {
      if (this.finalized) {
        return;
      }
      var _0x5bb6f6 = typeof _0x251bb8 !== "string";
      var _0x228855 = this.blocks;
      for (var _0x39f171 = 0; _0x39f171 < _0x251bb8.length; _0x39f171++) {
        if (this.hashed) {
          this.hashed = false;
          _0x228855[0] = this.block;
          _0x228855[16] = _0x228855[1] = _0x228855[2] = _0x228855[3] = _0x228855[4] = _0x228855[5] = _0x228855[6] = _0x228855[7] = _0x228855[8] = _0x228855[9] = _0x228855[10] = _0x228855[11] = _0x228855[12] = _0x228855[13] = _0x228855[14] = _0x228855[15] = 0;
        }
        var _0x255bb9 = _0x5bb6f6 ? _0x251bb8[_0x39f171] : _0x251bb8.charCodeAt(_0x39f171);
        _0x228855[this.start >> 2] |= _0x255bb9 << 24 - this.start % 4 * 8;
        this.start++;
        if (this.start === 64) {
          this.block = _0x228855[16];
          this.start = 0;
          this.hash();
          this.hashed = true;
        }
      }
      this.bytes += _0x251bb8.length;
      if (this.bytes > 4294967295) {
        this.hBytes += this.bytes / 4294967296 << 0;
        this.bytes = this.bytes % 4294967296;
      }
      return this;
    };
    _0xde66f9.prototype.finalize = function () {
      if (this.finalized) {
        return;
      }
      this.finalized = true;
      var _0x449886 = this.blocks;
      var _0x222902 = this.start;
      _0x449886[16] = this.block;
      _0x449886[_0x222902 >> 2] |= 128 << 24 - _0x222902 % 4 * 8;
      this.block = _0x449886[16];
      if (_0x222902 >= 56) {
        if (!this.hashed) {
          this.hash();
        }
        _0x449886[0] = this.block;
        _0x449886[16] = _0x449886[1] = _0x449886[2] = _0x449886[3] = _0x449886[4] = _0x449886[5] = _0x449886[6] = _0x449886[7] = _0x449886[8] = _0x449886[9] = _0x449886[10] = _0x449886[11] = _0x449886[12] = _0x449886[13] = _0x449886[14] = _0x449886[15] = 0;
      }
      _0x449886[14] = this.hBytes << 3 | this.bytes >>> 29;
      _0x449886[15] = this.bytes << 3;
      this.hash();
    };
    _0xde66f9.prototype.hash = function () {
      var _0x12278c = [1116352408, 1899447441, 3049323471, 3921009573, 961987163, 1508970993, 2453635748, 2870763221, 3624381080, 310598401, 607225278, 1426881987, 1925078388, 2162078206, 2614888103, 3248222580, 3835390401, 4022224774, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 2554220882, 2821834349, 2952996808, 3210313671, 3336571891, 3584528711, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2177026350, 2456956037, 2730485921, 2820302411, 3259730800, 3345764771, 3516065817, 3600352804, 4094571909, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2227730452, 2361852424, 2428436474, 2756734187, 3204031479, 3329325298];
      var _0x3b70ae = this.h0;
      var _0x257e19 = this.h1;
      var _0x325b45 = this.h2;
      var _0x229289 = this.h3;
      var _0xc56dc8 = this.h4;
      var _0x18aec8 = this.h5;
      var _0x5a55ae = this.h6;
      var _0x24501b = this.h7;
      var _0xd1aac6 = this.blocks;
      for (var _0x782e21 = 0; _0x782e21 < 64; _0x782e21++) {
        if (_0x782e21 >= 16) {
          var _0x21ce58 = _0xd1aac6[_0x782e21 - 15];
          var _0x4c8ec7 = _0xd1aac6[_0x782e21 - 2];
          var _0x163e81 = (_0x21ce58 >>> 7 | _0x21ce58 << 25) ^ (_0x21ce58 >>> 18 | _0x21ce58 << 14) ^ _0x21ce58 >>> 3;
          var _0x5a6a20 = (_0x4c8ec7 >>> 17 | _0x4c8ec7 << 15) ^ (_0x4c8ec7 >>> 19 | _0x4c8ec7 << 13) ^ _0x4c8ec7 >>> 10;
          _0xd1aac6[_0x782e21] = _0xd1aac6[_0x782e21 - 16] + _0x163e81 + _0xd1aac6[_0x782e21 - 7] + _0x5a6a20;
        }
        var _0xd7eebe = (_0xc56dc8 >>> 6 | _0xc56dc8 << 26) ^ (_0xc56dc8 >>> 11 | _0xc56dc8 << 21) ^ (_0xc56dc8 >>> 25 | _0xc56dc8 << 7);
        var _0x3c7731 = _0xc56dc8 & _0x18aec8 ^ ~_0xc56dc8 & _0x5a55ae;
        var _0x2706e6 = _0x24501b + _0xd7eebe + _0x3c7731 + _0x12278c[_0x782e21] + (_0xd1aac6[_0x782e21] >>> 0);
        var _0x16917e = (_0x3b70ae >>> 2 | _0x3b70ae << 30) ^ (_0x3b70ae >>> 13 | _0x3b70ae << 19) ^ (_0x3b70ae >>> 22 | _0x3b70ae << 10);
        var _0x4d24c3 = _0x3b70ae & _0x257e19 ^ _0x3b70ae & _0x325b45 ^ _0x257e19 & _0x325b45;
        var _0x374826 = _0x16917e + _0x4d24c3;
        _0x24501b = _0x5a55ae;
        _0x5a55ae = _0x18aec8;
        _0x18aec8 = _0xc56dc8;
        _0xc56dc8 = _0x229289 + _0x2706e6 >>> 0;
        _0x229289 = _0x325b45;
        _0x325b45 = _0x257e19;
        _0x257e19 = _0x3b70ae;
        _0x3b70ae = _0x2706e6 + _0x374826 >>> 0;
      }
      this.h0 = this.h0 + _0x3b70ae >>> 0;
      this.h1 = this.h1 + _0x257e19 >>> 0;
      this.h2 = this.h2 + _0x325b45 >>> 0;
      this.h3 = this.h3 + _0x229289 >>> 0;
      this.h4 = this.h4 + _0xc56dc8 >>> 0;
      this.h5 = this.h5 + _0x18aec8 >>> 0;
      this.h6 = this.h6 + _0x5a55ae >>> 0;
      this.h7 = this.h7 + _0x24501b >>> 0;
    };
    _0xde66f9.prototype.hex = function () {
      this.finalize();
      var _0x26448d = this.h0;
      var _0x318128 = this.h1;
      var _0x2bb1a1 = this.h2;
      var _0x23c590 = this.h3;
      var _0x93a890 = this.h4;
      var _0x1de2b9 = this.h5;
      var _0x2db759 = this.h6;
      var _0x437bf4 = this.h7;
      return _0x4f4580[_0x26448d >> 28 & 15] + _0x4f4580[_0x26448d >> 24 & 15] + _0x4f4580[_0x26448d >> 20 & 15] + _0x4f4580[_0x26448d >> 16 & 15] + _0x4f4580[_0x26448d >> 12 & 15] + _0x4f4580[_0x26448d >> 8 & 15] + _0x4f4580[_0x26448d >> 4 & 15] + _0x4f4580[_0x26448d & 15] + _0x4f4580[_0x318128 >> 28 & 15] + _0x4f4580[_0x318128 >> 24 & 15] + _0x4f4580[_0x318128 >> 20 & 15] + _0x4f4580[_0x318128 >> 16 & 15] + _0x4f4580[_0x318128 >> 12 & 15] + _0x4f4580[_0x318128 >> 8 & 15] + _0x4f4580[_0x318128 >> 4 & 15] + _0x4f4580[_0x318128 & 15] + _0x4f4580[_0x2bb1a1 >> 28 & 15] + _0x4f4580[_0x2bb1a1 >> 24 & 15] + _0x4f4580[_0x2bb1a1 >> 20 & 15] + _0x4f4580[_0x2bb1a1 >> 16 & 15] + _0x4f4580[_0x2bb1a1 >> 12 & 15] + _0x4f4580[_0x2bb1a1 >> 8 & 15] + _0x4f4580[_0x2bb1a1 >> 4 & 15] + _0x4f4580[_0x2bb1a1 & 15] + _0x4f4580[_0x23c590 >> 28 & 15] + _0x4f4580[_0x23c590 >> 24 & 15] + _0x4f4580[_0x23c590 >> 20 & 15] + _0x4f4580[_0x23c590 >> 16 & 15] + _0x4f4580[_0x23c590 >> 12 & 15] + _0x4f4580[_0x23c590 >> 8 & 15] + _0x4f4580[_0x23c590 >> 4 & 15] + _0x4f4580[_0x23c590 & 15] + _0x4f4580[_0x93a890 >> 28 & 15] + _0x4f4580[_0x93a890 >> 24 & 15] + _0x4f4580[_0x93a890 >> 20 & 15] + _0x4f4580[_0x93a890 >> 16 & 15] + _0x4f4580[_0x93a890 >> 12 & 15] + _0x4f4580[_0x93a890 >> 8 & 15] + _0x4f4580[_0x93a890 >> 4 & 15] + _0x4f4580[_0x93a890 & 15] + _0x4f4580[_0x1de2b9 >> 28 & 15] + _0x4f4580[_0x1de2b9 >> 24 & 15] + _0x4f4580[_0x1de2b9 >> 20 & 15] + _0x4f4580[_0x1de2b9 >> 16 & 15] + _0x4f4580[_0x1de2b9 >> 12 & 15] + _0x4f4580[_0x1de2b9 >> 8 & 15] + _0x4f4580[_0x1de2b9 >> 4 & 15] + _0x4f4580[_0x1de2b9 & 15] + _0x4f4580[_0x2db759 >> 28 & 15] + _0x4f4580[_0x2db759 >> 24 & 15] + _0x4f4580[_0x2db759 >> 20 & 15] + _0x4f4580[_0x2db759 >> 16 & 15] + _0x4f4580[_0x2db759 >> 12 & 15] + _0x4f4580[_0x2db759 >> 8 & 15] + _0x4f4580[_0x2db759 >> 4 & 15] + _0x4f4580[_0x2db759 & 15] + _0x4f4580[_0x437bf4 >> 28 & 15] + _0x4f4580[_0x437bf4 >> 24 & 15] + _0x4f4580[_0x437bf4 >> 20 & 15] + _0x4f4580[_0x437bf4 >> 16 & 15] + _0x4f4580[_0x437bf4 >> 12 & 15] + _0x4f4580[_0x437bf4 >> 8 & 15] + _0x4f4580[_0x437bf4 >> 4 & 15] + _0x4f4580[_0x437bf4 & 15];
    };
    return function (_0x3dd25a) {
      return new _0xde66f9().update(_0x3dd25a).hex();
    };
  }();
  const _0x2d4c3d = "lxmusic";
  const _0x296caf = "JaJ?a7Nwk_Fgj?2o:znAkst";
  const _0x3958e1 = "1888f9865338afe6d5534b35171c61a4";
  const _0x546c3c = "https://88.lxmusic.xn--fiqs8s";
  const _0x1c1812 = _0x1ad385 => _0x3d84d1(_0x1ad385 + _0x3958e1 + _0x296caf);
  const _0x28463f = "http://103.79.184.97";
  const _0x24cf8d = "MOLAN-BAIJI";
  const _0x236fbe = {
    "128k": {
      s: "M500",
      e: ".mp3",
      br: "128k"
    },
    "320k": {
      s: "M800",
      e: ".mp3",
      br: "320k"
    },
    flac: {
      s: "F000",
      e: ".flac",
      br: "flac"
    },
    flac24bit: {
      s: "AI00",
      e: ".flac",
      br: "flac24bit"
    },
    hires: {
      s: "AI00",
      e: ".flac",
      br: "hires"
    },
    atmos: {
      s: "AI00",
      e: ".flac",
      br: "atmos"
    },
    atmos_plus: {
      s: "AI00",
      e: ".flac",
      br: "atmos"
    },
    master: {
      s: "AI00",
      e: ".flac",
      br: "master"
    }
  };
  const _0x2b6b20 = {
    "128k": "standard",
    "320k": "exhigh",
    flac: "lossless",
    flac24bit: "hires",
    hires: "hires",
    atmos: "sky",
    master: "jymaster"
  };
  const _0x5f156c = {
    "128k": "128k",
    "192k": "128k",
    "320k": "320k",
    flac: "lossless",
    flac24bit: "lossless"
  };
  const _0x39cea6 = {
    "128k": "standard",
    "192k": "standard",
    "320k": "exhigh",
    flac: "lossless",
    flac24bit: "hires",
    hires: "hires",
    atmos: "atmos",
    atmos_plus: "atmos",
    master: "clear"
  };
  const _0x5b3563 = {
    "128k": "128k",
    "192k": "128k",
    "320k": "320k",
    flac: "flac",
    flac24bit: "flac",
    hires: "hires",
    atmos: "atmos",
    atmos_plus: "atmos_plus",
    master: "master"
  };
  const _0x194bfa = "music.gdstudio.xyz";
  const _0x4a4b81 = "20260510";
  const _0x1f3087 = async _0x1e6482 => {
    const _0x212d76 = await _0x478fa5("https://" + _0x194bfa + "/time", {
      method: "GET",
      timeout: 10000
    });
    const _0x371ecd = String(Number(_0x212d76.body) || Date.now()).slice(0, 9);
    const _0x299a47 = _0x194bfa + "|" + _0x4a4b81 + "|" + _0x371ecd + "|" + _0x1e6482;
    return _0x38272d(_0x299a47).slice(-8).toUpperCase();
  };
  const _0x4c1671 = async (_0x65eaf6, _0xf8dbdc) => {
    const _0x3e8811 = await _0x1f3087(_0xf8dbdc);
    _0x65eaf6.s = _0x3e8811;
    const _0x1a1eea = _0x597839(_0x65eaf6);
    const _0x39da08 = await _0x478fa5("https://" + _0x194bfa + "/api.php", {
      method: "POST",
      timeout: 15000,
      headers: {
        "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
        Origin: "https://" + _0x194bfa,
        Referer: "https://" + _0x194bfa + "/",
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
        "X-Requested-With": "XMLHttpRequest"
      },
      body: _0x1a1eea
    });
    return _0x39da08.body;
  };
  const _0x521318 = async (_0x3e5771, _0x5821a3, _0x32e5b4) => {
    const _0x4fc75d = _0x3e5771 || _0x32e5b4?.songmid || _0x32e5b4?.id;
    if (!_0x4fc75d) {
      throw new Error("QQ越权: 缺少 songmid");
    }
    const _0x57b397 = _0x32e5b4?.mediaMid || _0x32e5b4?.strMediaMid || _0x32e5b4?.media_mid || "";
    const _0x24e774 = {
      "128k": "M500",
      "192k": "M800",
      "320k": "M800",
      flac: "F000",
      flac24bit: "RS01",
      hires: "RS01",
      atmos: "atmosphere",
      atmos_plus: "atmosphere",
      master: "AIM00"
    };
    const _0x31807f = _0x24e774[_0x5821a3] || "M800";
    const _0x4a002e = {
      M500: "mp3",
      M800: "mp3",
      F000: "flac",
      RS01: "flac",
      AIM00: "mflac",
      atmosphere: "flac"
    };
    const _0x5733a5 = _0x4a002e[_0x31807f] || "mp3";
    const _0x50d8be = _0x57b397 || _0x4fc75d;
    const _0x4cb6b6 = "1984LZXvCR";
    const _0x406b44 = "1234567890";
    const _0x1dad45 = Math.floor(Math.random() * 10000000000).toString();
    const _0x385ab7 = `qm_keyst=${_0x4cb6b6}; uin=o${_0x406b44}; pgv_pvid=${_0x1dad45}; qqmusic_key=${_0x4cb6b6}; qqmusic_uin=o${_0x406b44}; psrf_qqaccess_token=${_0x4cb6b6}; ts_uid=${_0x1dad45}; psi=${_0x1dad45}`;
    const _0x3d9f84 = `${_0x31807f}${_0x50d8be}.${_0x5733a5}`;
    const _0x197aae = {
      comm: {
        ct: 19,
        cv: 0,
        guid: _0x1dad45,
        tmeAppID: "qqmusic",
        qq: _0x406b44
      },
      hot: {
        method: "CgiGetHotVkey",
        module: "music.vkey.GetEVkey",
        param: {
          filename: [_0x3d9f84],
          songmid: [_0x4fc75d]
        }
      },
      ekey: {
        method: "GetEkey",
        module: "music.vkey.GetEVkey",
        param: {
          finfo: [{
            filename: _0x3d9f84,
            mid: _0x50d8be || "0"
          }]
        }
      }
    };
    try {
      const _0xac4bf5 = await _0x478fa5("https://ut.y.qq.com/cgi-bin/musicu.fcg", {
        method: "POST",
        timeout: 8000,
        headers: {
          "Content-Type": "application/json",
          Referer: "https://y.qq.com/",
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
          Cookie: _0x385ab7
        },
        body: JSON.stringify(_0x197aae)
      });
      const _0x58e348 = _0xac4bf5.body;
      if (_0x58e348?.hot?.data?.urls?.[0]?.purl) {
        return "https://dl.stream.qqmusic.qq.com/" + _0x58e348.hot.data.urls[0].purl;
      }
    } catch (_0x5e3385) {}
    const _0xa8e4f4 = [{
      name: "双songmid",
      filename: `${_0x31807f}${_0x4fc75d}${_0x4fc75d}.${_0x5733a5}`,
      uin: _0x406b44,
      loginflag: 1
    }, {
      name: "单songmid",
      filename: `${_0x31807f}${_0x4fc75d}.${_0x5733a5}`,
      uin: _0x406b44,
      loginflag: 1
    }, {
      name: "双空uin",
      filename: `${_0x31807f}${_0x4fc75d}${_0x4fc75d}.${_0x5733a5}`,
      uin: "",
      loginflag: 1
    }, {
      name: "单空uin",
      filename: `${_0x31807f}${_0x4fc75d}.${_0x5733a5}`,
      uin: "",
      loginflag: 1
    }];
    for (const _0x459588 of _0xa8e4f4) {
      try {
        const _0x1fdf2c = {
          filename: [_0x459588.filename],
          songmid: [_0x4fc75d],
          songtype: [0],
          uin: _0x459588.uin,
          loginflag: _0x459588.loginflag,
          platform: "23",
          firstlogin: 1,
          newver: 1,
          nohash: 0,
          cms: 0
        };
        const _0x2b8744 = JSON.stringify({
          comm: {
            uin: _0x459588.uin ? parseInt(_0x459588.uin) : 0,
            format: "json",
            ct: 23,
            cv: 0,
            ...(_0x459588.uin ? {
              qq: _0x459588.uin
            } : {})
          },
          req_0: {
            module: "vkey.GetVkeyServer",
            method: "CgiGetVkey",
            param: _0x1fdf2c
          }
        });
        const _0xf83ac9 = `https://u.y.qq.com/cgi-bin/musicu.fcg?format=json&data=${encodeURIComponent(_0x2b8744)}`;
        const _0x23e3db = await _0x478fa5(_0xf83ac9, {
          method: "GET",
          timeout: 8000,
          headers: {
            Referer: "https://y.qq.com/",
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
            Cookie: _0x385ab7
          }
        });
        const _0x41c1dd = _0x23e3db.body;
        if (_0x41c1dd?.code === 0 && _0x41c1dd?.req_0?.data?.midurlinfo?.[0]?.purl) {
          const _0x8475fa = _0x41c1dd.req_0.data.sip?.[0] || "https://dl.stream.qqmusic.qq.com/";
          return _0x8475fa + _0x41c1dd.req_0.data.midurlinfo[0].purl;
        }
      } catch (_0x534099) {}
    }
    try {
      const _0x15cff0 = {
        comm: {
          ct: 19,
          cv: 0,
          guid: _0x1dad45,
          tmeAppID: "qqmusic",
          qq: _0x406b44
        },
        hot: {
          method: "CgiGetHotVkey",
          module: "music.vkey.GetEVkey",
          param: {
            filename: [_0x3d9f84],
            songmid: [_0x4fc75d]
          }
        }
      };
      const _0x5ab60b = await _0x478fa5("https://ut.y.qq.com/cgi-bin/musicu.fcg", {
        method: "POST",
        timeout: 8000,
        headers: {
          "Content-Type": "application/json",
          Referer: "https://y.qq.com/",
          "User-Agent": "Mozilla/5.0 QQMusic/2201",
          Cookie: _0x385ab7
        },
        body: JSON.stringify(_0x15cff0)
      });
      const _0xe2de13 = _0x5ab60b.body;
      if (_0xe2de13?.hot?.data?.urls?.[0]?.purl) {
        return "https://dl.stream.qqmusic.qq.com/" + _0xe2de13.hot.data.urls[0].purl;
      }
    } catch (_0x3139c0) {}
    throw new Error("QQ越权全部失败");
  };
  const _0x3c73b4 = async (_0x2db533, _0x3a11d6, _0x33c6e3) => {
    const _0x2c0d4e = _0x33c6e3?.songmid || _0x33c6e3?.strMediaMid || _0x33c6e3?.mediaMid || _0x2db533;
    if (!_0x2c0d4e) {
      throw new Error("ygking: 缺少 mid");
    }
    const _0x294629 = {
      "128k": "128",
      "192k": "320",
      "320k": "320",
      flac: "flac",
      flac24bit: "hires",
      hires: "hires",
      master: "master",
      atmos: "master",
      atmos_plus: "master"
    };
    const _0x1b484f = _0x294629[_0x3a11d6] || "320";
    const _0x261855 = `https://api.ygking.cn/api/song/url?mid=${encodeURIComponent(_0x2c0d4e)}&quality=${_0x1b484f}`;
    const _0x2b990e = await _0x478fa5(_0x261855, {
      method: "GET",
      timeout: 8000
    });
    const _0x435dde = _0x2b990e.body;
    if (_0x435dde?.code === 0 && _0x435dde?.data?.[_0x2c0d4e]) {
      return _0x435dde.data[_0x2c0d4e];
    }
    throw new Error("ygking 失败");
  };
  const _0x39c048 = async (_0x25be39, _0x48ca42, _0x30d293) => {
    const _0x56eec6 = _0x30d293?.songId || _0x30d293?.id || _0x25be39;
    const _0x562387 = _0x30d293?.songName || _0x30d293?.name || "";
    const _0x3a8f17 = _0x30d293?.singer || "";
    const _0x219dda = {
      "128k": "128k",
      "192k": "320k",
      "320k": "320k",
      flac: "flac",
      flac24bit: "hires",
      hires: "hires",
      master: "jymaster",
      atmos: "jymaster",
      atmos_plus: "jymaster"
    };
    const _0x50a124 = _0x219dda[_0x48ca42] || "320k";
    const _0x193c3d = "canxiang_token_2026";
    let _0x4a3079 = {
      token: _0x193c3d,
      type: _0x50a124
    };
    if (_0x56eec6) {
      _0x4a3079.id = String(_0x56eec6);
    } else if (_0x562387) {
      _0x4a3079.msg = _0x562387 + (_0x3a8f17 ? " " + _0x3a8f17 : "");
      _0x4a3079.n = 1;
    } else {
      throw new Error("残像: 缺少 id 或歌名");
    }
    const _0x54f86b = Object.keys(_0x4a3079).map(_0x20a946 => _0x20a946 + "=" + encodeURIComponent(_0x4a3079[_0x20a946])).join("&");
    const _0x489dbf = `https://api.canxiang.cn/api/wyymusic?${_0x54f86b}`;
    const _0x22c10e = await _0x478fa5(_0x489dbf, {
      method: "GET",
      timeout: 8000
    });
    const _0x3e531c = _0x22c10e.body;
    if (_0x3e531c?.code === 200 && _0x3e531c?.data?.url) {
      return _0x3e531c.data.url;
    }
    throw new Error("残像 失败");
  };
  const _0x3000fb = async (_0x1dd5b2, _0x23808f, _0xcdfceb, _0x10f54b) => {
    const _0x243342 = {
      kw: "kw",
      kg: "kg",
      mg: "migu"
    };
    const _0x2f8600 = _0x243342[_0x1dd5b2];
    if (!_0x2f8600) {
      throw new Error("星海聚合: 不支持平台 " + _0x1dd5b2);
    }
    const _0x103f1d = _0x1dd5b2 === "kg" ? _0x10f54b?.hash || _0x23808f : _0x10f54b?.songmid || _0x10f54b?.rid || _0x23808f;
    if (!_0x103f1d) {
      throw new Error("星海聚合: 缺少 id");
    }
    const _0x2d0e8d = _0x10f54b?.name || _0x10f54b?.songName || "";
    const _0x2b9750 = _0x10f54b?.singer || "";
    const _0x535f65 = {
      "128k": "128kmp3",
      "192k": "320kmp3",
      "320k": "320kmp3",
      flac: "flac",
      flac24bit: "hires",
      hires: "hires",
      master: "flac",
      atmos: "flac",
      atmos_plus: "flac"
    };
    const _0x4a5975 = _0x535f65[_0xcdfceb] || "320kmp3";
    const _0x3babc7 = `https://api.xinghai.com/lx/api/?source=${_0x2f8600}&name=${encodeURIComponent(_0x2d0e8d + " " + _0x2b9750)}&songmid=${encodeURIComponent(_0x103f1d)}&quality=${_0x4a5975}`;
    const _0x3dc18b = await _0x478fa5(_0x3babc7, {
      method: "GET",
      timeout: 8000
    });
    const _0x7f20db = _0x3dc18b.body;
    if (_0x7f20db?.code === 200 && _0x7f20db?.url) {
      return _0x7f20db.url;
    }
    throw new Error("星海聚合 失败");
  };
  const _0x224c21 = (_0x29444c, _0x4ca2d0, _0x24407b) => _0x3000fb("kw", _0x29444c, _0x4ca2d0, _0x24407b);
  const _0x2e47e5 = (_0x217061, _0x50866d, _0x22ed04) => _0x3000fb("kg", _0x217061, _0x50866d, _0x22ed04);
  const _0x32af73 = (_0x5e5897, _0x257470, _0x13c50f) => _0x3000fb("mg", _0x5e5897, _0x257470, _0x13c50f);
  const _0x4083e0 = async (_0x1d4dd4, _0x25cc7f, _0x123e25) => {
    const _0x34ad26 = _0x123e25?.rid || _0x123e25?.songmid || _0x1d4dd4;
    if (!_0x34ad26) {
      throw new Error("yunmge: 缺少 id");
    }
    const _0x2656df = {
      "128k": 128,
      "192k": 192,
      "320k": 320,
      flac: 2000,
      flac24bit: 2000,
      hires: 4000,
      master: 4000
    };
    const _0x1506f8 = _0x2656df[_0x25cc7f] || 320;
    const _0x4a1c65 = `https://api.yunmge.com/kuwo?key=yunmge_key&token=yunmge_token&id=${encodeURIComponent(_0x34ad26)}`;
    const _0x2968c3 = await _0x478fa5(_0x4a1c65, {
      method: "GET",
      timeout: 8000
    });
    const _0x145285 = _0x2968c3.body;
    if (_0x145285?.code === 200 && _0x145285?.data?.all_bitrates) {
      const _0x30ef36 = _0x145285.data.all_bitrates;
      const _0x270fd8 = [4000, 2000, 320, 192, 128];
      for (const _0x5e1e3b of _0x270fd8) {
        if (_0x5e1e3b < _0x1506f8) {
          continue;
        }
        const _0x5e053e = _0x30ef36.find(_0x55fd05 => _0x55fd05.bitrate === _0x5e1e3b || String(_0x55fd05.bitrate) === String(_0x5e1e3b));
        if (_0x5e053e && _0x5e053e.play_url) {
          return _0x5e053e.play_url;
        }
      }
      const _0x1c540b = _0x30ef36.find(_0x3d4a33 => _0x3d4a33.play_url);
      if (_0x1c540b) {
        return _0x1c540b.play_url;
      }
    }
    throw new Error("yunmge 失败");
  };
  const _0x3c068a = async (_0x42fcf7, _0x4499b3, _0x21cc64) => {
    const _0x3586ed = _0x21cc64?.hash || _0x21cc64?.songmid || _0x42fcf7;
    if (!_0x3586ed) {
      throw new Error("念心: 缺少 hash");
    }
    const _0x9ab53 = {
      "128k": "128kmp3",
      "192k": "320kmp3",
      "320k": "320kmp3",
      flac: "2000kflac",
      flac24bit: "4000kflac",
      hires: "hires",
      master: "4000kflac",
      atmos: "4000kflac",
      atmos_plus: "4000kflac"
    };
    const _0x29a30f = _0x9ab53[_0x4499b3] || "320kmp3";
    const _0x5ab84f = `https://mcp.nianxinxz.com/kgqq/kg.php?id=${encodeURIComponent(_0x3586ed)}&level=${_0x29a30f}&type=mp3`;
    const _0x2e5b56 = await _0x478fa5(_0x5ab84f, {
      method: "GET",
      timeout: 8000
    });
    const _0x213599 = _0x2e5b56.body;
    if (_0x213599?.code === 200 && _0x213599?.url) {
      return _0x213599.url;
    }
    if (typeof _0x213599 === "string" && _0x213599.startsWith("http")) {
      return _0x213599;
    }
    throw new Error("念心 失败");
  };
  const _0x185644 = [{
    name: "QQ官方",
    fetch: async (_0x1c0236, _0x21e11f) => {
      const _0x1d8738 = _0x236fbe[_0x21e11f];
      if (!_0x1d8738) {
        throw new Error("不支持的音质");
      }
      const _0x1076bd = _0x46339b();
      const _0x3f4804 = _0x1d8738.s + _0x1c0236 + _0x1d8738.e;
      const _0x373a72 = {
        req_0: {
          module: "vkey.GetVkeyServer",
          method: "CgiGetVkey",
          param: {
            filename: [_0x3f4804],
            guid: _0x1076bd,
            songmid: [_0x1c0236],
            songtype: [0],
            uin: "0",
            loginflag: _0xe14af0 ? 1 : 0,
            platform: "20"
          }
        },
        loginUin: "0",
        comm: {
          uin: "0",
          format: "json",
          ct: 24,
          cv: 0
        }
      };
      const _0x5763ed = {
        "Content-Type": "application/json",
        "User-Agent": "Mozilla/5.0",
        Referer: "https://y.qq.com/"
      };
      if (_0xe14af0) {
        _0x5763ed.Cookie = _0x4953c7;
      }
      const _0x275cd5 = await _0x478fa5("https://u.y.qq.com/cgi-bin/musicu.fcg", {
        method: "POST",
        headers: _0x5763ed,
        body: JSON.stringify(_0x373a72)
      });
      const _0x2cef3d = _0x275cd5.body;
      if (_0x2cef3d && _0x2cef3d.req_0 && _0x2cef3d.req_0.data && _0x2cef3d.req_0.data.midurlinfo && _0x2cef3d.req_0.data.midurlinfo[0] && _0x2cef3d.req_0.data.midurlinfo[0].purl) {
        const _0xe0eccd = _0x2cef3d.req_0.data.sip || ["https://isure.stream.qqmusic.qq.com/"];
        return _0xe0eccd[Math.floor(Math.random() * _0xe0eccd.length)] + _0x2cef3d.req_0.data.midurlinfo[0].purl;
      }
      throw new Error("QQ官方: 无数据");
    }
  }, {
    name: "星海主后端",
    fetch: async (_0x2a24f0, _0x7f05ea) => {
      const _0xb5426d = await _0x478fa5("https://yy.zddyr.top/lx/api/?source=qq&songmid=" + _0x2a24f0 + "&quality=" + _0x7f05ea, {
        method: "GET",
        timeout: 8000,
        headers: {
          "User-Agent": "Mozilla/5.0"
        }
      });
      const _0x2ab75b = _0xb5426d.body;
      if (_0x2ab75b && _0x2ab75b.code === 200 && _0x2ab75b.url) {
        return _0x2ab75b.url;
      }
      throw new Error("星海主后端: " + (_0x2ab75b?.msg || "无数据"));
    }
  }, {
    name: "星海备后端",
    fetch: async (_0x24265c, _0x3fbdfa) => {
      const _0x1fc2bb = await _0x478fa5("https://zrcdy.dpdns.org/lx/api/api.php?source=qq&songmid=" + _0x24265c + "&quality=" + _0x3fbdfa, {
        method: "GET",
        timeout: 8000,
        headers: {
          "User-Agent": "Mozilla/5.0"
        }
      });
      const _0x189f39 = _0x1fc2bb.body;
      if (_0x189f39 && _0x189f39.code === 200 && _0x189f39.url) {
        return _0x189f39.url;
      }
      throw new Error("星海备后端: " + (_0x189f39?.msg || "无数据"));
    }
  }, {
    name: "溯音QQ",
    fetch: async (_0x1eadee, _0x5738e6) => {
      const _0x2b482f = {
        "128k": "7",
        "320k": "5",
        flac: "4",
        flac24bit: "1",
        hires: "1",
        atmos: "1",
        master: "1"
      };
      const _0x5aa176 = _0x2b482f[_0x5738e6] || "7";
      const _0xb0ec64 = await _0x478fa5("https://oiapi.net/api/QQ_Music?key=oiapi-ef6133b7-ac2f-dc7d-878c-d3e207a82575&type=json&br=" + _0x5aa176 + "&n=1&mid=" + _0x1eadee, {
        method: "GET",
        timeout: 8000,
        headers: {
          "User-Agent": "Mozilla/5.0",
          Accept: "application/json"
        }
      });
      const _0x4aee44 = _0xb0ec64.body;
      const _0x595ef9 = _0x279d90(_0x4aee44, [["data", "music"], ["data", "url"], ["url"]]);
      if (_0x595ef9) {
        return _0x595ef9;
      }
      throw new Error("溯音QQ: 无数据");
    }
  }, {
    name: "xcvts",
    fetch: async (_0xdfe704, _0x5bdbd9) => {
      const _0x1f6c85 = ["78993344b9bf1105655599009cdba3d2", "ce778eb0d1858edfb4b2071a115f1edf"];
      const _0x2a8120 = {
        "128k": "standard",
        "320k": "exhigh",
        flac: "lossless",
        flac24bit: "hires"
      };
      const _0x1ec3a6 = _0x2a8120[_0x5bdbd9] || "standard";
      const _0x25e88b = [];
      for (const _0x32cbde of _0x1f6c85) {
        try {
          const _0x35960b = await _0x478fa5("https://api.xcvts.cn/api/music/qq?apiKey=" + _0x32cbde + "&mid=" + _0xdfe704 + "&type=" + _0x1ec3a6, {
            method: "GET",
            timeout: 10000,
            headers: {
              "User-Agent": "Mozilla/5.0",
              Accept: "application/json"
            }
          });
          const _0x4b6807 = _0x35960b.body;
          const _0x4c7334 = _0x279d90(_0x4b6807, [["data", "music"], ["data", "url"], ["url"]]);
          if (_0x4c7334) {
            return _0x4c7334;
          }
        } catch (_0x233629) {
          _0x25e88b.push(_0x233629.message);
        }
      }
      throw new Error("xcvts: " + _0x25e88b.join(" | "));
    }
  }, {
    name: "vkeys",
    fetch: async (_0x43e8a5, _0x59834a) => {
      const _0x3cf538 = {
        "128k": "8",
        "320k": "9",
        flac: "10",
        flac24bit: "16",
        hires: "14",
        atmos: "13",
        atmos_plus: "12",
        master: "11"
      };
      const _0x3ca371 = _0x3cf538[_0x59834a];
      if (!_0x3ca371) {
        throw new Error("vkeys 不支持的音质");
      }
      const _0x347e4a = await _0x478fa5("https://api.vkeys.cn/v2/music/tencent/geturl?mid=" + _0x43e8a5 + "&quality=" + _0x3ca371, {
        method: "GET",
        timeout: 10000,
        headers: {
          "User-Agent": "Mozilla/5.0",
          Accept: "application/json"
        }
      });
      const _0x53ce54 = _0x347e4a.body;
      if (_0x53ce54 && _0x53ce54.data && _0x53ce54.data.url) {
        return _0x53ce54.data.url;
      }
      if (_0x53ce54 && _0x53ce54.url) {
        return _0x53ce54.url;
      }
      throw new Error("vkeys: 无数据");
    }
  }, {
    name: "vkeys旧版",
    fetch: async (_0x3397d9, _0x1b8f35) => {
      const _0x57e4e9 = {
        "128k": "8",
        "320k": "9",
        flac: "10",
        flac24bit: "16",
        hires: "14",
        atmos: "13",
        atmos_plus: "12",
        master: "11"
      };
      const _0x1a6890 = _0x57e4e9[_0x1b8f35];
      if (!_0x1a6890) {
        throw new Error("vkeys旧版 不支持的音质");
      }
      const _0x4a857d = await _0x478fa5("https://api.vkeys.cn/music/tencent/song/link?mid=" + _0x3397d9 + "&quality=" + _0x1a6890, {
        method: "GET",
        timeout: 10000,
        headers: {
          "User-Agent": "Mozilla/5.0",
          Accept: "application/json"
        }
      });
      const _0x45a6ac = _0x4a857d.body;
      const _0x1f63bb = _0x279d90(_0x45a6ac, [["data", "url"], ["url"]]);
      if (_0x1f63bb) {
        return _0x1f63bb;
      }
      throw new Error("vkeys旧版: 无数据");
    }
  }, {
    name: "柳云API",
    fetch: async (_0x501e45, _0x3f2ef8) => {
      const _0x4a12a2 = {
        "128k": "128k",
        "320k": "320k",
        flac: "flac",
        flac24bit: "master",
        hires: "atmos",
        atmos: "atmos",
        atmos_plus: "atmos",
        master: "master"
      };
      const _0x1cf6b2 = _0x4a12a2[_0x3f2ef8] || "128k";
      let _0x2645bd = "";
      try {
        const _0x32e0d3 = await _0x478fa5("https://github.com/CharlesPikachu/musicdl/releases/download/keys/baimusic.txt", {
          method: "GET",
          timeout: 5000
        });
        _0x2645bd = String(_0x32e0d3.body || "").trim();
      } catch (_0x2f6328) {}
      const _0x44fd39 = await _0x478fa5("https://api.liuyunidc.cn/baimusic/musicurl.php?source=tx&musicId=" + _0x501e45 + "&quality=" + _0x1cf6b2 + (_0x2645bd ? "&card=" + encodeURIComponent(_0x2645bd) : ""), {
        method: "GET",
        timeout: 10000,
        headers: {
          "User-Agent": "Mozilla/5.0",
          Accept: "application/json",
          Referer: "http://api.liuyunidc.cn/baimusic/"
        }
      });
      const _0x42b572 = _0x44fd39.body;
      const _0x8b32ba = _0x279d90(_0x42b572, [["url"], ["data", "url"]]);
      if (_0x8b32ba) {
        return _0x8b32ba;
      }
      throw new Error("柳云API: 无数据");
    }
  }, {
    name: "317ak",
    fetch: async (_0x5f1cf7, _0x4ea102) => {
      const _0x465cbf = {
        "128k": "5",
        "320k": "6",
        flac: "8",
        flac24bit: "7",
        hires: "9",
        atmos: "10",
        atmos_plus: "10",
        master: "10"
      };
      const _0x3be933 = _0x465cbf[_0x4ea102] || "5";
      const _0x44ef55 = await _0x478fa5("https://api.317ak.cn/api/yinyue/qqyinyue?ckey=ZK76QJCIH5PPICJOOXUH&i=" + _0x5f1cf7 + "&br=" + _0x3be933 + "&type=json&lrc=1", {
        method: "GET",
        timeout: 10000,
        headers: {
          "User-Agent": "Mozilla/5.0",
          Accept: "application/json"
        }
      });
      const _0x3e3ec2 = _0x44ef55.body;
      const _0xbb5031 = _0x279d90(_0x3e3ec2, [["url"], ["data", "url"]]);
      if (_0xbb5031) {
        return _0xbb5031;
      }
      throw new Error("317ak: 无数据");
    }
  }, {
    name: "nki",
    fetch: async (_0x53bbdb, _0xf503de) => {
      if (_0xf503de !== "flac") {
        throw new Error("nki仅支持flac");
      }
      const _0x4b4b81 = ["28fece925439b052792a97989c870ced3803a71c6b534f71e5a5338b2d31ef8", "c4c4f5fc36bad4cacb98839e14fea40277b35ea2eb1babdad7bbde128400f3b1"];
      const _0x1afaf1 = [];
      for (const _0x28a701 of _0x4b4b81) {
        try {
          const _0x4069ec = await _0x478fa5("https://api.nki.pw/API/music_open_api.php?mid=" + _0x53bbdb + "&apikey=" + _0x28a701, {
            method: "GET",
            timeout: 10000,
            headers: {
              "User-Agent": "Mozilla/5.0",
              Accept: "application/json"
            }
          });
          const _0x52e99b = _0x4069ec.body;
          const _0x4c3a01 = _0x279d90(_0x52e99b, [["song_play_url_sq"], ["song_play_url_pq"], ["song_play_url_hq"], ["song_play_url"], ["song_play_url_standard"]]);
          if (_0x4c3a01) {
            return _0x4c3a01;
          }
        } catch (_0x28b866) {
          _0x1afaf1.push(_0x28b866.message);
        }
      }
      throw new Error("nki: " + _0x1afaf1.join(" | "));
    }
  }, {
    name: "tang",
    fetch: async (_0x45256f, _0x32ce2c) => {
      if (_0x32ce2c !== "flac") {
        throw new Error("tang仅支持flac");
      }
      const _0x42c4c5 = await _0x478fa5("https://tang.api.s01s.cn/music_open_api.php?mid=" + _0x45256f, {
        method: "GET",
        timeout: 10000,
        headers: {
          "User-Agent": "Mozilla/5.0",
          Accept: "application/json"
        }
      });
      const _0x4be4be = _0x42c4c5.body;
      const _0x1d2972 = _0x279d90(_0x4be4be, [["song_play_url_sq"], ["song_play_url_pq"], ["song_play_url_hq"], ["song_play_url"], ["song_play_url_standard"]]);
      if (_0x1d2972) {
        return _0x1d2972;
      }
      throw new Error("tang: 无数据");
    }
  }, {
    name: "玉宁熙",
    fetch: async (_0x3552f6, _0x40f74f) => {
      const _0x30ffe4 = {
        "128k": "标准",
        "320k": "HQ",
        flac: "SQ",
        flac24bit: "母带",
        hires: "母带",
        atmos: "母带",
        master: "母带"
      };
      const _0x52171f = _0x30ffe4[_0x40f74f] || "标准";
      const _0x2f244a = await _0x478fa5("https://api-v2.yuafeng.cn/API/qqmusic.php?type=" + encodeURIComponent(_0x52171f) + "&mid=" + _0x3552f6 + "&apikey=3ff23523e47465224a3f48579acf41f241540ce04b6cc0b94164f37a5b6299d5", {
        method: "GET",
        timeout: 10000,
        headers: {
          "User-Agent": "Mozilla/5.0",
          Accept: "application/json"
        }
      });
      const _0x12bb28 = _0x2f244a.body;
      if (_0x12bb28 && _0x12bb28.data && _0x12bb28.data.music) {
        return _0x12bb28.data.music;
      }
      throw new Error("玉宁熙: 无数据");
    }
  }, {
    name: "收集聚合",
    fetch: async (_0x410c66, _0x49d43e) => {
      const _0x744b25 = await _0x478fa5("https://cyapi.top/API/qq_music.php?apikey=1ffdf5733f5d538760e63d7e46ba17438d9f7b9dfc18c51be1109386fd74c3a1&type=json&mid=" + _0x410c66, {
        method: "GET",
        timeout: 10000,
        headers: {
          "User-Agent": "Mozilla/5.0",
          Accept: "application/json"
        }
      });
      const _0x339b25 = _0x744b25.body;
      if (_0x339b25 && _0x339b25.url) {
        return _0x339b25.url;
      }
      throw new Error("收集聚合: 无数据");
    }
  }, {
    name: "lxmusic88",
    fetch: async (_0x257fce, _0x5ac811) => {
      try {
        const _0x25c33d = await _0x478fa5("https://88.lxmusic.xn--fiqs8s/lxmusicv4/url/tx/" + _0x257fce + "/" + _0x5ac811, {
          method: "GET",
          timeout: 8000,
          headers: {
            "User-Agent": "Mozilla/5.0",
            Accept: "application/json",
            "x-request-key": "lxmusic"
          }
        });
        const _0x55a06a = _0x25c33d.body;
        if (_0x55a06a && (_0x55a06a.code === 0 || _0x55a06a.code === 200) && _0x55a06a.data) {
          return _0x55a06a.data;
        }
        if (_0x55a06a && _0x55a06a.url) {
          return _0x55a06a.url;
        }
      } catch (_0x18910b) {}
      const _0x2479d3 = await _0x478fa5("https://88.lxmusic.xn--fiqs8s/lxmusicv3/url/tx/" + _0x257fce + "/" + _0x5ac811, {
        method: "GET",
        timeout: 8000,
        headers: {
          "User-Agent": "Mozilla/5.0",
          Accept: "application/json"
        }
      });
      const _0x5b1787 = _0x2479d3.body;
      if (_0x5b1787 && _0x5b1787.data) {
        return _0x5b1787.data;
      }
      throw new Error("lxmusic88: 无数据");
    }
  }, {
    name: "长青直链",
    fetch: async (_0x3deb5e, _0x35dc62) => {
      const _0x5c5aed = await _0x478fa5("http://175.27.166.236/kgqq1/qq.php?type=mp3&id=" + _0x3deb5e + "&level=" + _0x35dc62, {
        method: "GET",
        timeout: 8000,
        headers: {
          "User-Agent": "Mozilla/5.0"
        }
      });
      const _0x31b22f = _0x5c5aed.body;
      if (typeof _0x31b22f === "string" && (_0x31b22f.startsWith("http://") || _0x31b22f.startsWith("https://"))) {
        return _0x31b22f;
      }
      if (_0x31b22f && _0x31b22f.url) {
        return _0x31b22f.url;
      }
      throw new Error("长青直链: 无数据");
    }
  }, {
    name: "念心直链",
    fetch: async (_0x4401d6, _0x4bf77e) => {
      const _0x87bacf = await _0x478fa5("https://music.nxinxz.com/kgqq/tx.php?id=" + _0x4401d6 + "&level=" + _0x4bf77e + "&type=mp3", {
        method: "GET",
        timeout: 8000,
        headers: {
          "User-Agent": "Mozilla/5.0"
        }
      });
      const _0x5032dd = _0x87bacf.body;
      if (typeof _0x5032dd === "string" && (_0x5032dd.startsWith("http://") || _0x5032dd.startsWith("https://"))) {
        return _0x5032dd;
      }
      if (_0x5032dd && _0x5032dd.url) {
        return _0x5032dd.url;
      }
      throw new Error("念心直链: 无数据");
    }
  }, {
    name: "妖狐",
    fetch: async (_0x49ca27, _0x55803f) => {
      const _0x3480e6 = await _0x478fa5("https://api.yaohud.cn/api/music/qq_plus?id=" + _0x49ca27 + "&level=" + _0x55803f, {
        method: "GET",
        timeout: 8000,
        headers: {
          "User-Agent": "Mozilla/5.0",
          Accept: "application/json"
        }
      });
      const _0x21abdd = _0x3480e6.body;
      const _0x260188 = _0x279d90(_0x21abdd, [["url"], ["data", "url"]]);
      if (_0x260188) {
        return _0x260188;
      }
      throw new Error("妖狐: 无数据");
    }
  }, {
    name: "GDStudio",
    fetch: async (_0x68a24f, _0x30f19e) => {
      const _0x51bf7b = {
        "128k": "128",
        "320k": "320",
        flac: "740",
        flac24bit: "999",
        hires: "999"
      };
      const _0x4bf714 = _0x51bf7b[_0x30f19e] || "128";
      const _0x45b7ba = await _0x478fa5("https://music-api.gdstudio.xyz/api.php?types=url&source=qq&id=" + _0x68a24f + "&br=" + _0x4bf714, {
        method: "GET",
        timeout: 8000,
        headers: {
          "User-Agent": "Mozilla/5.0",
          Accept: "application/json"
        }
      });
      const _0x14573a = _0x45b7ba.body;
      if (_0x14573a && _0x14573a.url) {
        return _0x14573a.url;
      }
      throw new Error("GDStudio: 无数据");
    }
  }, {
    name: "ChKsZ",
    fetch: async (_0x599c8f, _0x475ede) => {
      const _0x2bf4ea = await _0x478fa5("https://api.chksz.top/api", {
        method: "POST",
        timeout: 8000,
        headers: {
          "Content-Type": "application/json",
          "User-Agent": "Mozilla/5.0"
        },
        body: JSON.stringify({
          source: "qq",
          songmid: _0x599c8f,
          quality: _0x475ede
        })
      });
      const _0x11462d = _0x2bf4ea.body;
      if (_0x11462d && _0x11462d.code === 200 && _0x11462d.data && _0x11462d.data.url) {
        return _0x11462d.data.url;
      }
      throw new Error("ChKsZ: " + (_0x11462d?.msg || "无数据"));
    }
  }, {
    name: "Huibq",
    fetch: async (_0x4373df, _0x433782) => {
      const _0x706cfe = await _0x478fa5("https://lxmusicapi.onrender.com/url/tx/" + _0x4373df + "/" + _0x433782, {
        method: "GET",
        timeout: 10000,
        headers: {
          "User-Agent": "Mozilla/5.0",
          Accept: "application/json",
          "X-Request-Key": "share-v3"
        }
      });
      const _0x588e26 = _0x706cfe.body;
      if (_0x588e26 && _0x588e26.code === 0) {
        if (_0x588e26.url) {
          return _0x588e26.url;
        }
        if (_0x588e26.data && _0x588e26.data.url) {
          return _0x588e26.data.url;
        }
      }
      throw new Error("Huibq: 无数据");
    }
  }, {
    name: "聚合API",
    fetch: async (_0x1cce9e, _0x2c0c34) => {
      const _0x5dc3b3 = await _0x478fa5("https://api.music.lerd.dpdns.org/tx", {
        method: "POST",
        timeout: 10000,
        headers: {
          "Content-Type": "application/json",
          "User-Agent": "Mozilla/5.0"
        },
        body: JSON.stringify({
          musicInfo: {
            songmid: _0x1cce9e
          },
          type: _0x2c0c34
        })
      });
      const _0x58f7cd = _0x5dc3b3.body;
      if (_0x58f7cd && _0x58f7cd.code === 200 && _0x58f7cd.data && _0x58f7cd.data.url) {
        return _0x58f7cd.data.url;
      }
      throw new Error("聚合API: 无数据");
    }
  }, {
    name: "FishAPI",
    fetch: async (_0x47f07d, _0x566ef5) => {
      const _0x8e5bba = {
        "128k": 128,
        "320k": 320,
        flac: 740,
        flac24bit: 999
      };
      const _0x1cc302 = _0x8e5bba[_0x566ef5];
      if (!_0x1cc302) {
        throw new Error("FishAPI 不支持的音质");
      }
      const _0x52ec97 = await _0x4c1671({
        types: "url",
        id: _0x47f07d,
        source: "qq",
        br: _0x1cc302
      }, encodeURIComponent(_0x47f07d));
      const _0x36cec9 = _0x52ec97 && _0x52ec97.url ? _0x2c8804(String(_0x52ec97.url)) : "";
      if (_0x36cec9.startsWith("http")) {
        return _0x36cec9;
      }
      throw new Error("FishAPI: 无数据");
    }
  }, {
    name: "汽水VIP",
    fetch: async (_0x4f9397, _0x451dfe) => {
      const _0x57111f = {
        "128k": "standard",
        "320k": "exhigh",
        flac: "lossless",
        flac24bit: "hires"
      };
      const _0x2f3b86 = _0x57111f[_0x451dfe] || "standard";
      const _0x1f490c = await _0x478fa5("https://api.vsaa.cn/api/music.qishui.vip?act=song&id=" + _0x4f9397 + "&quality=" + _0x2f3b86, {
        method: "GET",
        timeout: 10000,
        headers: {
          "User-Agent": "Mozilla/5.0",
          Accept: "application/json"
        }
      });
      const _0x591e8b = _0x1f490c.body;
      const _0x2c33b3 = _0x279d90(_0x591e8b, [["data", "data", 0, "url"], ["data", "data", "url"], ["data", "url"], ["url"]]);
      if (_0x2c33b3) {
        return _0x2c33b3;
      }
      throw new Error("汽水VIP: 无数据");
    }
  }, {
    name: "HYWmusic",
    fetch: async (_0x3b4e6c, _0x10189a) => {
      const _0x3e1f26 = await _0x478fa5(_0x28463f + "/api/music/url?source=tx&songId=" + _0x3b4e6c + "&quality=" + _0x10189a + "&key=" + _0x24cf8d, {
        method: "GET",
        timeout: 10000,
        headers: {
          "User-Agent": "Mozilla/5.0",
          Accept: "application/json",
          "X-Card-Key": _0x24cf8d
        }
      });
      const _0x137fcb = _0x3e1f26.body;
      if (_0x137fcb && _0x137fcb.code === 200) {
        if (_0x137fcb.url) {
          return _0x137fcb.url;
        }
        if (_0x137fcb.data && _0x137fcb.data.url) {
          return _0x137fcb.data.url;
        }
      }
      throw new Error("HYWmusic: 无数据");
    }
  }, {
    name: "QQ越权",
    fetch: _0x521318
  }, {
    name: "ygking QQ",
    fetch: _0x3c73b4
  }];
  const _0x4d5718 = [{
    name: "ikun网易云",
    fetch: async (_0x3cee45, _0x32e0ca, _0x48b42c) => {
      const _0x144e55 = _0x48b42c?.hash ?? _0x3cee45;
      const _0x6f8869 = await _0x478fa5("https://c.wwwweb.top/music/url", {
        method: "POST",
        timeout: 10000,
        headers: {
          "Content-Type": "application/json",
          "User-Agent": "lx-music-request/2.9.0",
          "X-Api-Key": ""
        },
        body: {
          source: "wy",
          musicId: _0x144e55,
          quality: _0x32e0ca
        },
        follow_max: 5
      });
      const _0x1d6cc0 = _0x6f8869.body;
      if (!_0x1d6cc0 || isNaN(Number(_0x1d6cc0.code))) {
        throw new Error("ikun网易云: 未知错误");
      }
      if (_0x1d6cc0.code === 200 && _0x1d6cc0.url) {
        return _0x1d6cc0.url;
      }
      if (_0x1d6cc0.code === 403) {
        throw new Error("ikun网易云: 鉴权失败");
      }
      if (_0x1d6cc0.code === 429) {
        throw new Error("ikun网易云: 请求过速");
      }
      throw new Error("ikun网易云: " + (_0x1d6cc0.message || "获取URL失败"));
    }
  }, {
    name: "网易云官方",
    fetch: async (_0x5852c2, _0x177cf0) => {
      const _0x4344f0 = _0x2b6b20[_0x177cf0] || "standard";
      const _0x81e76 = "https://interface3.music.163.com/eapi/song/enhance/player/url/v1";
      const _0x123a37 = "/api/song/enhance/player/url/v1";
      const _0x4119d9 = {
        ids: [Number(_0x5852c2)],
        level: _0x4344f0,
        encodeType: "flac",
        immerseType: "c51"
      };
      const _0x345a01 = _0x4e73ad(_0x123a37, _0x4119d9);
      let _0x5bcc43 = "os=pc; appver=; osver=; deviceId=pyncm!";
      if (_0x5012ab) {
        _0x5bcc43 = _0x605d3b + "; " + _0x5bcc43;
      }
      const _0x383023 = await _0x478fa5(_0x81e76, {
        method: "POST",
        timeout: 10000,
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; WOW64) AppleWebKit/537.36 (KHTML, like Gecko) Safari/537.36 Chrome/91.0.4472.164 NeteaseMusicDesktop/2.10.2.200154",
          Referer: "https://music.163.com/",
          Cookie: _0x5bcc43
        },
        form: _0x345a01
      });
      const _0x5edfea = _0x383023.body;
      if (_0x5edfea && _0x5edfea.data && _0x5edfea.data[0] && _0x5edfea.data[0].url && !_0x5edfea.data[0].freeTrialInfo) {
        return _0x5edfea.data[0].url;
      }
      if (_0x5edfea && _0x5edfea.data && _0x5edfea.data[0] && _0x5edfea.data[0].freeTrialInfo) {
        throw new Error("VIP歌曲仅试听（配置Cookie后可用完整版）");
      }
      throw new Error("网易云官方: 无数据");
    }
  }, {
    name: "ChKsZ-VIP",
    fetch: async (_0x50f4d9, _0x22a94f) => {
      const _0x4fe58c = _0x2b6b20[_0x22a94f] || "standard";
      const _0x556659 = await _0x478fa5("https://api.chksz.top/api/163_music?id=" + _0x50f4d9 + "&level=" + _0x4fe58c, {
        method: "GET",
        timeout: 10000,
        headers: {
          "User-Agent": "Mozilla/5.0",
          Accept: "application/json",
          Referer: "https://cp.chksz.top/"
        }
      });
      const _0xb1d022 = _0x556659.body;
      if (_0xb1d022 && _0xb1d022.code === 200 && _0xb1d022.data && _0xb1d022.data.url) {
        return _0xb1d022.data.url;
      }
      throw new Error("ChKsZ-VIP: " + (_0xb1d022?.msg || "无数据"));
    }
  }, {
    name: "笒鬼鬼",
    fetch: async (_0x271ccc, _0x553a3c) => {
      const _0x51408a = _0x2b6b20[_0x553a3c] || "standard";
      const _0x1aa979 = await _0x478fa5("https://api.cenguigui.cn/api/netease/music_v1.php?id=" + _0x271ccc + "&type=json&level=" + _0x51408a, {
        method: "GET",
        timeout: 10000,
        headers: {
          "User-Agent": "Mozilla/5.0",
          Accept: "application/json"
        }
      });
      const _0x5190c3 = _0x1aa979.body;
      if (_0x5190c3 && _0x5190c3.data && _0x5190c3.data.url) {
        return _0x5190c3.data.url;
      }
      if (_0x5190c3 && _0x5190c3.url) {
        return _0x5190c3.url;
      }
      throw new Error("笒鬼鬼: 无数据");
    }
  }, {
    name: "溯音163",
    fetch: async (_0x3a2b56, _0x1fdefd) => {
      const _0x49b61d = await _0x478fa5("https://oiapi.net/api/Music_163?id=" + _0x3a2b56 + "&type=json", {
        method: "GET",
        timeout: 8000,
        headers: {
          "User-Agent": "Mozilla/5.0",
          Accept: "application/json"
        }
      });
      const _0x1114fa = _0x49b61d.body;
      if (_0x1114fa && _0x1114fa.url) {
        return _0x1114fa.url;
      }
      if (_0x1114fa && _0x1114fa.data && _0x1114fa.data[0] && _0x1114fa.data[0].url) {
        return _0x1114fa.data[0].url;
      }
      if (_0x1114fa && _0x1114fa.data && _0x1114fa.data.url) {
        return _0x1114fa.data.url;
      }
      throw new Error("溯音163: 无数据");
    }
  }, {
    name: "toubiec",
    fetch: async (_0x288d1f, _0x57292a) => {
      const _0x240968 = _0x2b6b20[_0x57292a] || "standard";
      const _0x1b19b0 = await _0x478fa5("https://wyapi.toubiec.cn/api/music/url", {
        method: "POST",
        timeout: 10000,
        headers: {
          "Content-Type": "application/json",
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36",
          Origin: "https://wyapi.toubiec.cn",
          Referer: "https://wyapi.toubiec.cn/"
        },
        body: JSON.stringify({
          id: _0x288d1f,
          level: _0x240968
        })
      });
      const _0x92315c = _0x1b19b0.body;
      if (_0x92315c && _0x92315c.data && _0x92315c.data[0] && _0x92315c.data[0].url) {
        return _0x92315c.data[0].url;
      }
      if (_0x92315c && _0x92315c.url) {
        return _0x92315c.url;
      }
      throw new Error("toubiec: 无数据");
    }
  }, {
    name: "GDStudio",
    fetch: async (_0x5a9ee1, _0x4b4fed) => {
      const _0x50d858 = {
        "128k": "128",
        "320k": "320",
        flac: "740",
        flac24bit: "999",
        hires: "999"
      };
      const _0x36a2c6 = _0x50d858[_0x4b4fed] || "128";
      const _0xb20da1 = await _0x478fa5("https://music-api.gdstudio.xyz/api.php?use_xbridge3=true&loader_name=forest&need_sec_link=1&sec_link_scene=im&theme=light&types=url&source=netease&id=" + _0x5a9ee1 + "&br=" + _0x36a2c6, {
        method: "GET",
        timeout: 10000,
        headers: {
          "User-Agent": "Mozilla/5.0",
          Accept: "application/json"
        }
      });
      const _0x55c5 = _0xb20da1.body;
      if (_0x55c5 && _0x55c5.url) {
        return _0x55c5.url;
      }
      throw new Error("GDStudio: 无数据");
    }
  }, {
    name: "星海主后端",
    fetch: async (_0x5c2210, _0x287189) => {
      const _0x3089d7 = await _0x478fa5("https://yy.zddyr.top/lx/api/?source=netease&songmid=" + _0x5c2210 + "&quality=" + _0x287189, {
        method: "GET",
        timeout: 8000,
        headers: {
          "User-Agent": "Mozilla/5.0"
        }
      });
      const _0x4d0325 = _0x3089d7.body;
      if (_0x4d0325 && _0x4d0325.code === 200 && _0x4d0325.url) {
        return _0x4d0325.url;
      }
      throw new Error("星海主后端: " + (_0x4d0325?.msg || "无数据"));
    }
  }, {
    name: "星海备后端",
    fetch: async (_0x1cd6b4, _0x3517c9) => {
      const _0x64c11f = await _0x478fa5("https://zrcdy.dpdns.org/lx/api/api.php?source=netease&songmid=" + _0x1cd6b4 + "&quality=" + _0x3517c9, {
        method: "GET",
        timeout: 8000,
        headers: {
          "User-Agent": "Mozilla/5.0"
        }
      });
      const _0x5ae447 = _0x64c11f.body;
      if (_0x5ae447 && _0x5ae447.code === 200 && _0x5ae447.url) {
        return _0x5ae447.url;
      }
      throw new Error("星海备后端: " + (_0x5ae447?.msg || "无数据"));
    }
  }, {
    name: "bugpk",
    fetch: async (_0x283d36, _0x53abd6) => {
      const _0x1d5196 = _0x2b6b20[_0x53abd6] || "standard";
      const _0x4d49f9 = await _0x478fa5("https://api.bugpk.com/api/163_music?type=json&ids=" + _0x283d36 + "&level=" + _0x1d5196, {
        method: "GET",
        timeout: 10000,
        headers: {
          "User-Agent": "Mozilla/5.0",
          Accept: "application/json"
        }
      });
      const _0x521eae = _0x4d49f9.body;
      const _0x336d33 = _0x279d90(_0x521eae, [["url"], ["data", "url"], ["data", 0, "url"]]);
      if (_0x336d33) {
        return _0x336d33;
      }
      throw new Error("bugpk: 无数据");
    }
  }, {
    name: "念心直链",
    fetch: async (_0x38bcbf, _0x500d95) => {
      const _0x3bc18f = await _0x478fa5("http://music.nxinxz.com/wy.php?id=" + _0x38bcbf + "&level=" + _0x500d95 + "&type=mp3", {
        method: "GET",
        timeout: 8000,
        headers: {
          "User-Agent": "Mozilla/5.0"
        }
      });
      const _0x29413b = _0x3bc18f.body;
      if (typeof _0x29413b === "string" && (_0x29413b.startsWith("http://") || _0x29413b.startsWith("https://"))) {
        return _0x29413b;
      }
      if (_0x29413b && _0x29413b.url) {
        return _0x29413b.url;
      }
      throw new Error("念心直链: 无数据");
    }
  }, {
    name: "长青直链",
    fetch: async (_0xff6637, _0x5db7ce) => {
      const _0x2fbdba = await _0x478fa5("http://175.27.166.236/wy1/wy.php?type=mp3&id=" + _0xff6637 + "&level=" + _0x5db7ce, {
        method: "GET",
        timeout: 8000,
        headers: {
          "User-Agent": "Mozilla/5.0"
        }
      });
      const _0x17376b = _0x2fbdba.body;
      if (typeof _0x17376b === "string" && (_0x17376b.startsWith("http://") || _0x17376b.startsWith("https://"))) {
        return _0x17376b;
      }
      if (_0x17376b && _0x17376b.url) {
        return _0x17376b.url;
      }
      throw new Error("长青直链: 无数据");
    }
  }, {
    name: "妖狐",
    fetch: async (_0x2fff1c, _0x43a669) => {
      const _0x48b131 = await _0x478fa5("https://api.yaohud.cn/api/music/wyvip?id=" + _0x2fff1c + "&level=" + _0x43a669, {
        method: "GET",
        timeout: 8000,
        headers: {
          "User-Agent": "Mozilla/5.0",
          Accept: "application/json"
        }
      });
      const _0x18813b = _0x48b131.body;
      const _0x597ae7 = _0x279d90(_0x18813b, [["url"], ["data", "url"]]);
      if (_0x597ae7) {
        return _0x597ae7;
      }
      throw new Error("妖狐: 无数据");
    }
  }, {
    name: "lxmusic88",
    fetch: async (_0x2c1754, _0x1be5f9) => {
      const _0x29db87 = _0x2b6b20[_0x1be5f9] || "standard";
      const _0x5bb608 = await _0x478fa5("https://88.lxmusic.xn--fiqs8s/lxmusicv4/url/wy/" + _0x2c1754 + "/" + _0x29db87, {
        method: "GET",
        timeout: 8000,
        headers: {
          "User-Agent": "Mozilla/5.0",
          Accept: "application/json",
          "x-request-key": "lxmusic"
        }
      });
      const _0x5bd182 = _0x5bb608.body;
      if (_0x5bd182 && (_0x5bd182.code === 0 || _0x5bd182.code === 200)) {
        if (_0x5bd182.data) {
          return _0x5bd182.data;
        }
        if (_0x5bd182.url) {
          return _0x5bd182.url;
        }
      }
      throw new Error("lxmusic88: 无数据");
    }
  }, {
    name: "FishAPI",
    fetch: async (_0x3939e7, _0x2eba17) => {
      const _0x3fe03c = {
        "128k": 128,
        "320k": 320,
        flac: 740,
        flac24bit: 999
      };
      const _0xab39be = _0x3fe03c[_0x2eba17];
      if (!_0xab39be) {
        throw new Error("FishAPI 不支持的音质");
      }
      const _0x21fe7e = await _0x4c1671({
        types: "url",
        id: _0x3939e7,
        source: "netease",
        br: _0xab39be
      }, encodeURIComponent(_0x3939e7));
      const _0x25e81e = _0x21fe7e && _0x21fe7e.url ? _0x2c8804(String(_0x21fe7e.url)) : "";
      if (_0x25e81e.startsWith("http")) {
        return _0x25e81e;
      }
      throw new Error("FishAPI: 无数据");
    }
  }, {
    name: "Huibq",
    fetch: async (_0x6cb453, _0x23ba01) => {
      const _0x317d96 = await _0x478fa5("https://lxmusicapi.onrender.com/url/wy/" + _0x6cb453 + "/" + _0x23ba01, {
        method: "GET",
        timeout: 10000,
        headers: {
          "User-Agent": "Mozilla/5.0",
          Accept: "application/json",
          "X-Request-Key": "share-v3"
        }
      });
      const _0x3b4918 = _0x317d96.body;
      if (_0x3b4918 && _0x3b4918.code === 0) {
        if (_0x3b4918.url) {
          return _0x3b4918.url;
        }
        if (_0x3b4918.data && _0x3b4918.data.url) {
          return _0x3b4918.data.url;
        }
      }
      throw new Error("Huibq: 无数据");
    }
  }, {
    name: "聚合API",
    fetch: async (_0x14b86c, _0x3bf4c1) => {
      const _0xff0866 = await _0x478fa5("https://api.music.lerd.dpdns.org/wy", {
        method: "POST",
        timeout: 10000,
        headers: {
          "Content-Type": "application/json",
          "User-Agent": "Mozilla/5.0"
        },
        body: JSON.stringify({
          musicInfo: {
            songmid: _0x14b86c
          },
          type: _0x3bf4c1
        })
      });
      const _0x3ec0b5 = _0xff0866.body;
      if (_0x3ec0b5 && _0x3ec0b5.code === 200 && _0x3ec0b5.data && _0x3ec0b5.data.url) {
        return _0x3ec0b5.data.url;
      }
      throw new Error("聚合API: 无数据");
    }
  }, {
    name: "汽水VIP",
    fetch: async (_0x5bbac8, _0x416beb) => {
      const _0x3a425c = {
        "128k": "standard",
        "320k": "exhigh",
        flac: "lossless",
        flac24bit: "hires"
      };
      const _0x5961ff = _0x3a425c[_0x416beb] || "standard";
      const _0x2edbe8 = await _0x478fa5("https://api.vsaa.cn/api/music.qishui.vip?act=song&id=" + _0x5bbac8 + "&quality=" + _0x5961ff, {
        method: "GET",
        timeout: 10000,
        headers: {
          "User-Agent": "Mozilla/5.0",
          Accept: "application/json"
        }
      });
      const _0x48f951 = _0x2edbe8.body;
      const _0x93ce7f = _0x279d90(_0x48f951, [["data", "data", 0, "url"], ["data", "data", "url"], ["data", "url"], ["url"]]);
      if (_0x93ce7f) {
        return _0x93ce7f;
      }
      throw new Error("汽水VIP: 无数据");
    }
  }, {
    name: "HYWmusic",
    fetch: async (_0x24ec3d, _0x108196) => {
      const _0x3f7dc1 = await _0x478fa5(_0x28463f + "/api/music/url?source=wy&songId=" + _0x24ec3d + "&quality=" + _0x108196 + "&key=" + _0x24cf8d, {
        method: "GET",
        timeout: 10000,
        headers: {
          "User-Agent": "Mozilla/5.0",
          Accept: "application/json",
          "X-Card-Key": _0x24cf8d
        }
      });
      const _0x43561a = _0x3f7dc1.body;
      if (_0x43561a && _0x43561a.code === 200) {
        if (_0x43561a.url) {
          return _0x43561a.url;
        }
        if (_0x43561a.data && _0x43561a.data.url) {
          return _0x43561a.data.url;
        }
      }
      throw new Error("HYWmusic: 无数据");
    }
  }, {
    name: "残像 WY",
    fetch: async (_0xb12053, _0x510ade) => {
      const _0x4d858e = {
        songId: _0xb12053,
        songName: "",
        singer: ""
      };
      return _0x39c048(_0xb12053, _0x510ade, _0x4d858e);
    }
  }];
  const _0x5124f5 = [{
    name: "酷我流媒体",
    fetch: async (_0x4feba7, _0xd9de7c, _0x3f36f9) => {
      const _0x5e5f60 = _0x5b3563[_0xd9de7c] || "master";
      const _0x5b2f75 = _0x3f36f9?.songmid || _0x3f36f9?.id || _0x3f36f9?.hash || _0x3f36f9?.songId || _0x3f36f9?.musicId || _0x4feba7;
      if (!_0x5b2f75) {
        throw new Error("酷我流媒体: 找不到歌曲ID");
      }
      const _0x293b47 = String(_0x5b2f75).trim();
      return "http://175.27.166.236:8928/kwstream?id=" + encodeURIComponent(_0x293b47) + "&level=" + _0x5e5f60 + "&stream=1";
    }
  }, {
    name: "星海主后端",
    fetch: async (_0x2e47e3, _0x247c18, _0x3f160e) => {
      const _0xcec8be = _0x3f160e?.name || "";
      const _0x1dc3b6 = _0x3f160e?.singer || "";
      const _0x20f936 = _0x3f160e?.interval || "";
      const _0x1b1d82 = _0x3f160e?.albumName || _0x3f160e?.album || "";
      const _0x4bd6fa = await _0x478fa5("https://yy.zddyr.top/lx/api/?source=kw&name=" + encodeURIComponent(_0xcec8be) + "&singer=" + encodeURIComponent(_0x1dc3b6) + "&songmid=" + encodeURIComponent(_0x2e47e3) + "&interval=" + encodeURIComponent(_0x20f936) + "&albumName=" + encodeURIComponent(_0x1b1d82) + "&quality=" + _0x247c18, {
        method: "GET",
        timeout: 10000,
        headers: {
          "User-Agent": "Mozilla/5.0"
        }
      });
      const _0x252ba5 = _0x4bd6fa.body;
      if (_0x252ba5 && _0x252ba5.code === 200 && _0x252ba5.url) {
        return _0x252ba5.url;
      }
      throw new Error("星海主后端: " + (_0x252ba5?.msg || "无数据"));
    }
  }, {
    name: "星海备后端",
    fetch: async (_0x470f80, _0x23dd30, _0x3ee981) => {
      const _0x16e23b = _0x3ee981?.name || "";
      const _0x526a5b = _0x3ee981?.singer || "";
      const _0x32d886 = _0x3ee981?.interval || "";
      const _0x5347db = _0x3ee981?.albumName || _0x3ee981?.album || "";
      const _0x1ee332 = await _0x478fa5("https://zrcdy.dpdns.org/lx/api/api.php?source=kw&name=" + encodeURIComponent(_0x16e23b) + "&singer=" + encodeURIComponent(_0x526a5b) + "&songmid=" + encodeURIComponent(_0x470f80) + "&interval=" + encodeURIComponent(_0x32d886) + "&albumName=" + encodeURIComponent(_0x5347db) + "&quality=" + _0x23dd30, {
        method: "GET",
        timeout: 10000,
        headers: {
          "User-Agent": "Mozilla/5.0"
        }
      });
      const _0x1148e8 = _0x1ee332.body;
      if (_0x1148e8 && _0x1148e8.code === 200 && _0x1148e8.url) {
        return _0x1148e8.url;
      }
      throw new Error("星海备后端: " + (_0x1148e8?.msg || "无数据"));
    }
  }, {
    name: "笒鬼鬼",
    fetch: async (_0x35b119, _0x417336) => {
      const _0x383a8b = _0x5f156c[_0x417336] || "128k";
      const _0x53fd4f = await _0x478fa5("https://api.cenguigui.cn/api/kuwo/music_v1.php?id=" + _0x35b119 + "&type=song&format=json&level=" + _0x383a8b, {
        method: "GET",
        timeout: 10000,
        headers: {
          "User-Agent": "Mozilla/5.0",
          Accept: "application/json"
        }
      });
      const _0x15ed52 = _0x53fd4f.body;
      const _0x4a0e7a = _0x279d90(_0x15ed52, [["data", "url"], ["url"]]);
      if (_0x4a0e7a) {
        return _0x4a0e7a;
      }
      throw new Error("笒鬼鬼: 无数据");
    }
  }, {
    name: "聚合API",
    fetch: async (_0x29c04b, _0x227223) => {
      const _0x5e1b9d = await _0x478fa5("https://api.music.lerd.dpdns.org/kw", {
        method: "POST",
        timeout: 10000,
        headers: {
          "Content-Type": "application/json",
          "User-Agent": "Mozilla/5.0"
        },
        body: JSON.stringify({
          musicInfo: {
            songmid: _0x29c04b
          },
          type: _0x227223
        })
      });
      const _0x5e0cd6 = _0x5e1b9d.body;
      if (_0x5e0cd6 && _0x5e0cd6.code === 200 && _0x5e0cd6.data && _0x5e0cd6.data.url) {
        return _0x5e0cd6.data.url;
      }
      throw new Error("聚合API: 无数据");
    }
  }, {
    name: "妖狐",
    fetch: async (_0x22d8f0, _0x13b671) => {
      const _0x5a0dce = await _0x478fa5("https://api.yaohud.cn/api/music/kwvip?id=" + _0x22d8f0 + "&level=" + _0x13b671, {
        method: "GET",
        timeout: 8000,
        headers: {
          "User-Agent": "Mozilla/5.0",
          Accept: "application/json"
        }
      });
      const _0x493b45 = _0x5a0dce.body;
      const _0x3de91d = _0x279d90(_0x493b45, [["url"], ["data", "url"]]);
      if (_0x3de91d) {
        return _0x3de91d;
      }
      throw new Error("妖狐: 无数据");
    }
  }, {
    name: "长青直链",
    fetch: async (_0x314b19, _0x11fb4a) => {
      const _0x4041b0 = _0x1accae(_0x11fb4a);
      const _0x4db4e3 = await _0x478fa5("http://175.27.166.236/kgqq1/kw.php?type=mp3&id=" + _0x314b19 + "&level=" + _0x4041b0, {
        method: "GET",
        timeout: 8000,
        headers: {
          "User-Agent": "Mozilla/5.0"
        }
      });
      const _0x564fc4 = _0x4db4e3.body;
      if (typeof _0x564fc4 === "string" && (_0x564fc4.startsWith("http://") || _0x564fc4.startsWith("https://"))) {
        return _0x564fc4;
      }
      if (_0x564fc4 && _0x564fc4.url) {
        return _0x564fc4.url;
      }
      throw new Error("长青直链: 无数据");
    }
  }, {
    name: "念心直链",
    fetch: async (_0x48f7b3, _0x4deabc) => {
      const _0x401f36 = _0x1accae(_0x4deabc);
      const _0xf2f693 = await _0x478fa5("https://music.nxinxz.com/kgqq/kw.php?id=" + _0x48f7b3 + "&level=" + _0x401f36 + "&type=mp3", {
        method: "GET",
        timeout: 8000,
        headers: {
          "User-Agent": "Mozilla/5.0"
        }
      });
      const _0x4973af = _0xf2f693.body;
      if (typeof _0x4973af === "string" && (_0x4973af.startsWith("http://") || _0x4973af.startsWith("https://"))) {
        return _0x4973af;
      }
      if (_0x4973af && _0x4973af.url) {
        return _0x4973af.url;
      }
      throw new Error("念心直链: 无数据");
    }
  }, {
    name: "酷我官方",
    fetch: async (_0x31f0b3, _0x50ada2, _0x2030f4) => {
      const _0x5c7e79 = {
        "128k": "128kmp3",
        "192k": "128kmp3",
        "320k": "320kmp3",
        flac: "2000kflac",
        flac24bit: "4000kflac"
      };
      const _0x1b83fa = _0x5c7e79[_0x50ada2];
      if (!_0x1b83fa) {
        throw new Error("酷我官方 不支持的音质");
      }
      let _0x58fdd4 = _0x2030f4?.rid || "";
      if (!_0x58fdd4 && _0x2030f4?.musicrid) {
        _0x58fdd4 = String(_0x2030f4.musicrid).replace(/^MUSIC_/, "");
      }
      if (!_0x58fdd4) {
        _0x58fdd4 = _0x31f0b3;
      }
      const _0x5b4639 = await _0x478fa5("https://mobi.kuwo.cn/mobi.s?f=web&rid=" + _0x58fdd4 + "&br=" + _0x1b83fa + "&source=jiakong&type=convert_url_with_sign&surl=1", {
        method: "GET",
        timeout: 10000,
        headers: {
          "User-Agent": "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.114 Mobile Safari/537.36"
        }
      });
      const _0x27afbd = _0x5b4639.body;
      if (_0x27afbd && _0x27afbd.code === 200 && _0x27afbd.data && _0x27afbd.data.surl) {
        return _0x27afbd.data.surl;
      }
      if (_0x27afbd && _0x27afbd.code === 200 && _0x27afbd.data && _0x27afbd.data.url) {
        return _0x27afbd.data.url;
      }
      throw new Error("酷我官方: 无数据");
    }
  }, {
    name: "酷我手机版",
    fetch: async (_0x350911, _0x308782) => {
      const _0xabd87a = {
        "128k": "128kmp3",
        "192k": "128kmp3",
        "320k": "320kmp3",
        flac: "2000kflac",
        flac24bit: "4000kflac"
      };
      const _0x567044 = _0xabd87a[_0x308782];
      if (!_0x567044) {
        throw new Error("酷我手机版 不支持的音质");
      }
      const _0x568dba = await _0x478fa5("https://nmobi.kuwo.cn/mobi.s?f=web&user=0&source=kwplayerhd_ar_4.3.0.8_tianbao_T1A_qirui.apk&type=convert_url_with_sign&rid=" + _0x350911 + "&br=" + _0x567044, {
        method: "GET",
        timeout: 10000,
        headers: {
          "User-Agent": "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36"
        }
      });
      const _0x1aa93b = _0x568dba.body;
      if (_0x1aa93b && _0x1aa93b.code === 200 && _0x1aa93b.data && _0x1aa93b.data.url) {
        return _0x1aa93b.data.url;
      }
      if (_0x1aa93b && _0x1aa93b.code === 200 && _0x1aa93b.data && _0x1aa93b.data.surl) {
        return _0x1aa93b.data.surl;
      }
      throw new Error("酷我手机版: 无数据");
    }
  }, {
    name: "酷我车机版",
    fetch: async (_0x12899f, _0x5e58c6) => {
      const _0x4440a2 = {
        "128k": "128kmp3",
        "192k": "128kmp3",
        "320k": "320kmp3",
        flac: "2000kflac",
        flac24bit: "4000kflac"
      };
      const _0x8553ac = _0x4440a2[_0x5e58c6];
      if (!_0x8553ac) {
        throw new Error("酷我车机版 不支持的音质");
      }
      const _0x47e559 = await _0x478fa5("https://mobi.kuwo.cn/mobi.s?f=web&user=0&source=kwplayercar_ar_6.0.0.9_B_jiakong_vh.apk&type=convert_url_with_sign&br=" + _0x8553ac + "&sig=0&rid=" + _0x12899f, {
        method: "GET",
        timeout: 10000,
        headers: {
          "User-Agent": "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36"
        }
      });
      const _0x3dcd26 = _0x47e559.body;
      if (_0x3dcd26 && _0x3dcd26.code === 200 && _0x3dcd26.data && _0x3dcd26.data.url) {
        return _0x3dcd26.data.url;
      }
      if (_0x3dcd26 && _0x3dcd26.code === 200 && _0x3dcd26.data && _0x3dcd26.data.surl) {
        return _0x3dcd26.data.surl;
      }
      throw new Error("酷我车机版: 无数据");
    }
  }, {
    name: "聆澜",
    fetch: async (_0x1756da, _0x312a0d) => {
      const _0x17d4dc = await _0x478fa5("https://source.shiqianjiang.cn/api/music/url?source=kw&songId=" + _0x1756da + "&quality=" + _0x312a0d, {
        method: "GET",
        timeout: 10000,
        headers: {
          "User-Agent": "Mozilla/5.0",
          Accept: "application/json"
        }
      });
      const _0x430848 = _0x17d4dc.body;
      if (_0x430848 && _0x430848.code === 200 && _0x430848.url) {
        return _0x430848.url;
      }
      if (_0x430848 && _0x430848.data && _0x430848.data.url) {
        return _0x430848.data.url;
      }
      throw new Error("聆澜: 无数据");
    }
  }, {
    name: "HYWmusic",
    fetch: async (_0x13cc58, _0x38bb43) => {
      const _0x1a5c10 = await _0x478fa5(_0x28463f + "/api/music/url?source=kw&songId=" + _0x13cc58 + "&quality=" + _0x38bb43 + "&key=" + _0x24cf8d, {
        method: "GET",
        timeout: 10000,
        headers: {
          "User-Agent": "Mozilla/5.0",
          Accept: "application/json",
          "X-Card-Key": _0x24cf8d
        }
      });
      const _0x4d0aee = _0x1a5c10.body;
      if (_0x4d0aee && _0x4d0aee.code === 200) {
        if (_0x4d0aee.url) {
          return _0x4d0aee.url;
        }
        if (_0x4d0aee.data && _0x4d0aee.data.url) {
          return _0x4d0aee.data.url;
        }
      }
      throw new Error("HYWmusic: 无数据");
    }
  }, {
    name: "溯音酷我",
    fetch: async (_0x25612e, _0x45d6f0, _0x42bb9b) => {
      const _0x24d27d = {
        "128k": "7",
        "192k": "5",
        "320k": "5",
        flac: "1",
        flac24bit: "1"
      };
      const _0x470c2d = _0x24d27d[_0x45d6f0] || "7";
      const _0x59999e = _0x42bb9b?.name || "";
      const _0x2953ce = _0x42bb9b?.singer || "";
      const _0x559f04 = _0x59999e + (_0x2953ce ? " " + _0x2953ce : "");
      if (!_0x559f04) {
        throw new Error("溯音酷我: 缺少歌曲名");
      }
      const _0x4a4514 = await _0x478fa5("https://oiapi.net/api/Kuwo?msg=" + encodeURIComponent(_0x559f04) + "&n=1&br=" + _0x470c2d, {
        method: "GET",
        timeout: 10000,
        headers: {
          "User-Agent": "Mozilla/5.0",
          Accept: "application/json"
        }
      });
      const _0x20f721 = _0x4a4514.body;
      if (_0x20f721 && _0x20f721.data && _0x20f721.data.url) {
        return _0x20f721.data.url;
      }
      if (_0x20f721 && _0x20f721.url) {
        return _0x20f721.url;
      }
      throw new Error("溯音酷我: 无数据");
    }
  }, {
    name: "HelloWorld",
    fetch: async (_0x20450d, _0x147262, _0x23a600) => {
      const _0xaf639d = _0x23a600?.rid || _0x23a600?.hash || _0x23a600?.songmid || _0x23a600?.id || _0x20450d;
      if (!_0xaf639d) {
        throw new Error("HelloWorld: 找不到歌曲ID");
      }
      const _0x4e5da1 = "/lxmusicv4/url/kw/" + _0xaf639d + "/" + _0x147262;
      const _0x13f975 = _0x1c1812(_0x4e5da1);
      const _0x160a55 = _0x546c3c + _0x4e5da1 + "?sign=" + _0x13f975;
      const _0x473d34 = await _0x478fa5(_0x160a55, {
        method: "GET",
        timeout: 10000,
        headers: {
          accept: "application/json",
          "x-request-key": _0x2d4c3d,
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
        }
      });
      const _0x21da84 = _0x473d34.body;
      if (_0x21da84 && (_0x21da84.code === 0 || _0x21da84.code === 200)) {
        const _0x5a53be = _0x21da84.data || _0x21da84.url;
        if (_0x5a53be) {
          return _0x5a53be;
        }
      }
      throw new Error("HelloWorld: " + (_0x21da84?.msg || "无数据"));
    }
  }, {
    name: "yunmge酷我",
    fetch: _0x4083e0
  }, {
    name: "星海酷我",
    fetch: _0x224c21
  }];
  const _0x14b080 = [{
    name: "长青海棠",
    fetch: async (_0x48f4ee, _0xd80a93, _0x188769) => {
      const _0xe2a6b1 = _0x39cea6[_0xd80a93] || "standard";
      const _0xbb6927 = _0x188769?.hash || _0x188769?.songmid || _0x48f4ee;
      const _0x50dcdb = await _0x478fa5("https://musicserver.haitangw.cc/v1/music/resolve-url", {
        method: "POST",
        timeout: 10000,
        headers: {
          "Content-Type": "application/json",
          "User-Agent": "Mozilla/5.0"
        },
        body: JSON.stringify({
          source: "kg",
          rid: _0xbb6927,
          level: _0xe2a6b1
        })
      });
      const _0x31097f = _0x50dcdb.body;
      if (_0x31097f && _0x31097f.code === 0 && _0x31097f.data && _0x31097f.data.url) {
        return _0x31097f.data.url;
      }
      throw new Error("长青海棠: " + (_0x31097f?.msg || "无数据"));
    }
  }, {
    name: "长青SVIP直链",
    fetch: async (_0x48bf55, _0x28172f, _0x55dcd0) => {
      const _0x22ce68 = _0x39cea6[_0x28172f] || "standard";
      const _0x226fc1 = _0x55dcd0?.hash || _0x55dcd0?.songmid || _0x48bf55;
      const _0x3a3470 = "https://music.haitangw.cc/kgqq1/kg.php?type=mp3&id=" + _0x226fc1 + "&level=" + _0x22ce68;
      const _0x1b301f = await _0x478fa5(_0x3a3470, {
        method: "GET",
        timeout: 8000,
        headers: {
          "User-Agent": "Mozilla/5.0"
        }
      });
      const _0x15c324 = _0x1b301f.body;
      if (typeof _0x15c324 === "string" && (_0x15c324.startsWith("http://") || _0x15c324.startsWith("https://"))) {
        return _0x15c324;
      }
      if (_0x15c324 && _0x15c324.url) {
        return _0x15c324.url;
      }
      throw new Error("长青SVIP直链: 无数据");
    }
  }, {
    name: "长青直链",
    fetch: async (_0x57a8cf, _0x4961af, _0x8e8b7c) => {
      const _0x4a5c3a = _0x39cea6[_0x4961af] || "standard";
      const _0x3438ae = _0x8e8b7c?.hash || _0x57a8cf;
      const _0x4f81f4 = await _0x478fa5("http://175.27.166.236/kgqq1/kg.php?type=mp3&id=" + _0x3438ae + "&level=" + _0x4a5c3a, {
        method: "GET",
        timeout: 8000,
        headers: {
          "User-Agent": "Mozilla/5.0"
        }
      });
      const _0x4a3f4c = _0x4f81f4.body;
      if (typeof _0x4a3f4c === "string" && (_0x4a3f4c.startsWith("http://") || _0x4a3f4c.startsWith("https://"))) {
        return _0x4a3f4c;
      }
      if (_0x4a3f4c && _0x4a3f4c.url) {
        return _0x4a3f4c.url;
      }
      throw new Error("长青直链: 无数据");
    }
  }, {
    name: "长青POST",
    fetch: async (_0x3fbf05, _0x445f71, _0x44d3d2) => {
      const _0x2a9c2d = _0x39cea6[_0x445f71] || "standard";
      const _0x441311 = _0x44d3d2?.hash || _0x3fbf05;
      const _0x47e3f4 = await _0x478fa5("http://175.27.166.236/kgqq1/kg.php", {
        method: "POST",
        timeout: 10000,
        headers: {
          "Content-Type": "application/json",
          "User-Agent": "Mozilla/5.0"
        },
        body: JSON.stringify({
          source: "kg",
          id: _0x441311,
          level: _0x2a9c2d
        })
      });
      const _0x406246 = _0x47e3f4.body;
      if (typeof _0x406246 === "string" && (_0x406246.startsWith("http://") || _0x406246.startsWith("https://"))) {
        return _0x406246;
      }
      if (_0x406246 && _0x406246.url) {
        return _0x406246.url;
      }
      if (_0x406246 && _0x406246.code === 200 && _0x406246.data && _0x406246.data.url) {
        return _0x406246.data.url;
      }
      throw new Error("长青POST: 无数据");
    }
  }, {
    name: "星海主后端",
    fetch: async (_0x230402, _0x53cef2, _0x2afa3c) => {
      const _0x11f988 = _0x2afa3c?.hash || _0x2afa3c?._types?.[_0x53cef2]?.hash || _0x230402;
      const _0x2f6c60 = _0x2afa3c?.albumId || "";
      const _0x5ded35 = _0x11f988;
      const _0x58ef3b = await _0x478fa5("https://yy.zddyr.top/lx/api/?source=kg&quality=" + _0x53cef2 + "&songmid=" + (_0x2afa3c?.songmid || _0x230402) + "&albumId=" + _0x2f6c60 + "&mainHash=" + _0x5ded35 + "&hash=" + _0x11f988, {
        method: "GET",
        timeout: 8000,
        headers: {
          "User-Agent": "Mozilla/5.0"
        }
      });
      const _0x1e4f5d = _0x58ef3b.body;
      if (_0x1e4f5d && _0x1e4f5d.code === 200 && _0x1e4f5d.url) {
        return _0x1e4f5d.url;
      }
      throw new Error("星海主后端: " + (_0x1e4f5d?.msg || "无数据"));
    }
  }, {
    name: "星海备后端",
    fetch: async (_0x3d5c3e, _0x325fef) => {
      const _0x20fe57 = await _0x478fa5("https://zrcdy.dpdns.org/lx/api/api.php?source=kg&songmid=" + _0x3d5c3e + "&quality=" + _0x325fef, {
        method: "GET",
        timeout: 8000,
        headers: {
          "User-Agent": "Mozilla/5.0"
        }
      });
      const _0x440a4f = _0x20fe57.body;
      if (_0x440a4f && _0x440a4f.code === 200 && _0x440a4f.url) {
        return _0x440a4f.url;
      }
      throw new Error("星海备后端: " + (_0x440a4f?.msg || "无数据"));
    }
  }, {
    name: "聚合API",
    fetch: async (_0x341e15, _0xfd872e) => {
      const _0x2b6740 = await _0x478fa5("https://api.music.lerd.dpdns.org/kg", {
        method: "POST",
        timeout: 10000,
        headers: {
          "Content-Type": "application/json",
          "User-Agent": "Mozilla/5.0"
        },
        body: JSON.stringify({
          musicInfo: {
            songmid: _0x341e15
          },
          type: _0xfd872e
        })
      });
      const _0x49ed3f = _0x2b6740.body;
      if (_0x49ed3f && _0x49ed3f.code === 200 && _0x49ed3f.data && _0x49ed3f.data.url) {
        return _0x49ed3f.data.url;
      }
      throw new Error("聚合API: 无数据");
    }
  }, {
    name: "HelloWorld",
    fetch: async (_0x12c807, _0x55bd85, _0x50b658) => {
      const _0x35ec00 = _0x50b658?.hash || _0x50b658?.songmid || _0x50b658?.id || _0x12c807;
      if (!_0x35ec00) {
        throw new Error("HelloWorld: 找不到歌曲ID");
      }
      const _0x5945a2 = "/lxmusicv4/url/kg/" + _0x35ec00 + "/" + _0x55bd85;
      const _0x50ec1e = _0x1c1812(_0x5945a2);
      const _0x3ec31f = _0x546c3c + _0x5945a2 + "?sign=" + _0x50ec1e;
      const _0x556548 = await _0x478fa5(_0x3ec31f, {
        method: "GET",
        timeout: 10000,
        headers: {
          accept: "application/json",
          "x-request-key": _0x2d4c3d,
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
        }
      });
      const _0x2a553f = _0x556548.body;
      if (_0x2a553f && (_0x2a553f.code === 0 || _0x2a553f.code === 200)) {
        const _0x29226a = _0x2a553f.data || _0x2a553f.url;
        if (_0x29226a) {
          return _0x29226a;
        }
      }
      throw new Error("HelloWorld: " + (_0x2a553f?.msg || "无数据"));
    }
  }, {
    name: "妖狐",
    fetch: async (_0x2710a4, _0x2fe17b) => {
      const _0x293568 = await _0x478fa5("https://api.yaohud.cn/api/music/kgvip?id=" + _0x2710a4 + "&level=" + _0x2fe17b, {
        method: "GET",
        timeout: 8000,
        headers: {
          "User-Agent": "Mozilla/5.0",
          Accept: "application/json"
        }
      });
      const _0x4ecda7 = _0x293568.body;
      const _0x3c66ef = _0x279d90(_0x4ecda7, [["url"], ["data", "url"]]);
      if (_0x3c66ef) {
        return _0x3c66ef;
      }
      throw new Error("妖狐: 无数据");
    }
  }, {
    name: "念心KG",
    fetch: async (_0x48c987, _0x264b0b) => {
      const _0x34cab1 = _0x39cea6[_0x264b0b] || "standard";
      const _0x1594c7 = await _0x478fa5("https://music.nxinxz.com/kgqq/kg.php?id=" + _0x48c987 + "&level=" + _0x34cab1 + "&type=mp3", {
        method: "GET",
        timeout: 8000,
        headers: {
          "User-Agent": "Mozilla/5.0"
        }
      });
      const _0x4630c2 = _0x1594c7.body;
      if (_0x4630c2 && _0x4630c2.code === 200 && _0x4630c2.url) {
        return _0x4630c2.url;
      }
      if (typeof _0x4630c2 === "string" && (_0x4630c2.startsWith("http://") || _0x4630c2.startsWith("https://"))) {
        return _0x4630c2;
      }
      throw new Error("念心KG: 无数据");
    }
  }, {
    name: "ChKsZ",
    fetch: async (_0x88740a, _0x36c1c0) => {
      const _0x42e9b9 = await _0x478fa5("https://api.chksz.top/api", {
        method: "POST",
        timeout: 8000,
        headers: {
          "Content-Type": "application/json",
          "User-Agent": "Mozilla/5.0"
        },
        body: JSON.stringify({
          source: "kg",
          songmid: _0x88740a,
          quality: _0x36c1c0
        })
      });
      const _0x5dd85b = _0x42e9b9.body;
      if (_0x5dd85b && _0x5dd85b.code === 200 && _0x5dd85b.data && _0x5dd85b.data.url) {
        return _0x5dd85b.data.url;
      }
      throw new Error("ChKsZ: " + (_0x5dd85b?.msg || "无数据"));
    }
  }, {
    name: "海棠API",
    fetch: async (_0x3a02e5, _0x3f3027, _0x5e8d5b) => {
      const _0xc73d2 = _0x39cea6[_0x3f3027] || "standard";
      const _0x4feefa = _0x5e8d5b?.hash || _0x5e8d5b?._types?.[_0x3f3027]?.hash || _0x3a02e5;
      const _0x208935 = await _0x478fa5("https://musicapi.haitangw.net/kgqq/kg.php?type=json&id=" + _0x4feefa + "&level=" + _0xc73d2, {
        method: "GET",
        timeout: 8000,
        headers: {
          "User-Agent": "Mozilla/5.0",
          Accept: "application/json"
        }
      });
      const _0x185116 = _0x208935.body;
      const _0x17c369 = _0x279d90(_0x185116, [["url"], ["data", "url"]]);
      if (_0x17c369) {
        return _0x17c369;
      }
      throw new Error("海棠API: 无数据");
    }
  }, {
    name: "酷狗官方",
    fetch: async (_0x251366, _0x2d3d51, _0x2954f2) => {
      const _0x496a83 = _0x2954f2?.hash || _0x251366;
      const _0x45303a = _0x2954f2?.albumId || "";
      const _0x208182 = await _0x478fa5("https://wwwapi.kugou.com/yy/index.php?r=play/getdata&hash=" + _0x496a83 + "&platid=4&album_id=" + _0x45303a + "&mid=00000000000000000000000000000000", {
        method: "GET",
        timeout: 10000,
        headers: {
          "User-Agent": "Mozilla/5.0",
          Referer: "https://www.kugou.com/"
        }
      });
      const _0x38f260 = _0x208182.body;
      if (_0x38f260 && _0x38f260.status === 1 && _0x38f260.data && _0x38f260.data.play_backup_url) {
        return _0x38f260.data.play_backup_url;
      }
      if (_0x38f260 && _0x38f260.status === 1 && _0x38f260.data && _0x38f260.data.play_url) {
        return _0x38f260.data.play_url;
      }
      throw new Error("酷狗官方: 无数据");
    }
  }, {
    name: "聆澜",
    fetch: async (_0x21cdbd, _0x3764a2) => {
      const _0x4fdd00 = await _0x478fa5("https://source.shiqianjiang.cn/api/music/url?source=kg&songId=" + _0x21cdbd + "&quality=" + _0x3764a2, {
        method: "GET",
        timeout: 10000,
        headers: {
          "User-Agent": "Mozilla/5.0",
          Accept: "application/json"
        }
      });
      const _0x15e82a = _0x4fdd00.body;
      if (_0x15e82a && _0x15e82a.code === 200 && _0x15e82a.url) {
        return _0x15e82a.url;
      }
      if (_0x15e82a && _0x15e82a.data && _0x15e82a.data.url) {
        return _0x15e82a.data.url;
      }
      throw new Error("聆澜: 无数据");
    }
  }, {
    name: "HYWmusic",
    fetch: async (_0x2cc84d, _0x5dd2e2) => {
      const _0x4f4e15 = await _0x478fa5(_0x28463f + "/api/music/url?source=kg&songId=" + _0x2cc84d + "&quality=" + _0x5dd2e2 + "&key=" + _0x24cf8d, {
        method: "GET",
        timeout: 10000,
        headers: {
          "User-Agent": "Mozilla/5.0",
          Accept: "application/json",
          "X-Card-Key": _0x24cf8d
        }
      });
      const _0x3c436a = _0x4f4e15.body;
      if (_0x3c436a && _0x3c436a.code === 200) {
        if (_0x3c436a.url) {
          return _0x3c436a.url;
        }
        if (_0x3c436a.data && _0x3c436a.data.url) {
          return _0x3c436a.data.url;
        }
      }
      throw new Error("HYWmusic: 无数据");
    }
  }, {
    name: "GDStudio",
    fetch: async (_0x15b0ca, _0x1b5ea6) => {
      const _0x5871d9 = {
        "128k": "128",
        "320k": "320",
        flac: "740",
        flac24bit: "999",
        hires: "999"
      };
      const _0x3e5587 = _0x5871d9[_0x1b5ea6] || "128";
      const _0x28941a = await _0x478fa5("https://music-api.gdstudio.xyz/api.php?types=url&source=kg&id=" + _0x15b0ca + "&br=" + _0x3e5587, {
        method: "GET",
        timeout: 8000,
        headers: {
          "User-Agent": "Mozilla/5.0",
          Accept: "application/json"
        }
      });
      const _0x1eb49c = _0x28941a.body;
      if (_0x1eb49c && _0x1eb49c.url) {
        return _0x1eb49c.url;
      }
      throw new Error("GDStudio: 无数据");
    }
  }, {
    name: "星海酷狗",
    fetch: _0x2e47e5
  }, {
    name: "念心酷狗",
    fetch: _0x3c068a
  }];
  const _0x8145de = [{
    name: "星海主后端",
    fetch: async (_0x33a898, _0x3f5e35) => {
      const _0x1e7acd = await _0x478fa5("https://yy.zddyr.top/lx/api/?source=migu&songmid=" + _0x33a898 + "&quality=" + _0x3f5e35, {
        method: "GET",
        timeout: 8000,
        headers: {
          "User-Agent": "Mozilla/5.0"
        }
      });
      const _0x318271 = _0x1e7acd.body;
      if (_0x318271 && _0x318271.code === 200 && _0x318271.url) {
        return _0x318271.url;
      }
      throw new Error("星海主后端: " + (_0x318271?.msg || "无数据"));
    }
  }, {
    name: "星海备后端",
    fetch: async (_0x118a2d, _0x58fb3b) => {
      const _0x348b97 = await _0x478fa5("https://zrcdy.dpdns.org/lx/api/api.php?source=migu&songmid=" + _0x118a2d + "&quality=" + _0x58fb3b, {
        method: "GET",
        timeout: 8000,
        headers: {
          "User-Agent": "Mozilla/5.0"
        }
      });
      const _0x2b2ae2 = _0x348b97.body;
      if (_0x2b2ae2 && _0x2b2ae2.code === 200 && _0x2b2ae2.url) {
        return _0x2b2ae2.url;
      }
      throw new Error("星海备后端: " + (_0x2b2ae2?.msg || "无数据"));
    }
  }, {
    name: "聚合API",
    fetch: async (_0x443fd7, _0x46a8f1) => {
      const _0x42859b = await _0x478fa5("https://api.music.lerd.dpdns.org/mg", {
        method: "POST",
        timeout: 10000,
        headers: {
          "Content-Type": "application/json",
          "User-Agent": "Mozilla/5.0"
        },
        body: JSON.stringify({
          musicInfo: {
            songmid: _0x443fd7
          },
          type: _0x46a8f1
        })
      });
      const _0x35f989 = _0x42859b.body;
      if (_0x35f989 && _0x35f989.code === 200 && _0x35f989.data && _0x35f989.data.url) {
        return _0x35f989.data.url;
      }
      throw new Error("聚合API: 无数据");
    }
  }, {
    name: "GDStudio",
    fetch: async (_0x193cb3, _0x108b11) => {
      const _0x48edae = {
        "128k": "128",
        "320k": "320",
        flac: "1000"
      };
      const _0x1257fe = _0x48edae[_0x108b11] || "128";
      const _0x2b20a6 = await _0x478fa5("https://music-api.gdstudio.xyz/api.php?types=url&source=migu&id=" + _0x193cb3 + "&br=" + _0x1257fe, {
        method: "GET",
        timeout: 8000,
        headers: {
          "User-Agent": "Mozilla/5.0",
          Accept: "application/json"
        }
      });
      const _0x7ab59f = _0x2b20a6.body;
      if (_0x7ab59f && _0x7ab59f.url) {
        return _0x7ab59f.url;
      }
      throw new Error("GDStudio: 无数据");
    }
  }, {
    name: "Migu直接源",
    fetch: async (_0x1605fd, _0x316981) => {
      const _0x3058e2 = _0x1accae(_0x316981);
      const _0x1b8af8 = await _0x478fa5("https://music.migu.cn/v3/api/music/audioPlayer/getPlayInfo?copyrightId=" + encodeURIComponent(String(_0x1605fd)) + "&level=" + _0x3058e2, {
        method: "GET",
        timeout: 8000,
        headers: {
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
          Referer: "https://music.migu.cn/"
        }
      });
      const _0x1a7b6c = _0x1b8af8.body;
      if (_0x1a7b6c && _0x1a7b6c.data && _0x1a7b6c.data.playUrl) {
        return _0x1a7b6c.data.playUrl;
      }
      if (_0x1a7b6c && _0x1a7b6c.url) {
        return _0x1a7b6c.url;
      }
      if (_0x1a7b6c && _0x1a7b6c.playUrl) {
        return _0x1a7b6c.playUrl;
      }
      throw new Error("Migu直接源: 无数据");
    }
  }, {
    name: "Migu API",
    fetch: async (_0x2a71f0, _0x1bd788) => {
      const _0x547844 = {
        "128k": "PQ",
        "320k": "HQ",
        flac: "SQ",
        flac24bit: "ZQ"
      };
      const _0x116a87 = _0x547844[_0x1bd788] || "HQ";
      const _0x129435 = await _0x478fa5("https://app.c.nf.migu.cn/MIGUM2.0/strategy/listen-url/v2.2?copyrightId=" + encodeURIComponent(String(_0x2a71f0)) + "&quality=" + _0x116a87, {
        method: "GET",
        timeout: 8000,
        headers: {
          "User-Agent": "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36",
          Referer: "https://app.c.nf.migu.cn/"
        }
      });
      const _0x525f5c = _0x129435.body;
      if (_0x525f5c && _0x525f5c.data && _0x525f5c.data.url) {
        return _0x525f5c.data.url;
      }
      if (_0x525f5c && _0x525f5c.url) {
        return _0x525f5c.url;
      }
      if (_0x525f5c && _0x525f5c.data && _0x525f5c.data.playUrl) {
        return _0x525f5c.data.playUrl;
      }
      throw new Error("Migu API: 无数据");
    }
  }, {
    name: "星海后端",
    fetch: async (_0x27d05d, _0x2e6582) => {
      const _0x579533 = _0x1accae(_0x2e6582);
      const _0x105edb = await _0x478fa5("https://api.xinghai-backend.cn/migu?id=" + encodeURIComponent(String(_0x27d05d)) + "&quality=" + _0x579533, {
        method: "GET",
        timeout: 8000,
        headers: {
          "User-Agent": "Mozilla/5.0",
          Accept: "application/json"
        }
      });
      const _0xf8da2a = _0x105edb.body;
      if (_0xf8da2a && _0xf8da2a.code === 200 && _0xf8da2a.url) {
        return _0xf8da2a.url;
      }
      if (_0xf8da2a && _0xf8da2a.data && _0xf8da2a.data.url) {
        return _0xf8da2a.data.url;
      }
      throw new Error("星海后端: 无数据");
    }
  }, {
    name: "长青直链",
    fetch: async (_0x281d45, _0x7ae31b) => {
      const _0x1efedb = _0x1accae(_0x7ae31b);
      const _0x15d907 = await _0x478fa5("https://music.haitangw.cc/musicapi/mg.php?type=mp3&id=" + encodeURIComponent(String(_0x281d45)) + "&level=" + _0x1efedb, {
        method: "GET",
        timeout: 8000,
        headers: {
          "User-Agent": "Mozilla/5.0"
        }
      });
      const _0x59e445 = _0x15d907.body;
      if (typeof _0x59e445 === "string" && (_0x59e445.startsWith("http://") || _0x59e445.startsWith("https://"))) {
        return _0x59e445;
      }
      if (_0x59e445 && _0x59e445.url) {
        return _0x59e445.url;
      }
      throw new Error("长青直链: 无数据");
    }
  }, {
    name: "念心直链",
    fetch: async (_0x25db81, _0x33e5cb) => {
      const _0x54853d = _0x1accae(_0x33e5cb);
      const _0x2d28fb = await _0x478fa5("http://music.nxinxz.com/mg.php?id=" + encodeURIComponent(String(_0x25db81)) + "&level=" + _0x54853d + "&type=mp3", {
        method: "GET",
        timeout: 8000,
        headers: {
          "User-Agent": "Mozilla/5.0"
        }
      });
      const _0x1935e2 = _0x2d28fb.body;
      if (typeof _0x1935e2 === "string" && (_0x1935e2.startsWith("http://") || _0x1935e2.startsWith("https://"))) {
        return _0x1935e2;
      }
      if (_0x1935e2 && _0x1935e2.url) {
        return _0x1935e2.url;
      }
      throw new Error("念心直链: 无数据");
    }
  }, {
    name: "聆澜",
    fetch: async (_0x300a06, _0x3f3e7d) => {
      const _0x26ffdd = await _0x478fa5("https://source.shiqianjiang.cn/api/music/url?source=mg&songId=" + _0x300a06 + "&quality=" + _0x3f3e7d, {
        method: "GET",
        timeout: 10000,
        headers: {
          "User-Agent": "Mozilla/5.0",
          Accept: "application/json"
        }
      });
      const _0x105e10 = _0x26ffdd.body;
      if (_0x105e10 && _0x105e10.code === 200 && _0x105e10.url) {
        return _0x105e10.url;
      }
      if (_0x105e10 && _0x105e10.data && _0x105e10.data.url) {
        return _0x105e10.data.url;
      }
      throw new Error("聆澜: 无数据");
    }
  }, {
    name: "HYWmusic",
    fetch: async (_0x54e82e, _0xad3ff1) => {
      const _0x4ea10f = await _0x478fa5(_0x28463f + "/api/music/url?source=mg&songId=" + _0x54e82e + "&quality=" + _0xad3ff1 + "&key=" + _0x24cf8d, {
        method: "GET",
        timeout: 10000,
        headers: {
          "User-Agent": "Mozilla/5.0",
          Accept: "application/json",
          "X-Card-Key": _0x24cf8d
        }
      });
      const _0x1960e2 = _0x4ea10f.body;
      if (_0x1960e2 && _0x1960e2.code === 200) {
        if (_0x1960e2.url) {
          return _0x1960e2.url;
        }
        if (_0x1960e2.data && _0x1960e2.data.url) {
          return _0x1960e2.data.url;
        }
      }
      throw new Error("HYWmusic: 无数据");
    }
  }, {
    name: "星海咪咕",
    fetch: _0x32af73
  }];
  const _0x29b8c7 = 4;
  const _0x209258 = _0x3155de => typeof _0x3155de === "string" && /^https?:\/\//i.test(_0x3155de.trim());
  const _0x287c9f = async (_0x39de2f, _0x94f0de, _0x4f534c) => {
    const _0x3a8811 = _0x94f0de.hash ?? _0x94f0de.songmid ?? _0x94f0de.id;
    if (!_0x3a8811) {
      throw new Error("无法获取歌曲ID");
    }
    let _0x33862f = {
      tx: _0x185644,
      wy: _0x4d5718,
      kw: _0x5124f5,
      kg: _0x14b080,
      mg: _0x8145de
    }[_0x39de2f];
    if (!_0x33862f) {
      throw new Error("未知音源: " + _0x39de2f);
    }
    if (_0x39de2f === "kw") {
      const _0x220514 = ["atmos", "atmos_plus", "master"];
      if (_0x220514.includes(_0x4f534c)) {
        _0x33862f = [_0x33862f[0]];
      } else {
        _0x33862f = _0x33862f.filter((_0x12b6f1, _0x502c8d) => _0x502c8d !== 0);
      }
    }
    const _0x1d2f20 = [];
    const _0x2f29e3 = _0x33862f.length;
    const _0x485823 = _0x5502a6 => new Promise(_0x2a332f => {
      const _0x2040ff = {};
      const _0x2eca69 = () => {
        for (const _0x3a232d of _0x5502a6) {
          if (!(_0x3a232d in _0x2040ff)) {
            return;
          }
          if (_0x2040ff[_0x3a232d]) {
            console.log("[" + _0x39de2f + "] " + _0x33862f[_0x3a232d].name + " 成功");
            _0x2a332f(_0x2040ff[_0x3a232d]);
            return;
          }
        }
        _0x2a332f(null);
      };
      _0x5502a6.forEach(_0x568a62 => {
        _0x33862f[_0x568a62].fetch(_0x3a8811, _0x4f534c, _0x94f0de).then(_0x46682b => {
          const _0x5e424c = _0x209258(_0x46682b) ? _0x46682b : null;
          if (!_0x5e424c) {
            _0x1d2f20.push(_0x33862f[_0x568a62].name + ": 返回非直链");
            console.log("[" + _0x39de2f + "] " + _0x33862f[_0x568a62].name + " 返回非直链");
          }
          _0x2040ff[_0x568a62] = _0x5e424c;
          _0x2eca69();
        }, _0x31efa6 => {
          const _0x406d0b = _0x31efa6 && _0x31efa6.message ? _0x31efa6.message : String(_0x31efa6);
          _0x1d2f20.push(_0x33862f[_0x568a62].name + ": " + _0x406d0b);
          console.log("[" + _0x39de2f + "] " + _0x33862f[_0x568a62].name + " 失败: " + _0x406d0b);
          _0x2040ff[_0x568a62] = null;
          _0x2eca69();
        });
      });
    });
    for (let _0x3c4d2a = 0; _0x3c4d2a < _0x2f29e3; _0x3c4d2a += _0x29b8c7) {
      const _0x9d828a = Math.min(_0x3c4d2a + _0x29b8c7, _0x2f29e3);
      const _0x1147ad = [];
      for (let _0x2b578e = _0x3c4d2a; _0x2b578e < _0x9d828a; _0x2b578e++) {
        _0x1147ad.push(_0x2b578e);
      }
      const _0x3b5ba6 = await _0x485823(_0x1147ad);
      if (_0x3b5ba6) {
        return _0x3b5ba6;
      }
    }
    throw new Error("所有后端均失败（共" + _0x2f29e3 + "个）\n" + _0x1d2f20.join("\n"));
  };
  const _0x53b2c6 = ({
    action: _0xf39a3c,
    source: _0x22a2f0,
    info: _0xc81735
  }) => {
    switch (_0xf39a3c) {
      case "musicUrl":
        return _0x287c9f(_0x22a2f0, _0xc81735.musicInfo, _0xc81735.type).then(_0x33cdd8 => Promise.resolve(_0x33cdd8)).catch(_0x17c99f => Promise.reject(_0x17c99f));
      default:
        return Promise.reject("action not support: " + _0xf39a3c);
    }
  };
  const _0x39d725 = {};
  _0x3103b3.forEach(_0x55e89c => {
    const _0x14b90c = {
      tx: "QQ音乐",
      wy: "网易云音乐",
      kw: "酷我音乐",
      kg: "酷狗音乐",
      mg: "咪咕音乐"
    };
    _0x39d725[_0x55e89c] = {
      name: _0x14b90c[_0x55e89c] || _0x55e89c,
      type: "music",
      actions: ["musicUrl"],
      qualitys: _0x22894e[_0x55e89c]
    };
  });
  const _0x2e6ae1 = _0x39d725;
  console.log("[QQ音乐+网易云音乐+酷我+酷狗+咪咕聚合音源 v4.4.1] 已加载完成");
  console.log("[QQ音乐] 后端数: " + _0x185644.length + " Cookie: " + (_0xe14af0 ? "已配置" : "未配置"));
  console.log("[网易云音乐] 后端数: " + _0x4d5718.length + " Cookie: " + (_0x5012ab ? "已配置" : "未配置"));
  console.log("[酷我音乐] 后端数: " + _0x5124f5.length);
  console.log("[酷狗音乐] 后端数: " + _0x14b080.length + " 主API: 长青海棠");
  console.log("[咪咕音乐] 后端数: " + _0x8145de.length);
  return {
    config: _0x2e6ae1,
    handler: _0x53b2c6
  };
});
const __S4 = __loadSource("maflya", () => {
  const {
    EVENT_NAMES: _0x5dbca7,
    request: _0x496887,
    on: _0x388a29,
    send: _0x59f422,
    env: _0x308f35
  } = globalThis.lx;
  const _0x3ec2db = 1200000;
  const _0x1cd25d = 5000;
  const _0x3a963c = "http://ynx.de5.net/API/music.php";
  const _0x514a4a = {
    tx: ["128k", "192k", "320k", "flac", "flac24bit", "hires", "atmos", "atmos_plus", "master"],
    wy: ["128k", "320k", "flac", "flac24bit", "hires", "atmos", "master"],
    kw: ["128k", "320k", "flac", "flac24bit", "hires", "atmos", "atmos_plus", "master"],
    kg: ["128k", "320k", "flac", "flac24bit", "hires", "atmos", "master"],
    mg: ["128k", "320k", "flac", "flac24bit", "hires", "atmos", "master"],
    qs: ["128k", "320k", "flac", "flac24bit"],
    sd: ["128k", "320k", "flac", "flac24bit"]
  };
  const _0x176743 = ["jymaster", "master", "atmos_plus", "atmos", "sky", "jyeffect", "hires", "flac24bit", "flac", "320k", "192k", "128k"];
  const _0x36d522 = new Map();
  const _0x2b142b = _0xba7170 => {
    const _0xbde5be = _0x36d522.get(_0xba7170);
    if (!_0xbde5be) {
      return null;
    }
    if (Date.now() > _0xbde5be.expire) {
      _0x36d522.delete(_0xba7170);
      return null;
    }
    return _0xbde5be.data;
  };
  const _0xca513c = (_0x3c44d7, _0x2cd8d7) => _0x36d522.set(_0x3c44d7, {
    data: _0x2cd8d7,
    expire: Date.now() + _0x3ec2db
  });
  const _0x49774e = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
  function _0x2f3c0b(_0x102ffc = 6) {
    let _0x86fe6c = "";
    for (let _0x1238a0 = 0; _0x1238a0 < _0x102ffc; _0x1238a0++) {
      _0x86fe6c += _0x49774e[Math.floor(Math.random() * _0x49774e.length)];
    }
    return _0x86fe6c;
  }
  function _0x35c9dd(_0x46ff38 = 4) {
    if (_0x46ff38 <= 0) {
      return 0;
    }
    const _0x322256 = Math.min(Math.pow(256, _0x46ff38) - 1, Number.MAX_SAFE_INTEGER);
    return Math.floor(Math.random() * _0x322256);
  }
  const _0x4f6b9e = (_0x54c3fd, _0x31d8a8 = {}) => new Promise((_0x2df507, _0x35d2da) => {
    const _0x6a7ef0 = setTimeout(() => _0x35d2da(new Error("超时")), _0x31d8a8.timeout || _0x1cd25d);
    _0x496887(_0x54c3fd, {
      method: _0x31d8a8.method || "GET",
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
        ..._0x31d8a8.headers
      },
      ...(_0x31d8a8.body !== undefined ? {
        body: _0x31d8a8.body
      } : {})
    }, (_0x372527, _0x31aebe) => {
      clearTimeout(_0x6a7ef0);
      if (_0x372527) {
        return _0x35d2da(_0x372527 instanceof Error ? _0x372527 : new Error(String(_0x372527)));
      }
      if (!_0x31aebe) {
        return _0x35d2da(new Error("空响应"));
      }
      let _0x1eb990 = _0x31aebe.body;
      if (typeof _0x1eb990 === "string" && (_0x1eb990.trim().startsWith("{") || _0x1eb990.trim().startsWith("["))) {
        try {
          _0x1eb990 = JSON.parse(_0x1eb990);
        } catch (_0x5ad6e9) {}
      }
      const _0x4585c1 = _0x31aebe.headers || {};
      const _0x47c5ef = _0x4585c1.location || _0x4585c1.Location;
      if (_0x47c5ef && _0x47c5ef.startsWith("http")) {
        return _0x2df507({
          body: "",
          statusCode: 302,
          headers: _0x4585c1,
          url: _0x47c5ef
        });
      }
      _0x2df507({
        body: _0x1eb990,
        statusCode: _0x31aebe.statusCode || 200,
        headers: _0x4585c1,
        url: _0x31aebe.url
      });
    });
  });
  const _0x1f369c = async _0x482e08 => {
    if (!_0x482e08 || _0x482e08.length === 0) {
      throw new Error("无可用接口");
    }
    return await Promise.any(_0x482e08.map(_0x44c1a0 => _0x44c1a0()));
  };
  const _0x366627 = () => {
    const _0x588a6d = {
      device_id: "lx-online",
      ip: "0.0.0.0",
      timestamp: Math.floor(Date.now() / 1000),
      random: Math.random().toString(36).substring(2)
    };
    return btoa(unescape(encodeURIComponent(JSON.stringify(_0x588a6d))));
  };
  const _0x55c126 = _0x118602 => {
    if (_0x118602._types) {
      if (_0x118602._types.flac?.hash) {
        return _0x118602._types.flac.hash;
      }
      if (_0x118602._types["320k"]?.hash) {
        return _0x118602._types["320k"].hash;
      }
      if (_0x118602._types["128k"]?.hash) {
        return _0x118602._types["128k"].hash;
      }
    }
    return _0x118602.SQFileHash || _0x118602.HQFileHash || _0x118602.FileHash || _0x118602.hash || _0x118602.songmid || _0x118602.id || "";
  };
  const _0x361467 = async (_0x47b099, _0x115667) => {
    if (!_0x47b099) {
      return null;
    }
    const _0x5a8dea = encodeURIComponent(`${_0x47b099} ${_0x115667 || ""}`.trim());
    try {
      const _0x228e58 = await _0x4f6b9e(`https://api.injahow.cn/meting/?type=search&id=${_0x5a8dea}&server=netease`, {
        timeout: 4000
      });
      if (Array.isArray(_0x228e58.body) && _0x228e58.body.length > 0) {
        const _0x2dd6ad = await _0x4f6b9e(`https://mcp.nianxinxz.com/share/ceshi/wy.php?id=${_0x228e58.body[0].id}&level=exhigh`);
        if (_0x2dd6ad.body?.url) {
          return _0x2dd6ad.body.url;
        }
      }
      const _0x29d9c8 = await _0x4f6b9e(`https://api.injahow.cn/meting/?type=search&id=${_0x5a8dea}&server=tencent`, {
        timeout: 4000
      });
      if (Array.isArray(_0x29d9c8.body) && _0x29d9c8.body.length > 0) {
        const _0x1ff1a3 = await _0x58fc2e("kg", _0x29d9c8.body[0].hash || _0x29d9c8.body[0].id, "exhigh");
        if (_0x1ff1a3) {
          return _0x1ff1a3;
        }
      }
    } catch (_0x394e71) {}
    return null;
  };
  const _0x41b04e = globalThis.lx && globalThis.lx.utils && globalThis.lx.utils.crypto || null;
  const _0x2e738c = (_0x5a2117, _0x583460) => {
    if (_0x5a2117 && typeof _0x5a2117 === "object") {
      return _0x5a2117;
    }
    const _0x5bd899 = _0x5a2117 == null ? "" : String(_0x5a2117);
    try {
      return JSON.parse(_0x5bd899);
    } catch (_0x146719) {
      throw new Error(_0x583460 + "响应不是合法 JSON: " + _0x5bd899.slice(0, 120));
    }
  };
  const _0x1285a9 = (_0x53c842, _0x53ba1d) => {
    const _0x14baeb = _0x2eb58c[_0x53c842] || {};
    if (_0x14baeb[_0x53ba1d]) {
      return _0x14baeb[_0x53ba1d];
    }
    if (_0x53ba1d === "192k" || _0x53ba1d === "hires") {
      return "hires";
    }
    if (_0x53ba1d === "atmos" || _0x53ba1d === "atmos_plus" || _0x53ba1d === "master") {
      return "lossless";
    }
    return "exhigh";
  };
  const _0x13a605 = {
    appId: "qingmusic-android",
    appVersion: "1.4.0",
    key: "qm-gw-7c1f4e9a2b8d5360e1a7c4f9b2d8036c",
    base: "https://musicserver.haitangw.cc/v1",
    ticketPath: "/gateway/ticket",
    resolvePath: "/music/resolve-url"
  };
  const _0x2eb58c = {
    kg: {
      "128k": "standard",
      "320k": "exhigh",
      flac: "lossless",
      flac24bit: "hires"
    },
    tx: {
      "128k": "standard",
      "320k": "exhigh",
      flac: "lossless",
      flac24bit: "lossless"
    },
    wy: {
      "128k": "standard",
      "320k": "exhigh",
      flac: "lossless",
      flac24bit: "lossless"
    }
  };
  const _0x5bc69f = _0x2152d3 => {
    if (_0x41b04e && typeof _0x41b04e.randomBytes === "function") {
      try {
        const _0x556b4e = _0x41b04e.randomBytes(Math.ceil(_0x2152d3 / 2));
        if (typeof _0x556b4e === "string") {
          const _0x28c58e = _0x556b4e.replace(/[^0-9a-f]/gi, "").toLowerCase();
          if (_0x28c58e.length >= _0x2152d3) {
            return _0x28c58e.slice(0, _0x2152d3);
          }
        } else if (_0x556b4e && typeof _0x556b4e.length === "number") {
          let _0x5ffa7 = "";
          for (let _0xc02065 = 0; _0xc02065 < _0x556b4e.length && _0x5ffa7.length < _0x2152d3; _0xc02065++) {
            _0x5ffa7 += (_0x556b4e[_0xc02065] & 255).toString(16).padStart(2, "0");
          }
          if (_0x5ffa7.length >= _0x2152d3) {
            return _0x5ffa7.slice(0, _0x2152d3);
          }
        }
      } catch (_0x40e50d) {}
    }
    let _0x3485bb = "";
    const _0x47ca01 = "0123456789abcdef";
    for (let _0x142689 = 0; _0x142689 < _0x2152d3; _0x142689++) {
      _0x3485bb += _0x47ca01.charAt(Math.floor(Math.random() * 16));
    }
    return _0x3485bb;
  };
  const _0xc741c2 = (_0x26cbcf, _0x3ef058) => (_0x26cbcf >>> _0x3ef058 | _0x26cbcf << 32 - _0x3ef058) >>> 0;
  const _0x148584 = _0x4e8aec => {
    const _0xaa7637 = [];
    for (let _0x129589 = 0; _0x129589 < _0x4e8aec.length; _0x129589++) {
      const _0xe99ecc = _0x4e8aec.charCodeAt(_0x129589);
      if (_0xe99ecc < 128) {
        _0xaa7637.push(_0xe99ecc);
      } else if (_0xe99ecc < 2048) {
        _0xaa7637.push(_0xe99ecc >> 6 | 192, _0xe99ecc & 63 | 128);
      } else if (_0xe99ecc >= 55296 && _0xe99ecc <= 56319 && _0x129589 + 1 < _0x4e8aec.length) {
        const _0x1146f2 = _0x4e8aec.charCodeAt(++_0x129589);
        if (_0x1146f2 >= 56320 && _0x1146f2 <= 57343) {
          const _0x47e4bd = 65536 + (_0xe99ecc - 55296 << 10) + (_0x1146f2 - 56320);
          _0xaa7637.push(_0x47e4bd >> 18 | 240, _0x47e4bd >> 12 & 63 | 128, _0x47e4bd >> 6 & 63 | 128, _0x47e4bd & 63 | 128);
        } else {
          _0xaa7637.push(_0xe99ecc >> 12 | 224, _0xe99ecc >> 6 & 63 | 128, _0xe99ecc & 63 | 128);
          _0x129589--;
        }
      } else {
        _0xaa7637.push(_0xe99ecc >> 12 | 224, _0xe99ecc >> 6 & 63 | 128, _0xe99ecc & 63 | 128);
      }
    }
    return _0xaa7637;
  };
  const _0xf3131f = _0x5bfd19 => {
    const _0x4b7645 = [1116352408, 1899447441, 3049323471, 3921009573, 961987163, 1508970993, 2453635748, 2870763221, 3624381080, 310598401, 607225278, 1426881987, 1925078388, 2162078206, 2614888103, 3248222580, 3835390401, 4022224774, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 2554220882, 2821834349, 2952996808, 3210313671, 3336571891, 3584528711, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2177026350, 2456956037, 2730485921, 2820302411, 3259730800, 3345764771, 3516065817, 3600352804, 4094571909, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2227730452, 2361852424, 2428436474, 2756734187, 3204031479, 3329325298];
    let _0x4f263d = _0x5bfd19.slice();
    const _0x14f218 = _0x4f263d.length * 8;
    _0x4f263d.push(128);
    while (_0x4f263d.length % 64 !== 56) {
      _0x4f263d.push(0);
    }
    _0x4f263d.push(0, 0, 0, 0, _0x14f218 >>> 24 & 255, _0x14f218 >>> 16 & 255, _0x14f218 >>> 8 & 255, _0x14f218 & 255);
    let _0x48cfd9 = 1779033703;
    let _0x3747ca = 3144134277;
    let _0x4d92c8 = 1013904242;
    let _0x5a0c5b = 2773480762;
    let _0x1dd0ca = 1359893119;
    let _0x16ded3 = 2600822924;
    let _0x257026 = 528734635;
    let _0x120984 = 1541459225;
    const _0x2ea90c = new Array(64);
    for (let _0x41c741 = 0; _0x41c741 < _0x4f263d.length; _0x41c741 += 64) {
      for (let _0x1bcc79 = 0; _0x1bcc79 < 16; _0x1bcc79++) {
        const _0x19531c = _0x41c741 + _0x1bcc79 * 4;
        _0x2ea90c[_0x1bcc79] = (_0x4f263d[_0x19531c] << 24 | _0x4f263d[_0x19531c + 1] << 16 | _0x4f263d[_0x19531c + 2] << 8 | _0x4f263d[_0x19531c + 3]) >>> 0;
      }
      for (let _0x1212a5 = 16; _0x1212a5 < 64; _0x1212a5++) {
        const _0x5ddfcb = _0xc741c2(_0x2ea90c[_0x1212a5 - 15], 7) ^ _0xc741c2(_0x2ea90c[_0x1212a5 - 15], 18) ^ _0x2ea90c[_0x1212a5 - 15] >>> 3;
        const _0xa960dc = _0xc741c2(_0x2ea90c[_0x1212a5 - 2], 17) ^ _0xc741c2(_0x2ea90c[_0x1212a5 - 2], 19) ^ _0x2ea90c[_0x1212a5 - 2] >>> 10;
        _0x2ea90c[_0x1212a5] = _0x2ea90c[_0x1212a5 - 16] + _0x5ddfcb + _0x2ea90c[_0x1212a5 - 7] + _0xa960dc >>> 0;
      }
      let _0x4afc03 = _0x48cfd9;
      let _0xd49482 = _0x3747ca;
      let _0x384e6e = _0x4d92c8;
      let _0x38d985 = _0x5a0c5b;
      let _0x4f2631 = _0x1dd0ca;
      let _0x2c0be1 = _0x16ded3;
      let _0x1d1c57 = _0x257026;
      let _0x236872 = _0x120984;
      for (let _0x4ee2e3 = 0; _0x4ee2e3 < 64; _0x4ee2e3++) {
        const _0x556460 = _0xc741c2(_0x4f2631, 6) ^ _0xc741c2(_0x4f2631, 11) ^ _0xc741c2(_0x4f2631, 25);
        const _0x2f326d = _0x4f2631 & _0x2c0be1 ^ ~_0x4f2631 & _0x1d1c57;
        const _0x289302 = _0x236872 + _0x556460 + _0x2f326d + _0x4b7645[_0x4ee2e3] + _0x2ea90c[_0x4ee2e3] >>> 0;
        const _0x3e2af3 = _0xc741c2(_0x4afc03, 2) ^ _0xc741c2(_0x4afc03, 13) ^ _0xc741c2(_0x4afc03, 22);
        const _0x73f0bc = _0x4afc03 & _0xd49482 ^ _0x4afc03 & _0x384e6e ^ _0xd49482 & _0x384e6e;
        const _0x3e8d13 = _0x3e2af3 + _0x73f0bc >>> 0;
        _0x236872 = _0x1d1c57;
        _0x1d1c57 = _0x2c0be1;
        _0x2c0be1 = _0x4f2631;
        _0x4f2631 = _0x38d985 + _0x289302 >>> 0;
        _0x38d985 = _0x384e6e;
        _0x384e6e = _0xd49482;
        _0xd49482 = _0x4afc03;
        _0x4afc03 = _0x289302 + _0x3e8d13 >>> 0;
      }
      _0x48cfd9 = _0x48cfd9 + _0x4afc03 >>> 0;
      _0x3747ca = _0x3747ca + _0xd49482 >>> 0;
      _0x4d92c8 = _0x4d92c8 + _0x384e6e >>> 0;
      _0x5a0c5b = _0x5a0c5b + _0x38d985 >>> 0;
      _0x1dd0ca = _0x1dd0ca + _0x4f2631 >>> 0;
      _0x16ded3 = _0x16ded3 + _0x2c0be1 >>> 0;
      _0x257026 = _0x257026 + _0x1d1c57 >>> 0;
      _0x120984 = _0x120984 + _0x236872 >>> 0;
    }
    return [_0x48cfd9, _0x3747ca, _0x4d92c8, _0x5a0c5b, _0x1dd0ca, _0x16ded3, _0x257026, _0x120984].map(_0x2d6b65 => _0x2d6b65.toString(16).padStart(8, "0")).join("");
  };
  const _0x5a7590 = _0x31074f => _0xf3131f(_0x148584(_0x31074f));
  const _0x49279e = (_0x4307d4, _0x151a8e) => {
    let _0x1fb84f = _0x148584(_0x4307d4);
    if (_0x1fb84f.length > 64) {
      const _0x18bd76 = _0xf3131f(_0x1fb84f);
      _0x1fb84f = [];
      for (let _0x12a180 = 0; _0x12a180 < _0x18bd76.length; _0x12a180 += 2) {
        _0x1fb84f.push(parseInt(_0x18bd76.substr(_0x12a180, 2), 16));
      }
    }
    const _0x33a957 = new Array(64).fill(0);
    for (let _0x3c26ba = 0; _0x3c26ba < _0x1fb84f.length; _0x3c26ba++) {
      _0x33a957[_0x3c26ba] = _0x1fb84f[_0x3c26ba];
    }
    const _0x32a8cd = [];
    const _0x2e92b8 = [];
    for (let _0x113ecf = 0; _0x113ecf < 64; _0x113ecf++) {
      _0x32a8cd.push(_0x33a957[_0x113ecf] ^ 54);
      _0x2e92b8.push(_0x33a957[_0x113ecf] ^ 92);
    }
    const _0x3097a8 = _0xf3131f(_0x32a8cd.concat(_0x148584(_0x151a8e)));
    const _0x495252 = [];
    for (let _0x340c55 = 0; _0x340c55 < _0x3097a8.length; _0x340c55 += 2) {
      _0x495252.push(parseInt(_0x3097a8.substr(_0x340c55, 2), 16));
    }
    return _0xf3131f(_0x2e92b8.concat(_0x495252));
  };
  const _0x1935ad = _0x3a26ad => {
    let _0x217247 = String(_0x3a26ad);
    const _0x1632de = _0x217247.indexOf("://");
    if (_0x1632de !== -1) {
      _0x217247 = _0x217247.slice(_0x1632de + 3);
    }
    const _0x306d83 = _0x217247.indexOf("/");
    if (_0x306d83 === -1) {
      return "/";
    }
    let _0x4fea22 = _0x217247.slice(_0x306d83);
    const _0x7c018f = _0x4fea22.indexOf("#");
    if (_0x7c018f !== -1) {
      _0x4fea22 = _0x4fea22.slice(0, _0x7c018f);
    }
    const _0x52120a = _0x4fea22.indexOf("?");
    if (_0x52120a !== -1) {
      _0x4fea22 = _0x4fea22.slice(0, _0x52120a);
    }
    return _0x4fea22 || "/";
  };
  const _0x4ee05d = (() => {
    try {
      return "qingmusic-android-" + _0x5bc69f(32);
    } catch (_0x255c61) {
      return "qingmusic-android-" + Date.now().toString(16);
    }
  })();
  let _0x15c82b = {
    ticket: "",
    expiresAt: 0
  };
  const _0x396a7b = (_0x30354e, _0x2fc6cd, _0x4b85c7) => {
    const _0x47f82b = String(Date.now());
    const _0x3e9807 = _0x5bc69f(32);
    const _0x3d17cc = [_0x13a605.appId, _0x47f82b, _0x3e9807, String(_0x30354e || "GET").toUpperCase(), _0x1935ad(_0x2fc6cd), _0x5a7590(_0x4b85c7 == null ? "" : _0x4b85c7)].join("\n");
    return {
      "X-Request-Id": "qm-" + Date.now().toString(36) + "-" + _0x5bc69f(10),
      "X-Qing-App-Id": _0x13a605.appId,
      "X-Qing-App-Version": _0x13a605.appVersion,
      "X-Qing-Device-Id": _0x4ee05d,
      "X-Qing-Ts": _0x47f82b,
      "X-Qing-Nonce": _0x3e9807,
      "X-Qing-Sign": _0x49279e(_0x13a605.key, _0x3d17cc),
      "Content-Type": "application/json",
      Accept: "application/json",
      "User-Agent": "lx-music-" + (_0x308f35 || "desktop") + "/2.0.0"
    };
  };
  let _0x4784a7 = null;
  const _0x156634 = async () => {
    const _0x311286 = Date.now();
    if (_0x15c82b.ticket && _0x311286 < _0x15c82b.expiresAt) {
      return _0x15c82b.ticket;
    }
    if (_0x4784a7) {
      return _0x4784a7;
    }
    _0x4784a7 = (async () => {
      const _0x342542 = {
        deviceId: _0x4ee05d,
        appVersion: _0x13a605.appVersion,
        platform: "android"
      };
      const _0x43a2e4 = JSON.stringify(_0x342542);
      const _0x21db93 = _0x13a605.base + _0x13a605.ticketPath;
      const _0xd1cb3c = _0x396a7b("POST", _0x21db93, _0x43a2e4);
      const _0x3eb5f0 = (await _0x4f6b9e(_0x21db93, {
        method: "POST",
        headers: _0xd1cb3c,
        body: _0x43a2e4,
        timeout: 5000
      })).body;
      const _0x4ec1aa = _0x2e738c(_0x3eb5f0, "网关票据");
      if (!_0x4ec1aa || !_0x4ec1aa.ticket) {
        throw new Error("领取网关票据失败: " + (_0x4ec1aa && (_0x4ec1aa.message || _0x4ec1aa.code) || "empty"));
      }
      const _0x26ee4e = Number(_0x4ec1aa.expiresAt);
      _0x15c82b = {
        ticket: _0x4ec1aa.ticket,
        expiresAt: Number.isFinite(_0x26ee4e) && _0x26ee4e > 0 ? Math.max(_0x26ee4e - 1800000, _0x311286 + 1800000) : _0x311286 + 1800000
      };
      return _0x15c82b.ticket;
    })();
    try {
      return await _0x4784a7;
    } finally {
      _0x4784a7 = null;
    }
  };
  const _0x22466a = _0x2cb185 => new Promise(_0x35f1c1 => setTimeout(_0x35f1c1, _0x2cb185));
  const _0x58fc2e = async (_0x45872c, _0xb07c95, _0x2a97ea, _0x3d24d7) => {
    const _0x3aca39 = _0x13a605.base + _0x13a605.resolvePath;
    const _0x228742 = !!_0x3d24d7 && !!_0x3d24d7.fast;
    const _0x2ea1a5 = async (_0x159da2, _0x58d11a) => {
      const _0xf8d46b = {
        source: _0x45872c,
        rid: String(_0xb07c95),
        level: _0x159da2 || _0x2a97ea
      };
      const _0x182b9a = JSON.stringify(_0xf8d46b);
      const _0x1d1254 = _0x396a7b("POST", _0x3aca39, _0x182b9a);
      _0x1d1254.Authorization = "Bearer " + (await _0x156634());
      const _0x51dc3c = (await _0x4f6b9e(_0x3aca39, {
        method: "POST",
        headers: _0x1d1254,
        body: _0x182b9a,
        timeout: _0x58d11a
      })).body;
      return _0x2e738c(_0x51dc3c, "网关取链");
    };
    const _0x312198 = _0x1d888a => _0x1d888a && _0x1d888a.code === 0 && _0x1d888a.data && _0x1d888a.data.url && !_0x1d888a.data.need_decrypt;
    const _0x29b47d = _0x21d890 => /ticket/i.test(String(_0x21d890 && (_0x21d890.reason || _0x21d890.message) || ""));
    const _0x1b69d8 = _0x315f74 => {
      const _0x13b248 = String(_0x315f74 && (_0x315f74.message || _0x315f74.reason) || "");
      return /(timeout|timed out|busy|限流|频繁|too many|rate.?limit|系统繁忙|server error|bad gateway|unavailable|50[234])/i.test(_0x13b248);
    };
    const _0x3da82c = async (_0x2adbc2, _0x29b98c) => ({
      r: await _0x2ea1a5(_0x2adbc2, _0x29b98c).catch(_0x3ebad7 => ({
        __error: _0x3ebad7
      })),
      lv: _0x2adbc2
    });
    const _0x4e9dcd = _0x4d128b => _0x4d128b.r && _0x4d128b.r.__error ? {
      r: null,
      e: _0x4d128b.r.__error
    } : {
      r: _0x4d128b.r,
      e: null
    };
    let _0x25412b = null;
    let _0x545f61 = null;
    const _0x5cd912 = async (_0xf48ff2, _0x59a5f5) => {
      const {
        r: _0x102c28,
        e: _0x355ce0
      } = _0x4e9dcd(await _0x3da82c(_0xf48ff2, _0x59a5f5));
      if (_0x102c28) {
        _0x25412b = _0x102c28;
      } else {
        _0x545f61 = _0x355ce0;
      }
      return _0x102c28;
    };
    const _0x413082 = () => {
      const _0x469bea = _0x25412b && (_0x25412b.message || _0x25412b.reason || _0x25412b.code) || _0x545f61 && _0x545f61.message || "获取音乐链接失败";
      return new Error(String(_0x469bea));
    };
    if (_0x228742) {
      const _0x1230b9 = await _0x5cd912(_0x2a97ea, 4000);
      if (_0x312198(_0x1230b9)) {
        return _0x1230b9.data.url;
      }
      throw _0x413082();
    }
    let _0x2857d1 = await _0x5cd912(_0x2a97ea, 8000);
    if (_0x2857d1 && _0x2857d1.code !== 0 && _0x29b47d(_0x2857d1)) {
      _0x15c82b = {
        ticket: "",
        expiresAt: 0
      };
      _0x2857d1 = await _0x5cd912(_0x2a97ea, 8000);
    }
    if (_0x312198(_0x2857d1)) {
      return _0x2857d1.data.url;
    }
    if (_0x2857d1 && _0x2857d1.data && _0x2857d1.data.need_decrypt) {
      await _0x22466a(600);
      _0x2857d1 = await _0x5cd912("lossless", 4000);
      if (_0x312198(_0x2857d1)) {
        return _0x2857d1.data.url;
      }
    }
    if (!_0x2857d1 || _0x1b69d8(_0x2857d1)) {
      await _0x22466a(300);
      _0x2857d1 = await _0x5cd912(_0x2a97ea, 4000);
      if (_0x312198(_0x2857d1)) {
        return _0x2857d1.data.url;
      }
    }
    throw _0x413082();
  };
  const _0x5c007e = async (_0x1807f4, _0x67f5d1) => {
    const _0x57894e = _0x1807f4.songmid || _0x1807f4.id;
    if (!_0x57894e) {
      throw new Error("缺少QQ mid");
    }
    const _0x2a7ca6 = [async () => {
      const _0x119de7 = {
        "128k": "6",
        "192k": "7",
        "320k": "8",
        flac: "10",
        flac24bit: "11",
        hires: "11",
        atmos: "13",
        master: "14"
      };
      const _0xf8f28d = await _0x4f6b9e(`https://api.vkeys.cn/v2/music/tencent/geturl?mid=${_0x57894e}&quality=${_0x119de7[_0x67f5d1] || "8"}`, {
        timeout: 4000
      });
      if (_0xf8f28d.body?.code === 200 && _0xf8f28d.body?.data?.url) {
        return _0xf8f28d.body.data.url;
      }
      throw new Error("Vkeys失败");
    }, async () => {
      const _0x2d0669 = await _0x4f6b9e(_0x3a963c, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          source: "tx",
          musicId: _0x57894e,
          quality: _0x67f5d1
        }),
        timeout: 4000
      });
      if (_0x2d0669.body?.code === 200 && _0x2d0669.body?.url) {
        return _0x2d0669.body.url;
      }
      throw new Error("YNX失败");
    }, async () => {
      const _0x259fd7 = await _0x4f6b9e(`https://tang.api.s01s.cn/music_open_api.php?mid=${_0x57894e}`, {
        timeout: 4000
      });
      if (_0x259fd7.body) {
        const _0x316116 = ["song_play_url_pq", "song_play_url_sq", "song_play_url_hq", "song_play_url_standard", "song_play_url"];
        for (const _0x3aa36b of _0x316116) {
          if (_0x259fd7.body[_0x3aa36b]?.startsWith("http")) {
            return _0x259fd7.body[_0x3aa36b];
          }
        }
      }
      throw new Error("Tang失败");
    }, async () => {
      const _0x511fac = await _0x4f6b9e(`http://103.79.184.97/api/music/url?source=tx&songId=${_0x57894e}&quality=${_0x67f5d1}&key=6C1F-53W0-GRKI-EVFG`, {
        headers: {
          "X-Card-Key": "6C1F-53W0-GRKI-EVFG"
        },
        timeout: 4000
      });
      const _0x10573f = _0x511fac.body?.url || _0x511fac.body?.data?.url || _0x511fac.body?.data;
      if (typeof _0x10573f === "string" && _0x10573f.startsWith("http")) {
        return _0x10573f;
      }
      throw new Error("103.79失败");
    }, async () => {
      const _0x1b6211 = await _0x361467(_0x1807f4.name, _0x1807f4.singer);
      if (_0x1b6211) {
        return _0x1b6211;
      }
      throw new Error("借流失败");
    }];
    return await _0x1f369c(_0x2a7ca6);
  };
  const _0x5d6c1c = async (_0x5133d5, _0x1b724c) => {
    const _0x58e6eb = _0x5133d5.songId || _0x5133d5.id || _0x5133d5.songmid;
    if (!_0x58e6eb) {
      throw new Error("缺少网易ID");
    }
    const _0x8d579f = {
      "128k": "standard",
      "320k": "exhigh",
      flac: "lossless",
      flac24bit: "hires",
      hires: "hires"
    };
    const _0x23c9c9 = [async () => {
      const _0x23a454 = _0x1b724c === "flac" || _0x1b724c === "flac24bit" || _0x1b724c === "hires" ? "lossless" : "standard";
      const _0x2b11d5 = await _0x4f6b9e("https://musicapi.haitangw.net/music/wy_song_kw.php?id=" + _0x58e6eb + "&level=" + _0x23a454, {
        headers: {
          Referer: "https://music.163.com/"
        },
        timeout: 6000
      });
      if (_0x2b11d5.body?.code === 200 && _0x2b11d5.body?.data?.url) {
        return _0x2b11d5.body.data.url;
      }
      throw new Error("海棠wy失败");
    }, async () => {
      const _0x3e95db = await _0x58fc2e("wy", _0x58e6eb, _0x1285a9("wy", _0x1b724c));
      if (_0x3e95db) {
        return _0x3e95db;
      }
      throw new Error("海棠失败");
    }, async () => {
      const _0x330246 = await _0x4f6b9e("https://metings.qjqq.cn/Song_V1", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Referer: "https://metings.qjqq.cn/"
        },
        body: "url=" + encodeURIComponent(_0x58e6eb) + "&level=" + (_0x8d579f[_0x1b724c] || "exhigh") + "&type=json",
        timeout: 6000
      });
      const _0x11bca1 = _0x330246.body?.url || _0x330246.body?.data?.url;
      if (_0x11bca1) {
        return _0x11bca1;
      }
      throw new Error("青椒失败");
    }];
    return await _0x1f369c(_0x23c9c9);
  };
  const _0x345d99 = async (_0x529507, _0x3b2390) => {
    const _0x5e9581 = _0x529507.songmid || _0x529507.id || _0x529507.rid;
    if (!_0x5e9581) {
      throw new Error("缺少酷我ID");
    }
    if (["atmos", "atmos_plus", "master"].includes(_0x3b2390)) {
      return `http://175.27.166.236:8928/kwstream?id=${encodeURIComponent(_0x5e9581)}&level=${_0x3b2390}&stream=1`;
    }
    const _0x3602c0 = {
      "128k": "128kmp3",
      "320k": "320kmp3",
      flac: "2000kflac",
      flac24bit: "4000kflac",
      hires: "4000kflac"
    };
    const _0xa2b767 = [async () => {
      const _0x3e8634 = `https://changenotice.kuwo.cn/mobi.s?f=web&user=${Math.floor(Math.random() * 10000)}&loginUid=0&source=kwplayercar_ar_6.0.0.9_B_jiakong_vh.apk&type=convert_url_with_sign&rid=${_0x5e9581}&br=${_0x3602c0[_0x3b2390] || "320kmp3"}&format=mp3&mode=prefetch&from=PC&surl=1&apiv=1`;
      const _0x547003 = await _0x4f6b9e(_0x3e8634, {
        timeout: 4000
      });
      if (_0x547003.body?.code === 200 && _0x547003.body?.data?.url) {
        return _0x547003.body.data.url.split("?")[0];
      }
      if (_0x547003.body?.data?.surl) {
        return _0x547003.body.data.surl.split("?")[0];
      }
      throw new Error("Mobi失败");
    }, async () => {
      const _0x1c847c = await _0x58fc2e("kw", _0x5e9581, _0x1285a9("kw", _0x3b2390));
      if (_0x1c847c) {
        return _0x1c847c;
      }
      throw new Error("海棠失败");
    }];
    return await _0x1f369c(_0xa2b767);
  };
  const _0x5c4ce6 = async (_0x2fdac3, _0x4bd92b) => {
    const _0x10ddc4 = _0x55c126(_0x2fdac3);
    const _0x559465 = encodeURIComponent(`${_0x2fdac3.name} ${_0x2fdac3.singer}`.trim());
    const _0x515f91 = [async () => {
      const _0x3c8a99 = await _0x4f6b9e(`https://a.aa.cab/qq.music?msg=${_0x559465}&n=1&type=${_0x4bd92b}`, {
        timeout: 4000
      });
      if (_0x3c8a99.body?.data?.music) {
        return _0x3c8a99.body.data.music;
      }
      if (_0x3c8a99.body?.url) {
        return _0x3c8a99.body.url;
      }
      throw new Error("关键字失败");
    }, async () => {
      if (!_0x10ddc4) {
        throw new Error("无Hash");
      }
      const _0x51a31b = await _0x58fc2e("kg", _0x10ddc4, _0x1285a9("kg", _0x4bd92b));
      if (_0x51a31b) {
        return _0x51a31b;
      }
      throw new Error("安妮失败");
    }, async () => {
      if (!_0x10ddc4) {
        throw new Error("无Hash");
      }
      const _0x1b09c2 = await _0x4f6b9e(`http://103.79.184.97/api/music/url?source=kg&songId=${_0x10ddc4}&quality=${_0x4bd92b}&key=6C1F-53W0-GRKI-EVFG`, {
        headers: {
          "X-Card-Key": "6C1F-53W0-GRKI-EVFG"
        },
        timeout: 4000
      });
      const _0x26b10d = _0x1b09c2.body?.url || _0x1b09c2.body?.data?.url || _0x1b09c2.body?.data;
      if (typeof _0x26b10d === "string" && _0x26b10d.startsWith("http")) {
        return _0x26b10d;
      }
      throw new Error("103.79失败");
    }, async () => {
      if (!_0x10ddc4) {
        throw new Error("无Hash");
      }
      const _0x136161 = await _0x4f6b9e(`https://yy.zddyr.top/lx/api/?source=kg&quality=${_0x4bd92b}&mainHash=${_0x10ddc4}`, {
        headers: {
          "X-Token": _0x366627(),
          "X-Client": "YYMusicSource/v1.0.0"
        },
        timeout: 4000
      });
      if (_0x136161.body?.url) {
        return _0x136161.body.url;
      }
      throw new Error("星海失败");
    }];
    return await _0x1f369c(_0x515f91);
  };
  const _0x3c6168 = async (_0x458839, _0x5b4562) => {
    const _0x1591b8 = _0x458839.songmid || _0x458839.songId || _0x458839.id;
    if (!_0x1591b8) {
      throw new Error("缺少咪咕ID");
    }
    const _0x4f4ef9 = {
      "128k": {
        replacePath: "标清高清/MP3_128_16_Stero",
        ext: ".mp3"
      },
      "320k": {
        replacePath: "标清高清/MP3_320_16_Stero",
        ext: ".mp3"
      },
      flac: {
        replacePath: "歌曲下载/flac",
        ext: ".flac"
      },
      flac24bit: {
        replacePath: "歌曲下载/flac_24bit",
        ext: ".flac"
      },
      hires: {
        replacePath: "歌曲下载/flac_24bit",
        ext: ".flac"
      },
      atmos: {
        replacePath: "歌曲下载/wav_3d",
        ext: ".wav"
      },
      master: {
        replacePath: "歌曲下载/wav_32bit",
        ext: ".wav"
      }
    };
    const _0x3e2a43 = _0x4f4ef9[_0x5b4562] || _0x4f4ef9["128k"];
    const _0x1b84a5 = {
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; WOW64) AppleWebKit/537.36",
      Referer: "https://m.music.migu.cn/v4/",
      channel: "014000D",
      By: "3c0effb5be907dd7fc209a9001a18713",
      Cookie: `SESSION=LOVELOVEYX${_0x2f3c0b(22)}`
    };
    const _0x229798 = await _0x4f6b9e(`https://app.c.nf.migu.cn/MIGUM2.0/strategy/listen-url/v2.4?lowerQualityContentId=&netType=00&resourceType=2&songId=${_0x1591b8}&toneFlag=PQ`, {
      headers: _0x1b84a5,
      timeout: 4000
    });
    if (_0x229798.body?.code === "000000" && _0x229798.body?.data?.url) {
      const _0x5357d0 = decodeURIComponent(_0x229798.body.data.url).split("?")[0];
      const _0x3b14a0 = _0x5357d0.replace("标清高清/MP3_128_16_Stero", _0x3e2a43.replacePath).replace(/(\.mp3|\.flac)$/i, _0x3e2a43.ext);
      return encodeURI(_0x3b14a0);
    }
    throw new Error("咪咕失败");
  };
  const _0x2ff51a = {};
  const _0x15e93e = async (_0x292d8d, _0xe0f0c7) => {
    const _0x298a8b = _0x292d8d.songmid || _0x292d8d.id || _0x292d8d.track_id;
    if (!_0x298a8b) {
      throw new Error("缺少汽水ID");
    }
    try {
      if (!_0x2ff51a[_0x298a8b]) {
        _0x2ff51a[_0x298a8b] = _0x4f6b9e("https://api.qishui.com/luna/h5/seo_track?track_id=" + _0x298a8b, {
          timeout: 15000
        });
        _0x2ff51a[_0x298a8b].catch(() => {
          delete _0x2ff51a[_0x298a8b];
        });
      }
      const _0x3df56d = await _0x2ff51a[_0x298a8b];
      const _0x408354 = _0x3df56d.body || {};
      const _0x391866 = JSON.parse(_0x408354.track_player.video_model);
      const _0x54bae4 = (_0x391866.video_list || []).filter(_0x5739ee => _0x5739ee && _0x5739ee.main_url);
      if (_0x54bae4.length > 0) {
        const _0x1e1b58 = {
          "128k": 128000,
          "320k": 320000,
          flac: Infinity,
          flac24bit: Infinity
        }[_0xe0f0c7] || 320000;
        _0x54bae4.sort((_0x51c728, _0x44f4e0) => (_0x51c728.video_meta && _0x51c728.video_meta.bitrate || 0) - (_0x44f4e0.video_meta && _0x44f4e0.video_meta.bitrate || 0));
        const _0x4826f8 = _0x54bae4.find(_0x484404 => (_0x484404.video_meta && _0x484404.video_meta.bitrate || 0) >= _0x1e1b58) || _0x54bae4[_0x54bae4.length - 1];
        return _0x4826f8.main_url;
      }
      const _0x2f31c6 = _0x408354.data && _0x408354.data.play_variants || [];
      if (_0x2f31c6.length > 0 && _0x2f31c6[0].url) {
        return _0x2f31c6[0].url;
      }
      throw new Error("汽水官方解析失败");
    } catch (_0x40d070) {
      const _0x3c9fa8 = await _0x4f6b9e("https://api.qs.vip/music/?act=url&id=" + _0x298a8b + "&quality=" + _0xe0f0c7, {
        timeout: 4000
      });
      if (_0x3c9fa8.body && _0x3c9fa8.body.code === 200 && _0x3c9fa8.body.data && _0x3c9fa8.body.data.url) {
        return _0x3c9fa8.body.data.url;
      }
      throw _0x40d070;
    }
  };
  const _0x5bc103 = {
    wy: _0x5d6c1c,
    tx: _0x5c007e,
    kw: _0x345d99,
    kg: _0x5c4ce6,
    mg: _0x3c6168,
    qs: _0x15e93e,
    sd: _0x15e93e
  };
  async function _0x2da366(_0x4fb2c1, _0x5b8002, _0x33e6f1) {
    const _0x1014b8 = `${_0x4fb2c1}_${_0x5b8002.songmid || _0x5b8002.hash || _0x5b8002.id}_${_0x33e6f1}`;
    const _0x4d7df8 = _0x2b142b(_0x1014b8);
    if (_0x4d7df8) {
      return _0x4d7df8;
    }
    const _0x557f85 = _0x5bc103[_0x4fb2c1];
    if (!_0x557f85) {
      throw new Error(`不支持平台: ${_0x4fb2c1}`);
    }
    const _0x58caaf = _0x514a4a[_0x4fb2c1] || ["128k"];
    const _0x5b4e4a = _0x176743.indexOf(_0x33e6f1);
    const _0x5cc3c9 = _0x5b4e4a !== -1 ? _0x176743.slice(_0x5b4e4a).filter(_0x1f6fee => _0x58caaf.includes(_0x1f6fee)) : [_0x33e6f1];
    const _0x23e328 = _0x5cc3c9.map(_0x4da2b9 => async () => {
      const _0x262fff = await _0x557f85(_0x5b8002, _0x4da2b9);
      if (_0x262fff && typeof _0x262fff === "string" && _0x262fff.startsWith("http")) {
        return _0x262fff;
      }
      throw new Error("无效");
    });
    try {
      const _0x76e247 = await _0x1f369c(_0x23e328);
      _0xca513c(_0x1014b8, _0x76e247);
      return _0x76e247;
    } catch (_0x56ded2) {
      throw new Error("全平台解析失败");
    }
  }
  async function _0x240973(_0x54b3ad, _0x2c5542, _0x3c35f2 = 1, _0x387be4 = 30) {
    const _0x2f6dcd = encodeURIComponent(_0x2c5542 || "");
    if (_0x54b3ad === "qs" || _0x54b3ad === "sd") {
      try {
        const _0x2d7f26 = await _0x4f6b9e("https://api.qishui.com/luna/pc/search/all?q=" + _0x2f6dcd + "&aid=386088&device_platform=web&channel=pc_web", {
          timeout: 6000,
          headers: {
            Referer: "https://www.qishui.com/"
          }
        });
        const _0x1a95a2 = _0x2d7f26.body && _0x2d7f26.body.result_groups || [];
        const _0x12e141 = [];
        _0x1a95a2.forEach(_0x30dd46 => {
          (_0x30dd46.data || []).forEach(_0x5a54fd => {
            if (_0x5a54fd && _0x5a54fd.meta && _0x5a54fd.meta.item_type === "track" && _0x5a54fd.entity && _0x5a54fd.entity.track) {
              _0x12e141.push(_0x5a54fd.entity.track);
            }
          });
        });
        if (_0x12e141.length > 0) {
          return {
            isEnd: true,
            list: _0x12e141.map(_0x3265bd => {
              const _0x292bdf = _0x3265bd.album && _0x3265bd.album.url_cover;
              return {
                id: String(_0x3265bd.id),
                songmid: String(_0x3265bd.id),
                hash: String(_0x3265bd.id),
                name: _0x3265bd.name || "",
                singer: (_0x3265bd.artists || []).map(_0x484f72 => _0x484f72.name).filter(Boolean).join("、"),
                albumName: _0x3265bd.album && _0x3265bd.album.name || "",
                duration: _0x3265bd.duration ? Math.round(_0x3265bd.duration / 1000) : 0,
                pic: _0x292bdf && _0x292bdf.urls && _0x292bdf.urls[0] ? _0x292bdf.urls[0] + _0x292bdf.uri + "~" + _0x292bdf.template_prefix + "-crop-center:200:200.jpg" : ""
              };
            })
          };
        }
      } catch (_0x7dd38d) {}
      try {
        const _0x4960ce = await _0x4f6b9e(`https://api.qs.vip/music/?act=search&keywords=${_0x2f6dcd}&page=${_0x3c35f2}&pagesize=${_0x387be4}&type=music`, {
          timeout: 4000
        });
        if (_0x4960ce.body?.code === 200 && _0x4960ce.body?.data?.list?.length > 0) {
          const _0x39543c = _0x4960ce.body.data.list;
          return {
            isEnd: _0x39543c.length < _0x387be4,
            list: _0x39543c.map(_0xcf2c2 => ({
              id: String(_0xcf2c2.id),
              songmid: String(_0xcf2c2.id),
              hash: String(_0xcf2c2.id),
              name: _0xcf2c2.name || "",
              singer: _0xcf2c2.singer || "",
              albumName: _0xcf2c2.albumName || "",
              duration: _0xcf2c2.duration || 0,
              pic: _0xcf2c2.pic || ""
            }))
          };
        }
      } catch (_0x58bea1) {
        return {
          isEnd: true,
          list: []
        };
      }
    }
    const _0x22b25b = {
      wy: "netease",
      tx: "tencent",
      kw: "kuwo",
      kg: "kugou",
      mg: "migu"
    };
    const _0x267a84 = _0x22b25b[_0x54b3ad] || "netease";
    try {
      const _0x3d7925 = await _0x4f6b9e(`https://api.i-meto.com/meting/api.php?type=search&id=${_0x2f6dcd}&server=${_0x267a84}`, {
        timeout: 4000
      });
      if (Array.isArray(_0x3d7925.body) && _0x3d7925.body.length > 0) {
        return {
          isEnd: _0x3d7925.body.length < _0x387be4,
          list: _0x3d7925.body.map(_0x4cc2ba => ({
            id: _0x4cc2ba.id || _0x4cc2ba.songmid || "",
            songmid: _0x4cc2ba.id || _0x4cc2ba.songmid || "",
            hash: _0x4cc2ba.hash || _0x4cc2ba.id || "",
            name: _0x4cc2ba.name || "",
            singer: _0x4cc2ba.artist || "",
            albumName: _0x4cc2ba.album || "",
            duration: _0x4cc2ba.duration || 0,
            pic: _0x4cc2ba.pic || ""
          }))
        };
      }
    } catch (_0x1c18ba) {}
    return {
      isEnd: true,
      list: []
    };
  }
  const _0x348da9 = async ({
    action: _0x1edc0f,
    source: _0x4cbe1c,
    info: _0x4724ab
  }) => {
    if (!_0x4cbe1c) {
      throw new Error("未知音源");
    }
    if (_0x1edc0f === "musicUrl") {
      return await _0x2da366(_0x4cbe1c, _0x4724ab.musicInfo, _0x4724ab.type);
    }
    if (_0x1edc0f === "search") {
      return await _0x240973(_0x4cbe1c, _0x4724ab?.text || "", _0x4724ab?.page || 1, _0x4724ab?.limit || 30);
    }
    if (_0x1edc0f === "lyric") {
      return {
        lyric: "",
        tlyric: ""
      };
    }
    if (_0x1edc0f === "pic") {
      return null;
    }
    throw new Error(`不支持的操作: ${_0x1edc0f}`);
  };
  const _0x53b6b9 = {};
  Object.keys(_0x514a4a).forEach(_0x23ebb4 => {
    const _0x25ab33 = {
      wy: "网易云音乐",
      tx: "QQ音乐",
      kw: "酷我音乐",
      kg: "酷狗音乐",
      mg: "咪咕音乐",
      qs: "汽水音乐",
      sd: "汽水音乐"
    };
    _0x53b6b9[_0x23ebb4] = {
      name: _0x25ab33[_0x23ebb4],
      type: "music",
      actions: ["musicUrl", "search", "lyric", "pic"],
      qualitys: _0x514a4a[_0x23ebb4]
    };
  });
  const _0x497cd7 = _0x53b6b9;
  return {
    config: _0x497cd7,
    handler: _0x348da9
  };
});
const __S5 = __loadSource("星海", () => {
  /*!
  * @name         星海音乐源
  * @description  GDAPI | 聚合 | ChKSz API | 全平台支持 24bit FLAC；QQ 音源部分时段不可用（会尽量维持）｜建议与反馈：https://yy.kxwa.top/survey.php?k=192ee708d4721bc9077f8f1738296c1b
  * @version      v3.2.23-tf1
  * @author       万去了了 / 科学大魔王
  * @homepage     https://zddyr.top/
  * @see          http://gc.kxwa.top/
  * @lastUpdate   2026-12-07
  * @update       旧域名已被注册局封禁（原因不详，暂未收到邮件通知），必须更新到本版才能继续使用；如仍失败请加 QQ 群 1137764231
  * @qqgroup      1137764231（星海音乐 & 科网技术交流群）
  * @license      仅供学习交流，请支持正版
  */
  const {
    EVENT_NAMES: _0x125806,
    request: _0x4ce346,
    on: _0x758b74,
    send: _0x276c72,
    env: _0x4f6c38
  } = globalThis.lx;
  const _0x4bd0fa = {
    url: "",
    allowEncryptedLossless: false,
    urlParamName: "url",
    ekeyParamName: "ekey"
  };
  const _0x3df651 = {
    apikey: "",
    enableNetease: true,
    enableQQ: true
  };
  const _0x424ed6 = {
    code: ""
  };
  const _0x4871b8 = {
    domains: {
      primary: "yy.kxwa.top",
      middle: "yy.kxwa.top",
      backup: "yy.kxwa.top",
      gdStudio: "music-api.gdstudio.xyz",
      chkszNew: "api.chksz.com"
    },
    paths: {
      backend: "/lx/api/",
      version: "/lx/versionh2.php",
      update: "/lx/vers.php",
      ip: "/ip.php",
      gdApi: "/api.php",
      chkszNetease: "/api/163_music",
      chkszQQ: "/api/qq_music"
    },
    gdParams: "use_xbridge3=true&loader_name=forest&need_sec_link=1&sec_link_scene=im&theme=light"
  };
  const _0x5d69bc = (_0x3d40ea, _0x2dbf83, _0x335f1e = "") => {
    const _0x20d1a1 = _0x4871b8.domains[_0x3d40ea];
    const _0x106836 = _0x4871b8.paths[_0x2dbf83];
    if (!_0x20d1a1 || !_0x106836) {
      throw new Error(`URL配置错误: ${_0x3d40ea} / ${_0x2dbf83}`);
    }
    let _0x4b887e = `https://${_0x20d1a1}${_0x106836}`;
    if (_0x335f1e) {
      if (_0x335f1e.startsWith("&") && !_0x106836.includes("?")) {
        _0x4b887e += "?" + _0x335f1e.substring(1);
      } else {
        _0x4b887e += _0x335f1e;
      }
    }
    return _0x4b887e;
  };
  const _0x44365a = Array.from(new Set([_0x4871b8.domains.primary, _0x4871b8.domains.middle, _0x4871b8.domains.backup]));
  const _0x523e5c = _0x408774 => {
    const _0x54236c = _0x44365a.findIndex(_0x4fed94 => _0x4fed94 && _0x408774.includes(_0x4fed94));
    if (_0x54236c < 0) {
      return [_0x408774];
    }
    const _0x548d98 = _0x44365a[_0x54236c];
    return _0x44365a.slice(_0x54236c).map(_0x548838 => _0x408774.replace(_0x548d98, _0x548838));
  };
  const _0x28f44d = (_0x1d8da5, _0x3dbc2e, _0x598580) => {
    const _0xcc7149 = [...new Set(_0x523e5c(_0x1d8da5))].filter(Boolean);
    if (_0xcc7149.length <= 1) {
      return _0x4ce346(_0x1d8da5, _0x3dbc2e, _0x598580);
    }
    const _0x5e91d7 = _0xeac1b7 => {
      _0x4ce346(_0xcc7149[_0xeac1b7], _0x3dbc2e, (_0xb0d7a2, _0x1d2bae) => {
        const _0x2992f2 = !!_0xb0d7a2 || !_0x1d2bae || typeof _0x1d2bae.statusCode === "number" && _0x1d2bae.statusCode >= 500;
        if (!_0x2992f2 || _0xeac1b7 + 1 >= _0xcc7149.length) {
          return _0x598580(_0xb0d7a2, _0x1d2bae);
        }
        _0x5e91d7(_0xeac1b7 + 1);
      });
    };
    _0x5e91d7(0);
  };
  const _0x4cfbc1 = "v3.2.23";
  const _0x280f50 = "XingHaiMusicSource";
  const _0x21a66e = {
    tx: "qq",
    mg: "migu",
    kw: "kw",
    kg: "kg",
    qs: "qs"
  };
  const _0x16b88a = {
    wy: "网易云音乐",
    tx: "QQ音乐",
    kw: "酷我音乐",
    kg: "酷狗音乐",
    mg: "咪咕音乐",
    qs: "汽水音乐"
  };
  const _0x42f329 = {
    wy: ["128k", "320k", "flac", "hires", "atmos", "master"],
    tx: ["128k", "192k", "320k", "flac", "hires", "atmos", "atmos_plus", "master"],
    kw: ["128k", "320k", "flac"],
    kg: ["128k", "320k", "flac", "hires", "atmos", "master"],
    mg: ["128k", "320k", "flac"],
    qs: ["128k", "320k", "flac", "spatial", "hires"]
  };
  const _0x4da0ba = {
    "128k": "standard",
    "320k": "exhigh",
    flac: "lossless",
    hires: "hires",
    atmos: "jymaster",
    master: "jymaster"
  };
  const _0x298bf8 = {
    "128k": "128k",
    "192k": "320k",
    "320k": "320k",
    flac: "flac",
    hires: "hires",
    atmos: "master",
    atmos_plus: "master",
    master: "master"
  };
  const _0x1139e4 = {
    "128k": "128",
    "320k": "320",
    flac: "740",
    hires: "999"
  };
  const _0x1ffa9b = new Set(["128k", "320k", "flac", "hires"]);
  const _0x14167c = 240000;
  let _0x5a0ba1 = null;
  let _0x1e5d29 = "";
  let _0x4ff795 = 0;
  let _0x5ec8b4 = "";
  let _0x8eefce = "";
  let _0xd644c = [];
  const _0x448a6b = new Map();
  function _0x52e4de(_0x32820f) {
    return _0x32820f && typeof _0x32820f === "object" && (typeof Buffer !== "undefined" && Buffer.isBuffer(_0x32820f) || typeof _0x32820f.constructor === "function" && _0x32820f.constructor.name === "Buffer");
  }
  function _0x48fa1c(_0x3593e0) {
    if (typeof _0x3593e0 === "string") {
      const _0x525fe4 = _0x3593e0.trim();
      if (/^[{["]/.test(_0x525fe4)) {
        try {
          return JSON.parse(_0x525fe4);
        } catch (_0x5442c7) {}
      }
      return _0x3593e0;
    }
    if (typeof _0x3593e0 === "object" && _0x3593e0 !== null) {
      try {
        if (typeof _0x3593e0.toString === "function" && _0x3593e0.toString() !== "[object Object]") {
          _0x3593e0 = _0x3593e0.toString("utf-8");
        }
      } catch (_0x55a6e1) {}
      if (typeof _0x3593e0 === "object" && !_0x52e4de(_0x3593e0)) {
        return _0x3593e0;
      }
    }
    try {
      if (_0x52e4de(_0x3593e0)) {
        if (globalThis.lx?.utils?.buffer?.bufToString) {
          _0x3593e0 = globalThis.lx.utils.buffer.bufToString(_0x3593e0, "utf-8");
        } else if (typeof Buffer !== "undefined") {
          _0x3593e0 = Buffer.from(_0x3593e0).toString("utf-8");
        } else {
          _0x3593e0 = String(_0x3593e0);
        }
      }
    } catch (_0x19b6d4) {}
    if (typeof _0x3593e0 === "string") {
      const _0x1d729d = _0x3593e0.trim();
      if (/^[{["]/.test(_0x1d729d)) {
        try {
          return JSON.parse(_0x1d729d);
        } catch (_0x1e2b25) {}
      }
    }
    return _0x3593e0;
  }
  function _0x36396e(_0x976478) {
    try {
      if (globalThis.lx?.utils?.buffer?.from) {
        const _0x4a2b1d = globalThis.lx.utils.buffer.from(_0x976478, "utf-8");
        return globalThis.lx.utils.buffer.bufToString(_0x4a2b1d, "base64");
      }
      if (typeof Buffer !== "undefined") {
        return Buffer.from(_0x976478, "utf-8").toString("base64");
      }
      return btoa(unescape(encodeURIComponent(_0x976478)));
    } catch (_0x3318cb) {
      return _0x976478;
    }
  }
  function _0x3eb9fb(_0x1251e5, _0x5abc68) {
    if (typeof _0x1251e5 !== "string" || !_0x1251e5) {
      return null;
    }
    const _0x42763c = _0x1251e5.indexOf("?");
    if (_0x42763c < 0) {
      return null;
    }
    let _0x283167 = _0x1251e5.substring(_0x42763c + 1);
    const _0x53658d = _0x283167.indexOf("#");
    if (_0x53658d >= 0) {
      _0x283167 = _0x283167.substring(0, _0x53658d);
    }
    const _0x1de0c2 = _0x283167.split("&");
    for (const _0x5bd0e3 of _0x1de0c2) {
      const _0x430057 = _0x5bd0e3.indexOf("=");
      if (_0x430057 < 0) {
        continue;
      }
      if (_0x5bd0e3.substring(0, _0x430057) === _0x5abc68) {
        try {
          return decodeURIComponent(_0x5bd0e3.substring(_0x430057 + 1));
        } catch (_0xe42529) {
          return _0x5bd0e3.substring(_0x430057 + 1);
        }
      }
    }
    return null;
  }
  function _0x55a61b() {
    return "lx-online-" + Math.random().toString(36).substring(2, 8) + Date.now().toString(36).slice(-4);
  }
  function _0x1da040() {
    let _0x13bee5 = "unknown";
    try {
      const _0x322272 = (_0x4f6c38?.platform || "").toLowerCase();
      if (_0x322272.includes("android")) {
        _0x13bee5 = "Android";
      } else if (_0x322272.includes("ios")) {
        _0x13bee5 = "iOS";
      } else if (_0x322272.includes("win")) {
        _0x13bee5 = "Windows";
      } else if (_0x322272.includes("mac")) {
        _0x13bee5 = "macOS";
      } else if (_0x322272.includes("linux")) {
        _0x13bee5 = "Linux";
      }
    } catch (_0x453cf0) {}
    return `${_0x280f50}/${_0x4cfbc1} (${_0x13bee5})`;
  }
  let _0xbdfe29 = null;
  function _0x32e900() {
    if (!_0x8eefce) {
      _0x8eefce = _0x55a61b();
    }
    const _0x5d3716 = `${_0x5d69bc("primary", "backend")}token.php?device_id=${encodeURIComponent(_0x8eefce)}`;
    return new Promise(_0x3a0249 => {
      _0x28f44d(_0x5d3716, {
        method: "GET",
        timeout: 6000,
        headers: {
          "User-Agent": "lx-music",
          "X-Client": _0x5ec8b4 || "LX-Music-Mobile"
        }
      }, (_0x50146c, _0x3bb71e) => {
        if (_0x50146c) {
          return _0x3a0249("");
        }
        try {
          const _0x506e09 = _0x48fa1c(_0x3bb71e.body);
          const _0x59d0de = _0x506e09 && _0x506e09.data && _0x506e09.data.token;
          _0x3a0249(typeof _0x59d0de === "string" ? _0x59d0de : "");
        } catch (_0x1de5b9) {
          _0x3a0249("");
        }
      });
    });
  }
  async function _0x41a20d(_0x1be12c = false) {
    if (!_0x1be12c && _0x1e5d29 && Date.now() - _0x4ff795 <= _0x14167c) {
      return;
    }
    if (!_0xbdfe29) {
      _0xbdfe29 = _0x32e900();
    }
    let _0x168541 = "";
    try {
      _0x168541 = await _0xbdfe29;
    } catch (_0x3c764b) {
      _0x168541 = "";
    }
    _0xbdfe29 = null;
    if (_0x168541) {
      _0x1e5d29 = _0x168541;
      _0x4ff795 = Date.now();
    }
  }
  function _0x26805b(_0x486e4e) {
    const _0x42331e = _0x486e4e && _0x486e4e.body && _0x486e4e.body.auth;
    if (!_0x42331e) {
      return false;
    }
    if (_0x42331e.tk_mismatch === true) {
      return true;
    }
    if (_0x42331e.device_id === "untrusted-token" || _0x42331e.tk_error) {
      return true;
    }
    return false;
  }
  const _0x1125f8 = async (_0xfc088d, _0x1b2d3c = {}, _0x409c5a = false) => {
    await _0x41a20d();
    if (!_0x1e5d29) {
      throw new Error("获取服务器令牌失败，请检查网络后重试");
    }
    const _0xbe2c04 = {
      ...(_0x1b2d3c.headers || {})
    };
    _0xbe2c04["X-Token"] = _0x1e5d29;
    if (_0x5ec8b4) {
      _0xbe2c04["X-Client"] = _0x5ec8b4;
    }
    const _0x9eb80f = (_0x424ed6.code || "").trim();
    if (_0x9eb80f) {
      _0xbe2c04["X-License"] = _0x9eb80f;
    }
    if (!_0xbe2c04["User-Agent"]) {
      _0xbe2c04["User-Agent"] = "lx-music";
    }
    const _0x255597 = await new Promise((_0x4652b6, _0x243a1c) => {
      _0x28f44d(_0xfc088d, {
        ..._0x1b2d3c,
        headers: _0xbe2c04
      }, (_0x316738, _0x45312f) => {
        if (_0x316738) {
          return _0x243a1c(_0x316738);
        }
        _0x4652b6({
          body: _0x48fa1c(_0x45312f.body),
          statusCode: _0x45312f.statusCode,
          headers: _0x45312f.headers || {}
        });
      });
    });
    if (!_0x409c5a && _0x26805b(_0x255597)) {
      _0x1e5d29 = "";
      _0x4ff795 = 0;
      _0xbdfe29 = null;
      await _0x41a20d(true);
      return _0x1125f8(_0xfc088d, _0x1b2d3c, true);
    }
    return _0x255597;
  };
  function _0x4957cf(_0x1df96d, _0x2c1c82) {
    const _0xf870b0 = {
      臻品母带: "jymaster",
      "臻品音质2.0": "sky",
      臻品音质AI: "jyeffect",
      臻品音质: "jyeffect",
      "Hires 无损24-Bit": "hires",
      "Hi-Res": "hires",
      FLAC: "flac",
      "320k": "320k",
      "192k": "192k",
      "128k": "128k",
      空间音频: "spatial",
      Spatial: "spatial"
    };
    if (_0x2c1c82.includes(_0x1df96d)) {
      return _0x1df96d;
    }
    const _0x15bb6b = _0xf870b0[_0x1df96d];
    if (_0x15bb6b && _0x2c1c82.includes(_0x15bb6b)) {
      return _0x15bb6b;
    }
    const _0x24078f = ["jymaster", "sky", "jyeffect", "hires", "flac24bit", "spatial", "master", "flac", "320k", "192k", "128k"];
    for (const _0x1ac077 of _0x24078f) {
      if (_0x2c1c82.includes(_0x1ac077)) {
        return _0x1ac077;
      }
    }
    return _0x2c1c82[0] || "128k";
  }
  function _0x233396(_0x1eedd3, _0x12c928) {
    if (_0x12c928 !== "kw" || !_0x4bd0fa.allowEncryptedLossless) {
      return _0x1eedd3?.url || "";
    }
    let _0x434927 = null;
    if (_0x1eedd3?.ekey) {
      _0x434927 = typeof _0x1eedd3.ekey === "string" ? _0x1eedd3.ekey.trim() : String(_0x1eedd3.ekey).trim();
    }
    if (!_0x434927 && _0x1eedd3?.url && typeof _0x1eedd3.url === "string") {
      _0x434927 = _0x3eb9fb(_0x1eedd3.url, "ekey");
    }
    if (!_0x434927 || !_0x4bd0fa.url) {
      return _0x1eedd3?.url || "";
    }
    const _0x5b9322 = typeof _0x1eedd3.url === "string" ? _0x1eedd3.url : String(_0x1eedd3.url);
    try {
      return `${_0x4bd0fa.url}?${_0x4bd0fa.urlParamName}=${encodeURIComponent(_0x5b9322)}&${_0x4bd0fa.ekeyParamName}=${encodeURIComponent(_0x434927)}`;
    } catch (_0x4fdc83) {
      return _0x5b9322;
    }
  }
  async function _0x188a21() {
    try {
      const _0x1db0a1 = await _0x1125f8(_0x5d69bc("primary", "ip"), {
        timeout: 3000
      });
      if (_0x1db0a1.body?.ip) {
        _0x5a0ba1 = _0x1db0a1.body.ip;
      }
    } catch (_0xd94c36) {}
  }
  async function _0x1bfe7b(_0x20dc61, _0x1e70df) {
    const _0x4b5303 = _0x4da0ba[_0x1e70df];
    if (!_0x4b5303) {
      throw new Error("chksz不支持该品质");
    }
    const _0x404c5b = `https://${_0x4871b8.domains.chkszNew}${_0x4871b8.paths.chkszNetease}?id=${_0x20dc61}&level=${_0x4b5303}&apikey=${encodeURIComponent(_0x3df651.apikey)}`;
    const _0x29be7f = await _0x1125f8(_0x404c5b, {
      headers: {
        "User-Agent": "LX-Music-Mobile"
      },
      timeout: 8000
    });
    if (_0x29be7f.statusCode !== 200 || _0x29be7f.body.code !== 200 || !_0x29be7f.body.data?.url) {
      throw new Error(`chksz网易失败(${_0x29be7f.statusCode}): ${_0x29be7f.body?.msg || "未返回url"}`);
    }
    return {
      url: _0x29be7f.body.data.url,
      lyric: null,
      cover: _0x29be7f.body.data.picUrl || null
    };
  }
  async function _0x3b4003(_0x25d136, _0x34a3b5) {
    const _0x1b85b3 = _0x298bf8[_0x34a3b5];
    if (!_0x1b85b3) {
      throw new Error("chksz不支持该品质");
    }
    const _0x2c2a05 = _0x25d136.songmid || _0x25d136.id;
    if (!_0x2c2a05) {
      throw new Error("缺少QQ mid");
    }
    const _0x2fd503 = `https://${_0x4871b8.domains.chkszNew}${_0x4871b8.paths.chkszQQ}?mid=${_0x2c2a05}&size=${_0x1b85b3}&type=json&apikey=${encodeURIComponent(_0x3df651.apikey)}`;
    const _0xec1ddf = await _0x1125f8(_0x2fd503, {
      headers: {
        "User-Agent": "LX-Music-Mobile"
      },
      timeout: 8000
    });
    if (_0xec1ddf.statusCode !== 200 || _0xec1ddf.body.code !== 200 || !_0xec1ddf.body.url) {
      throw new Error(`chksz QQ失败(${_0xec1ddf.statusCode}): ${_0xec1ddf.body?.msg || "未返回url"}`);
    }
    return {
      url: _0xec1ddf.body.url,
      lyric: _0xec1ddf.body.lrc || null,
      cover: _0xec1ddf.body.cover || null
    };
  }
  const _0x2ea2b4 = {
    "128k": 6,
    "192k": 8,
    "320k": 8,
    flac: 10,
    hires: 11,
    atmos: 13,
    atmos_plus: 16,
    master: 14
  };
  async function _0x330474(_0x1b23d8, _0x32113e) {
    const _0x11bf58 = _0x2ea2b4[_0x32113e] || 8;
    const _0x25c592 = _0x1b23d8.songmid || _0x1b23d8.id;
    if (!_0x25c592) {
      throw new Error("缺少QQ mid");
    }
    const _0x2480b6 = _0x2e5b3d => _0x2e5b3d && _0x2e5b3d.data && _0x2e5b3d.data.url || (_0x2e5b3d && typeof _0x2e5b3d.data === "string" && _0x2e5b3d.data.indexOf("http") === 0 ? _0x2e5b3d.data : "");
    let _0x32b2ac = await _0x1125f8("https://api.vkeys.cn/v2/music/tencent/geturl?mid=" + encodeURIComponent(_0x25c592) + "&quality=" + _0x11bf58, {
      headers: {
        "User-Agent": "Mozilla/5.0",
        Accept: "application/json"
      },
      timeout: 10000
    });
    let _0x3ee95a = _0x2480b6(_0x32b2ac.body);
    if (!_0x3ee95a) {
      _0x32b2ac = await _0x1125f8("https://api.vkeys.cn/music/tencent/song/link?mid=" + encodeURIComponent(_0x25c592) + "&quality=" + _0x11bf58, {
        headers: {
          "User-Agent": "Mozilla/5.0",
          Accept: "application/json"
        },
        timeout: 10000
      });
      _0x3ee95a = _0x2480b6(_0x32b2ac.body);
    }
    if (!_0x3ee95a) {
      throw new Error("落月QQ: 两线路均未返回有效 URL");
    }
    return {
      url: _0x3ee95a,
      lyric: null,
      cover: null
    };
  }
  async function _0x412967(_0x68fa56, _0x20e477) {
    const _0x1c1aab = _0x1139e4[_0x20e477] || "320";
    const _0x29a170 = _0x5d69bc("gdStudio", "gdApi", `&${_0x4871b8.gdParams}&types=url&source=netease&id=${_0x68fa56}&br=${_0x1c1aab}`);
    let _0x3b6709 = await _0x1125f8(_0x29a170, {
      headers: {
        "User-Agent": "LX-Music-Mobile"
      },
      timeout: 8000
    });
    if (_0x20e477 === "hires" && (_0x3b6709.statusCode !== 200 || !_0x3b6709.body.url)) {
      const _0xb43e4c = _0x5d69bc("gdStudio", "gdApi", `&${_0x4871b8.gdParams}&types=url&source=netease&id=${_0x68fa56}&br=740`);
      _0x3b6709 = await _0x1125f8(_0xb43e4c, {
        headers: {
          "User-Agent": "LX-Music-Mobile"
        },
        timeout: 8000
      });
    }
    if (_0x3b6709.statusCode !== 200 || !_0x3b6709.body.url) {
      throw new Error(`GD接口状态${_0x3b6709.statusCode}，未返回音频`);
    }
    return {
      url: _0x3b6709.body.url,
      lyric: null,
      cover: null
    };
  }
  async function _0x234719(_0xcf62d3, _0x4496d1, _0x3bd9b3) {
    const _0x1ed0aa = _0x21a66e[_0xcf62d3] || _0xcf62d3;
    const _0x2a77a2 = _0x5d69bc("primary", "backend");
    const _0x1d1d78 = {};
    if (_0x1ed0aa === "kg") {
      const _0x245c8b = _0x4496d1._types || {};
      _0x1d1d78.source = "kg";
      _0x1d1d78.quality = _0x3bd9b3 || "";
      _0x1d1d78.songmid = _0x4496d1.songmid || _0x4496d1.id || "";
      _0x1d1d78.albumId = _0x4496d1.albumId || "";
      _0x1d1d78.mainHash = _0x4496d1.hash || "";
      if (_0x245c8b[_0x3bd9b3]?.hash) {
        _0x1d1d78.hash = _0x245c8b[_0x3bd9b3].hash;
      }
    } else {
      _0x1d1d78.source = _0x1ed0aa;
      _0x1d1d78.name = _0x4496d1.name || "";
      _0x1d1d78.singer = _0x4496d1.singer || "";
      _0x1d1d78.songmid = _0x4496d1.songmid || _0x4496d1.id || "";
      _0x1d1d78.interval = _0x4496d1.interval || "";
      _0x1d1d78.albumName = _0x4496d1.albumName || _0x4496d1.album || "";
      _0x1d1d78.quality = _0x3bd9b3 || "";
    }
    const _0x31504c = Object.keys(_0x1d1d78).map(_0x31c0e4 => `${encodeURIComponent(_0x31c0e4)}=${encodeURIComponent(_0x1d1d78[_0x31c0e4])}`).join("&");
    const _0xa454ce = `${_0x2a77a2}?${_0x31504c}`;
    const _0x380d2e = await _0x1125f8(_0xa454ce, {
      method: "GET",
      timeout: 8000
    });
    if (_0x380d2e.statusCode !== 200) {
      throw new Error(`后端接口状态${_0x380d2e.statusCode}`);
    }
    const _0x15c018 = _0x380d2e.body;
    if (_0x15c018.code !== 200) {
      throw new Error(_0x15c018.msg || "后端无可用链接");
    }
    if (_0x1ed0aa === "qs") {
      const _0x1cf023 = _0x15c018.data || {};
      let _0x50a97d = _0x1cf023.url || "";
      if (_0x50a97d && _0x1cf023.key && !/[?&]key=/.test(_0x50a97d)) {
        _0x50a97d += (_0x50a97d.includes("?") ? "&" : "?") + "key=" + encodeURIComponent(_0x1cf023.key);
      }
      if (!_0x50a97d) {
        _0x50a97d = _0x1cf023.source_url || "";
      }
      if (!_0x50a97d) {
        throw new Error("汽水后端未返回流媒体链接");
      }
      return {
        url: _0x50a97d,
        lyric: _0x1cf023.lyric || _0x1cf023.lrc || null,
        cover: _0x1cf023.cover || _0x1cf023.picture || _0x1cf023.album_pic || null
      };
    }
    if (!_0x15c018.url) {
      throw new Error(_0x15c018.msg || "后端无可用链接");
    }
    const _0x3f831e = _0x233396(_0x15c018, _0x1ed0aa);
    return {
      url: _0x3f831e,
      lyric: _0x15c018.lrc || null,
      cover: _0x15c018.picture || null
    };
  }
  async function _0x57180a(_0x519f7f, _0x184110, _0x2eb270) {
    const _0x2cd130 = _0x184110.hash ?? _0x184110.songmid ?? _0x184110.id;
    if (!_0x2cd130) {
      throw new Error("缺少 songId");
    }
    let _0x323e65 = _0x4957cf(_0x2eb270, _0x42f329[_0x519f7f] || ["128k", "320k", "flac"]);
    if (_0x519f7f === "kw" && !_0x4bd0fa.allowEncryptedLossless) {
      _0x323e65 = _0x4957cf(_0x2eb270, ["128k", "320k", "flac"]);
    }
    let _0xcff209 = {
      url: "",
      lyric: null,
      cover: null
    };
    let _0x241e88 = "";
    const _0x3ea618 = !!_0x3df651.apikey && !!_0x3df651.apikey.trim();
    if (_0x519f7f === "kw") {
      try {
        _0xcff209 = await _0x234719("kw", _0x184110, _0x323e65);
      } catch (_0x32cfc7) {
        _0x241e88 = `酷我取链失败: ${_0x32cfc7.message}`;
      }
    } else if (_0x519f7f === "wy") {
      if (_0x3ea618 && _0x3df651.enableNetease) {
        try {
          _0xcff209 = await _0x1bfe7b(_0x2cd130, _0x323e65);
        } catch (_0x3282d7) {
          _0x241e88 = `chksz网易失败: ${_0x3282d7.message}`;
        }
      }
      if (!_0xcff209.url) {
        try {
          _0xcff209 = await _0x234719("wy", _0x184110, _0x323e65);
        } catch (_0x5839d4) {
          _0x241e88 = `后端聚合失败: ${_0x5839d4.message}`;
        }
      }
      if (!_0xcff209.url && _0x1ffa9b.has(_0x323e65)) {
        try {
          _0xcff209 = await _0x412967(_0x2cd130, _0x323e65);
        } catch (_0x359065) {
          _0x241e88 = `GD接口失败: ${_0x359065.message}`;
        }
      }
    } else if (_0x519f7f === "tx") {
      if (_0x3ea618 && _0x3df651.enableQQ) {
        try {
          _0xcff209 = await _0x3b4003(_0x184110, _0x323e65);
        } catch (_0x465011) {
          _0x241e88 = `chksz QQ失败: ${_0x465011.message}`;
        }
      }
      if (!_0xcff209.url) {
        try {
          _0xcff209 = await _0x234719(_0x519f7f, _0x184110, _0x323e65);
        } catch (_0x5425a0) {
          _0x241e88 = `后端失败: ${_0x5425a0.message}`;
        }
      }
      if (!_0xcff209.url) {
        try {
          _0xcff209 = await _0x330474(_0x184110, _0x323e65);
        } catch (_0x282622) {
          _0x241e88 = `落月QQ失败: ${_0x282622.message}`;
        }
      }
      if (!_0xcff209.url) {
        _0x241e88 = "QQ 音乐音源部分时段不可用（上游接口收紧），会尽量维持；建议优先使用网易云 / 酷狗 / 酷我 / 咪咕" + (_0x241e88 ? `｜${_0x241e88}` : "");
      }
    } else if (_0x519f7f === "qs") {
      try {
        _0xcff209 = await _0x234719("qs", _0x184110, _0x323e65);
      } catch (_0xb8a247) {
        _0x241e88 = `汽水后端失败: ${_0xb8a247.message}`;
      }
    } else {
      try {
        _0xcff209 = await _0x234719(_0x519f7f, _0x184110, _0x323e65);
      } catch (_0x1d4611) {
        _0x241e88 = `后端失败: ${_0x1d4611.message}`;
      }
    }
    _0x448a6b.set(_0x2cd130, {
      lyric: _0xcff209.lyric,
      cover: _0xcff209.cover
    });
    const _0x39e369 = typeof _0xcff209.url === "string" ? _0xcff209.url.trim() : "";
    if (typeof _0xcff209.url !== "string" || _0x39e369.length < 1 || !_0x39e369.match(/^https?:\/\//i)) {
      throw new Error(_0x241e88 || "获取播放链接失败");
    }
    return _0x39e369;
  }
  async function _0x46ce2e() {
    const _0x4773a9 = "https://" + _0x4871b8.domains.primary + _0x4871b8.paths.update;
    const _0x1007e9 = () => {
      try {
        _0x276c72(_0x125806.updateAlert, {
          log: "无法连接到服务器，请手动查看更新",
          updateUrl: _0x4773a9
        });
      } catch (_0x3c1f4b) {}
    };
    try {
      const _0x4122d6 = await _0x1125f8(_0x5d69bc("primary", "version") + "?ver=" + encodeURIComponent(_0x4cfbc1), {
        timeout: 5000
      });
      if (_0x4122d6.statusCode === 200 && _0x4122d6.body && _0x4122d6.body.update_url) {
        _0x276c72(_0x125806.updateAlert, {
          log: _0x4122d6.body.changelog || _0x4122d6.body.message || `发现新版本 ${_0x4122d6.body.version || ""}`,
          updateUrl: _0x4122d6.body.update_url
        });
      } else if (_0x4122d6.statusCode !== 200) {
        _0x1007e9();
      }
    } catch (_0x462361) {
      _0x1007e9();
    }
  }
  async function _0x4380c9() {
    const _0x39d101 = Object.keys(_0x4871b8.domains).map(_0xbef823 => [_0xbef823, _0x4871b8.domains[_0xbef823]]);
    const _0x4a51b4 = _0x39d101.map(([_0x361183, _0x19f861]) => new Promise(_0x426230 => {
      const _0x211e57 = `https://${_0x19f861}/`;
      const _0x358ae5 = Date.now();
      let _0x551af4 = false;
      let _0x19d63a = null;
      const _0x3d7b04 = _0x4ce2f8 => {
        if (_0x551af4) {
          return;
        }
        _0x551af4 = true;
        if (_0x19d63a) {
          try {
            clearTimeout(_0x19d63a);
          } catch (_0x16afbc) {}
        }
        try {
          console.log(_0x4ce2f8);
        } catch (_0x5f1afe) {}
        _0x426230(_0x4ce2f8);
      };
      try {
        _0x19d63a = setTimeout(() => _0x3d7b04(`[星海连通性] ${_0x361183}(${_0x19f861}): 超时(>3.5s)`), 3500);
      } catch (_0x27c9a8) {}
      _0x4ce346(_0x211e57, {
        method: "GET",
        timeout: 3000,
        headers: {
          "User-Agent": "lx-music"
        }
      }, (_0x584ea7, _0x585d61) => {
        const _0x55972c = Date.now() - _0x358ae5;
        if (_0x584ea7) {
          return _0x3d7b04(`[星海连通性] ${_0x361183}(${_0x19f861}): 失败 - ${_0x584ea7.message || _0x584ea7} (${_0x55972c}ms)`);
        }
        _0x3d7b04(`[星海连通性] ${_0x361183}(${_0x19f861}): HTTP ${_0x585d61 && _0x585d61.statusCode} (${_0x55972c}ms)`);
      });
    }));
    try {
      await Promise.all(_0x4a51b4);
    } catch (_0x1c9ad5) {}
  }
  const _0x141c54 = async ({
    action: _0x4db291,
    source: _0x2c0aa3,
    info: _0x5f34fe
  }) => {
    if (!_0x2c0aa3 || !_0x42f329[_0x2c0aa3]) {
      throw new Error(`不支持的音乐源: ${_0x2c0aa3}`);
    }
    if (_0x4db291 === "musicUrl") {
      if (!_0x5f34fe?.musicInfo || !_0x5f34fe.type) {
        throw new Error("参数不完整");
      }
      return _0x57180a(_0x2c0aa3, _0x5f34fe.musicInfo, _0x5f34fe.type);
    }
    const _0x24da4f = _0x5f34fe?.musicInfo?.hash ?? _0x5f34fe?.musicInfo?.songmid ?? _0x5f34fe?.musicInfo?.id;
    const _0x41efc1 = _0x448a6b.get(_0x24da4f);
    if (_0x4db291 === "lyric") {
      if (_0x41efc1?.lyric) {
        return {
          lyric: _0x41efc1.lyric,
          tlyric: ""
        };
      } else {
        return null;
      }
    }
    if (_0x4db291 === "pic") {
      return _0x41efc1?.cover || null;
    }
    throw new Error(`不支持的操作: ${_0x4db291}`);
  };
  let _0x4185a7;
  (async () => {
    _0x8eefce = _0x55a61b();
    _0x5ec8b4 = _0x1da040();
    _0x41a20d();
    _0xd644c = ["wy", "tx", "kg", "kw", "mg", "qs"];
    const _0x311c10 = {};
    _0xd644c.forEach(_0x1149e6 => {
      _0x311c10[_0x1149e6] = {
        name: _0x16b88a[_0x1149e6],
        type: "music",
        actions: ["musicUrl", "lyric", "pic"],
        qualitys: _0x42f329[_0x1149e6]
      };
    });
    _0x4185a7 = _0x311c10;
    _0x4380c9();
    _0x188a21();
  })();
  return {
    config: _0x4185a7,
    handler: _0x141c54
  };
});
const __S6 = __loadSource("星澜", () => {
  /*!
  * @name 星澜聚合音源 (StellarWave)
  * @description 星澜 v4.0.2 与墨澜 v2.3.6 融合版：落月 QQ 主线路 + 云记（海堂）/HYWmusic/星海/念心等备用后端，支持母带/全景声/汽水音乐
  * @version v4.0.2
  * @author 星澜团队
  * @homepage https://github.com/your-repo/StellarWave
  * @license MIT
  * @update 2026-11-06
  * @changelog
  *   - v4.0.2 (2026-11-06)
  *     · QQ 音乐主线路改为「落月」API（api.vkeys.cn），v2 geturl 失败自动降级到 v3 song/link
  *     · 落月音质映射：6=128k 8=320k 10=flac 11=hires 13=atmos 16=atmos_plus 14=master
  *     · 修复 HYWmusic 后端：卡密 6C1F-53W0-GRKI-EVFG，完整 musicInfo 参数（对齐 HYWmusic v1.2.0）
  *     · QQ / 酷狗后端池 HYWmusic 提升到可用位置
  *     · QQ 官方后端从 Cookie 提取真实 uin，检测试听片段（freeTrialInfo / RS0），避免只播放几秒
  *     · 各平台 HYWmusic 后端统一 getHYWMusicUrl 实现，按平台做音质降级映射
  *     · 白姬KG 卡密同步更新为 6C1F-53W0-GRKI-EVFG
  *   - v4.0.1 (2026-11-05) 修复与合并版本
  *     · 融合墨澜 v2.3.5：QQ / 咪咕 / 酷狗采用云记（海堂）resolve-url 为主线路
  *     · 新增汽水音乐 (qs) 音源（星海汽水双线路）
  *     · 咪咕：云记主线路 + 音质路径改写与降级探测
  *     · 网易云官方 enhance/player/url/v1：ids 改为 "[id]" 字符串，immerseType 仅 sky 携带
  *     · QQ 官方文件前缀：臻品母带 AI00、臻品音质 Q000、全景声 Q001/Q003
  *     · 移除 QQ 越权后端；URL 缓存 20 分钟；并发合并；滑动窗口限流
  *     · 请求 body 统一序列化为 JSON，全部请求增加超时兜底
  *     · 酷我：高音质走流媒体直链，普通音质跳过流媒体直链
  */
  const {
    EVENT_NAMES: _0x55be5a,
    request: _0x4f7c75,
    on: _0x145439,
    send: _0x26c8b8,
    utils: _0x9d3d7,
    env: _0x1ff7d2,
    version: _0x122646,
    currentScriptInfo: _0x4090b5
  } = globalThis.lx;
  const _0x743c62 = _0x2ccb91 => _0x2ccb91.split("").map(_0x18abd6 => String.fromCharCode(_0x18abd6.charCodeAt(0) + 5)).join("");
  const _0x506f7d = _0x4090b5 ? _0x4090b5.rawScript : typeof document !== "undefined" ? document.currentScript?.textContent || "" : "";
  const _0x2b407f = _0x5a14c4 => {
    const _0x17e13c = /^\/\*!(?:.|\n)+?\*\//.exec(_0x5a14c4)?.[0];
    if (!_0x17e13c) {
      return {};
    }
    const _0x3f6e9c = {};
    const _0x437b7b = [{
      key: "tx_cookie",
      regex: /\*\s*@tx_cookie\s+(.+)/
    }, {
      key: "wy_cookie",
      regex: /\*\s*@wy_cookie\s+(.+)/
    }];
    for (const {
      key: _0x23c0fc,
      regex: _0x3c5a13
    } of _0x437b7b) {
      const _0x166e7e = _0x3c5a13.exec(_0x17e13c);
      const _0x18fd26 = _0x166e7e?.[1]?.trim();
      _0x3f6e9c[_0x23c0fc] = !_0x18fd26 || _0x18fd26 === "null" ? "" : _0x18fd26;
    }
    return _0x3f6e9c;
  };
  const _0x397b47 = _0x2b407f(_0x506f7d);
  const _0x2c5694 = _0x397b47.tx_cookie;
  const _0x581f8f = _0x397b47.wy_cookie;
  const _0xd1e9c6 = !!_0x2c5694;
  const _0x4b8706 = !!_0x581f8f;
  const _0x1966e3 = {
    tx: ["128k", "320k", "flac", "flac24bit", "hires", "atmos", "atmos_plus", "master"],
    wy: _0x4b8706 ? ["128k", "320k", "flac", "flac24bit", "hires", "atmos", "master"] : ["128k", "320k", "flac"],
    kw: ["128k", "192k", "320k", "flac", "flac24bit"],
    kg: ["128k", "320k", "flac", "hires", "atmos", "master"],
    mg: ["128k", "320k", "flac", "flac24bit", "hires", "atmos", "master"],
    qs: ["128k", "320k", "flac", "spatial", "hires"]
  };
  const _0x574aa1 = Object.keys(_0x1966e3);
  const _0x576d3a = _0x50905a => _0x50905a && typeof _0x50905a === "object" && (typeof Buffer !== "undefined" && typeof Buffer.isBuffer === "function" && Buffer.isBuffer(_0x50905a) || typeof _0x50905a.constructor === "function" && _0x50905a.constructor.name === "Buffer");
  const _0x5c8f6e = _0x590838 => {
    if (_0x590838 == null) {
      return _0x590838;
    }
    const _0x2c81e3 = _0x144c02 => {
      if (typeof _0x144c02 !== "string") {
        return _0x144c02;
      }
      const _0x1fb0ca = _0x144c02.trim();
      if (_0x1fb0ca.startsWith("{") || _0x1fb0ca.startsWith("[") || _0x1fb0ca.startsWith("\"")) {
        try {
          return JSON.parse(_0x1fb0ca);
        } catch (_0x57070f) {}
      }
      return _0x144c02;
    };
    if (typeof _0x590838 === "string") {
      return _0x2c81e3(_0x590838);
    }
    if (_0x576d3a(_0x590838)) {
      try {
        const _0x56507e = globalThis.lx?.utils?.buffer?.bufToString ? globalThis.lx.utils.buffer.bufToString(_0x590838, "utf-8") : typeof Buffer !== "undefined" ? Buffer.from(_0x590838).toString("utf-8") : String(_0x590838);
        return _0x2c81e3(_0x56507e);
      } catch (_0x2ce0e0) {
        return _0x590838;
      }
    }
    return _0x590838;
  };
  const _0x895df8 = _0x159573 => {
    const _0x14beca = {
      ..._0x159573
    };
    if (_0x14beca.body != null && typeof _0x14beca.body === "object" && !_0x576d3a(_0x14beca.body)) {
      _0x14beca.body = JSON.stringify(_0x14beca.body);
      _0x14beca.headers = {
        "Content-Type": "application/json",
        ...(_0x14beca.headers || {})
      };
    }
    return _0x14beca;
  };
  const _0x5802c6 = (_0x55846a, _0x54b838 = {
    method: "GET"
  }) => new Promise((_0x1e86db, _0x1634e6) => {
    const _0x331bae = _0x54b838.timeout || 15000;
    let _0x1ea54f = false;
    const _0x4856da = setTimeout(() => {
      if (_0x1ea54f) {
        return;
      }
      _0x1ea54f = true;
      _0x1634e6(new Error("请求超时 " + _0x331bae + "ms"));
    }, _0x331bae);
    _0x4f7c75(_0x55846a, {
      ..._0x895df8(_0x54b838),
      timeout: _0x331bae
    }, (_0x1be39e, _0x38c8f4) => {
      if (_0x1ea54f) {
        return;
      }
      _0x1ea54f = true;
      clearTimeout(_0x4856da);
      if (_0x1be39e) {
        return _0x1634e6(_0x1be39e);
      }
      _0x1e86db({
        body: _0x5c8f6e(_0x38c8f4.body),
        statusCode: _0x38c8f4.statusCode,
        headers: _0x38c8f4.headers || {}
      });
    });
  });
  const _0xd89880 = _0x30ebe9 => _0x9d3d7.crypto.md5(_0x30ebe9);
  const _0x5cf4e6 = () => {
    const _0x373e0b = "0123456789abcdef";
    let _0x5b21c2 = "";
    for (let _0x481ff8 = 0; _0x481ff8 < 32; _0x481ff8++) {
      _0x5b21c2 += _0x373e0b[Math.floor(Math.random() * 16)];
    }
    return _0x5b21c2;
  };
  const _0x29cbf3 = (_0x52f7e4, _0x5c674e, _0x58642e, _0x5489c5) => {
    if (!_0x122646) {
      _0x5489c5 = _0x5489c5.split("-").pop();
    }
    return _0x9d3d7.crypto.aesEncrypt(_0x52f7e4, _0x5489c5, _0x5c674e, _0x58642e);
  };
  const _0x5e16f3 = _0x250fdb => {
    if (_0x122646) {
      return _0x9d3d7.buffer.bufToString(_0x250fdb, "hex");
    } else {
      return [...new Uint8Array(_0x250fdb)].map(_0x2bac32 => _0x2bac32.toString(16).padStart(2, "0")).join("");
    }
  };
  const _0x48bdb0 = (_0x6995b4, _0x43a5d) => {
    const _0x5989d8 = "e82ckenh8dichen8";
    const _0x523358 = typeof _0x43a5d === "object" ? JSON.stringify(_0x43a5d) : _0x43a5d;
    const _0xd91132 = _0xd89880("nobody" + _0x6995b4 + "use" + _0x523358 + "md5forencrypt");
    const _0x164111 = _0x6995b4 + "-36cd479b6b5-" + _0x523358 + "-36cd479b6b5-" + _0xd91132;
    return {
      params: _0x5e16f3(_0x29cbf3(_0x164111, _0x5989d8, "", "aes-128-ecb")).toUpperCase()
    };
  };
  const _0xe2f6b3 = _0x382f15 => Object.keys(_0x382f15).map(_0x53122d => encodeURIComponent(_0x53122d) + "=" + encodeURIComponent(_0x382f15[_0x53122d])).join("&");
  const _0x371968 = (_0xfd7233, _0xc7efbe) => {
    const _0xb64aba = [];
    for (const _0x655521 of _0xc7efbe) {
      let _0x14ccf1 = _0xfd7233;
      for (const _0x1459e7 of _0x655521) {
        if (_0x14ccf1 == null) {
          _0x14ccf1 = undefined;
          break;
        }
        _0x14ccf1 = _0x14ccf1[_0x1459e7];
      }
      if (Array.isArray(_0x14ccf1)) {
        _0xb64aba.push(..._0x14ccf1);
      } else if (_0x14ccf1 != null) {
        _0xb64aba.push(_0x14ccf1);
      }
    }
    for (const _0x1a39b7 of _0xb64aba) {
      if (typeof _0x1a39b7 !== "string") {
        continue;
      }
      if (_0x1a39b7.startsWith("http://") || _0x1a39b7.startsWith("https://")) {
        return _0x1a39b7;
      }
      if (_0x1a39b7.startsWith("//")) {
        return "https:" + _0x1a39b7;
      }
    }
    return "";
  };
  const _0x3a2e6e = _0x4f5f05 => {
    if (!_0x4f5f05) {
      return "";
    }
    const _0x3bc76c = String(_0x4f5f05).replace(/\\?u0026/gi, "&").replace(/\\&/g, "&").replace(/\$/g, "&");
    const _0x455e6b = _0x3bc76c.indexOf("?");
    if (_0x455e6b > 0) {
      return _0x3bc76c.substring(0, _0x455e6b);
    } else {
      return _0x3bc76c;
    }
  };
  const _0xf5557e = _0x1c92c0 => {
    const _0x2bdad1 = {
      "128k": "standard",
      "192k": "standard",
      "320k": "exhigh",
      flac: "lossless",
      flac24bit: "lossless",
      hires: "lossless",
      atmos: "lossless",
      atmos_plus: "lossless",
      master: "lossless"
    };
    return _0x2bdad1[_0x1c92c0] || "standard";
  };
  const _0x362079 = function () {
    const _0x250459 = "0123456789abcdef".split("");
    function _0x91dbff() {
      this.blocks = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
      this.h0 = 1779033703;
      this.h1 = 3144134277;
      this.h2 = 1013904242;
      this.h3 = 2773480762;
      this.h4 = 1359893119;
      this.h5 = 2600822924;
      this.h6 = 528734635;
      this.h7 = 1541459225;
      this.block = this.start = this.bytes = this.hBytes = 0;
      this.finalized = this.hashed = false;
      this.first = true;
    }
    _0x91dbff.prototype.update = function (_0x55da16) {
      if (this.finalized) {
        return;
      }
      const _0x331826 = typeof _0x55da16 !== "string";
      const _0x37a80b = this.blocks;
      for (let _0x2aea25 = 0; _0x2aea25 < _0x55da16.length; _0x2aea25++) {
        if (this.hashed) {
          this.hashed = false;
          _0x37a80b[0] = this.block;
          _0x37a80b[16] = _0x37a80b[1] = _0x37a80b[2] = _0x37a80b[3] = _0x37a80b[4] = _0x37a80b[5] = _0x37a80b[6] = _0x37a80b[7] = _0x37a80b[8] = _0x37a80b[9] = _0x37a80b[10] = _0x37a80b[11] = _0x37a80b[12] = _0x37a80b[13] = _0x37a80b[14] = _0x37a80b[15] = 0;
        }
        const _0x1bfa65 = _0x331826 ? _0x55da16[_0x2aea25] : _0x55da16.charCodeAt(_0x2aea25);
        _0x37a80b[this.start >> 2] |= _0x1bfa65 << 24 - this.start % 4 * 8;
        this.start++;
        if (this.start === 64) {
          this.block = _0x37a80b[16];
          this.start = 0;
          this.hash();
          this.hashed = true;
        }
      }
      this.bytes += _0x55da16.length;
      if (this.bytes > 4294967295) {
        this.hBytes += this.bytes / 4294967296 << 0;
        this.bytes = this.bytes % 4294967296;
      }
      return this;
    };
    _0x91dbff.prototype.finalize = function () {
      if (this.finalized) {
        return;
      }
      this.finalized = true;
      const _0x4455df = this.blocks;
      let _0x54b3a9 = this.start;
      _0x4455df[16] = this.block;
      _0x4455df[_0x54b3a9 >> 2] |= 128 << 24 - _0x54b3a9 % 4 * 8;
      this.block = _0x4455df[16];
      if (_0x54b3a9 >= 56) {
        if (!this.hashed) {
          this.hash();
        }
        _0x4455df[0] = this.block;
        _0x4455df[16] = _0x4455df[1] = _0x4455df[2] = _0x4455df[3] = _0x4455df[4] = _0x4455df[5] = _0x4455df[6] = _0x4455df[7] = _0x4455df[8] = _0x4455df[9] = _0x4455df[10] = _0x4455df[11] = _0x4455df[12] = _0x4455df[13] = _0x4455df[14] = _0x4455df[15] = 0;
      }
      _0x4455df[14] = this.hBytes << 3 | this.bytes >>> 29;
      _0x4455df[15] = this.bytes << 3;
      this.hash();
    };
    _0x91dbff.prototype.hash = function () {
      const _0x547850 = [1116352408, 1899447441, 3049323471, 3921009573, 961987163, 1508970993, 2453635748, 2870763221, 3624381080, 310598401, 607225278, 1426881987, 1925078388, 2162078206, 2614888103, 3248222580, 3835390401, 4022224774, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 2554220882, 2821834349, 2952996808, 3210313671, 3336571891, 3584528711, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2177026350, 2456956037, 2730485921, 2820302411, 3259730800, 3345764771, 3516065817, 3600352804, 4094571909, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2227730452, 2361852424, 2428436474, 2756734187, 3204031479, 3329325298];
      let _0xb857aa = this.h0;
      let _0x3f284f = this.h1;
      let _0x5c82cd = this.h2;
      let _0x58afe5 = this.h3;
      let _0x358bc0 = this.h4;
      let _0x44a484 = this.h5;
      let _0x172a28 = this.h6;
      let _0x11562a = this.h7;
      const _0xb9768 = this.blocks;
      for (let _0x2c63c1 = 0; _0x2c63c1 < 64; _0x2c63c1++) {
        if (_0x2c63c1 >= 16) {
          const _0x29b7fe = _0xb9768[_0x2c63c1 - 15];
          const _0x52246a = _0xb9768[_0x2c63c1 - 2];
          const _0x55a593 = (_0x29b7fe >>> 7 | _0x29b7fe << 25) ^ (_0x29b7fe >>> 18 | _0x29b7fe << 14) ^ _0x29b7fe >>> 3;
          const _0xa26189 = (_0x52246a >>> 17 | _0x52246a << 15) ^ (_0x52246a >>> 19 | _0x52246a << 13) ^ _0x52246a >>> 10;
          _0xb9768[_0x2c63c1] = _0xb9768[_0x2c63c1 - 16] + _0x55a593 + _0xb9768[_0x2c63c1 - 7] + _0xa26189;
        }
        const _0x513147 = (_0x358bc0 >>> 6 | _0x358bc0 << 26) ^ (_0x358bc0 >>> 11 | _0x358bc0 << 21) ^ (_0x358bc0 >>> 25 | _0x358bc0 << 7);
        const _0x44cb74 = _0x358bc0 & _0x44a484 ^ ~_0x358bc0 & _0x172a28;
        const _0x3ed55e = _0x11562a + _0x513147 + _0x44cb74 + _0x547850[_0x2c63c1] + (_0xb9768[_0x2c63c1] >>> 0);
        const _0xa17038 = (_0xb857aa >>> 2 | _0xb857aa << 30) ^ (_0xb857aa >>> 13 | _0xb857aa << 19) ^ (_0xb857aa >>> 22 | _0xb857aa << 10);
        const _0x240d83 = _0xb857aa & _0x3f284f ^ _0xb857aa & _0x5c82cd ^ _0x3f284f & _0x5c82cd;
        const _0x194c9a = _0xa17038 + _0x240d83;
        _0x11562a = _0x172a28;
        _0x172a28 = _0x44a484;
        _0x44a484 = _0x358bc0;
        _0x358bc0 = _0x58afe5 + _0x3ed55e >>> 0;
        _0x58afe5 = _0x5c82cd;
        _0x5c82cd = _0x3f284f;
        _0x3f284f = _0xb857aa;
        _0xb857aa = _0x3ed55e + _0x194c9a >>> 0;
      }
      this.h0 = this.h0 + _0xb857aa >>> 0;
      this.h1 = this.h1 + _0x3f284f >>> 0;
      this.h2 = this.h2 + _0x5c82cd >>> 0;
      this.h3 = this.h3 + _0x58afe5 >>> 0;
      this.h4 = this.h4 + _0x358bc0 >>> 0;
      this.h5 = this.h5 + _0x44a484 >>> 0;
      this.h6 = this.h6 + _0x172a28 >>> 0;
      this.h7 = this.h7 + _0x11562a >>> 0;
    };
    _0x91dbff.prototype.hex = function () {
      this.finalize();
      const {
        h0: _0x2ba232,
        h1: _0x1f631c,
        h2: _0xa8bc7,
        h3: _0xe6ed75,
        h4: _0x1fa6e2,
        h5: _0x105086,
        h6: _0x4f910e,
        h7: _0x8d226d
      } = this;
      return [_0x2ba232, _0x1f631c, _0xa8bc7, _0xe6ed75, _0x1fa6e2, _0x105086, _0x4f910e, _0x8d226d].map(_0x56c8b1 => _0x250459[_0x56c8b1 >> 28 & 15] + _0x250459[_0x56c8b1 >> 24 & 15] + _0x250459[_0x56c8b1 >> 20 & 15] + _0x250459[_0x56c8b1 >> 16 & 15] + _0x250459[_0x56c8b1 >> 12 & 15] + _0x250459[_0x56c8b1 >> 8 & 15] + _0x250459[_0x56c8b1 >> 4 & 15] + _0x250459[_0x56c8b1 & 15]).join("");
    };
    return function (_0x2e1fe2) {
      return new _0x91dbff().update(_0x2e1fe2).hex();
    };
  }();
  const _0x43e228 = "JaJ?a7Nwk_Fgj?2o:znAkst";
  const _0x2b3031 = "1888f9865338afe6d5534b35171c61a4";
  const _0x3d9713 = "https://103.79.184.97";
  const _0x43c46e = "6C1F-53W0-GRKI-EVFG";
  const _0x18abb3 = (_0x1a7099, _0x5f57f3) => {
    if (!_0x1a7099) {
      return {};
    }
    const _0xd657e2 = {};
    const _0x1b5e3a = _0x1a7099.songmid || _0x1a7099.songId || _0x1a7099.id || _0x1a7099.hash || _0x1a7099.rid || _0x1a7099.musicId || _0x1a7099.copyrightId || _0x1a7099.songid || "";
    if (_0x1b5e3a) {
      _0xd657e2.songId = _0x1b5e3a;
    }
    if (_0x1a7099.songmid) {
      _0xd657e2.songmid = _0x1a7099.songmid;
    }
    if (_0x1a7099.hash) {
      _0xd657e2.hash = _0x1a7099.hash;
    }
    const _0xf94b97 = ["albumAudioId", "strMediaMid", "mediaMid", "copyrightId", "rid", "musicId", "albumId", "albumName", "albumMid", "songname", "songName", "name", "singer", "singers", "artist"];
    for (const _0x32629d of _0xf94b97) {
      if (_0x1a7099[_0x32629d] !== undefined && _0x1a7099[_0x32629d] !== null && _0x1a7099[_0x32629d] !== "") {
        _0xd657e2[_0x32629d] = _0x1a7099[_0x32629d];
      }
      if (_0x1a7099.meta && _0x1a7099.meta[_0x32629d] !== undefined && _0x1a7099.meta[_0x32629d] !== null && _0x1a7099.meta[_0x32629d] !== "") {
        _0xd657e2[_0x32629d] = _0x1a7099.meta[_0x32629d];
      }
    }
    _0xd657e2.platform = _0x5f57f3;
    _0xd657e2.source = _0x5f57f3;
    return _0xd657e2;
  };
  const _0x3357f3 = {
    tx: {
      "128k": "128k",
      "320k": "320k",
      flac: "flac",
      flac24bit: "flac24bit",
      hires: "flac24bit",
      atmos: "flac24bit",
      atmos_plus: "flac24bit",
      master: "flac24bit"
    },
    kg: {
      "128k": "128k",
      "320k": "320k",
      flac: "flac",
      flac24bit: "flac24bit",
      hires: "flac24bit",
      atmos: "flac24bit",
      atmos_plus: "flac24bit",
      master: "flac24bit"
    },
    wy: {
      "128k": "128k",
      "320k": "320k",
      flac: "flac",
      flac24bit: "flac24bit",
      hires: "flac24bit",
      atmos: "flac24bit",
      master: "flac24bit"
    },
    kw: {
      "128k": "128k",
      "320k": "320k",
      flac: "flac",
      flac24bit: "flac24bit"
    },
    mg: {
      "128k": "128k",
      "320k": "320k"
    }
  };
  const _0x3fbd24 = async (_0x3bf22d, _0xbc86d7, _0x58482c, _0x21d358) => {
    const _0x2ae192 = _0x18abb3(_0x21d358, _0x3bf22d);
    if (!_0x2ae192.songId && _0xbc86d7) {
      _0x2ae192.songId = _0xbc86d7;
    }
    if (_0x58482c) {
      const _0x1a9e37 = _0x3357f3[_0x3bf22d];
      _0x2ae192.quality = _0x1a9e37 && _0x1a9e37[_0x58482c] ? _0x1a9e37[_0x58482c] : _0x58482c;
    }
    if (_0x43c46e) {
      _0x2ae192.key = _0x43c46e;
    }
    const _0x59a20b = Object.entries(_0x2ae192).filter(([, _0x454e33]) => _0x454e33 !== undefined && _0x454e33 !== null && _0x454e33 !== "").map(([_0x519757, _0x27819c]) => _0x519757 + "=" + encodeURIComponent(String(_0x27819c))).join("&");
    const _0x370163 = _0x3d9713 + "/api/music/url" + (_0x59a20b ? "?" + _0x59a20b : "");
    const _0x4f2c63 = await _0x5802c6(_0x370163, {
      method: "GET",
      timeout: 10000,
      headers: {
        "User-Agent": "Mozilla/5.0",
        Accept: "application/json"
      }
    });
    const _0x332d29 = _0x4f2c63.body;
    if (!_0x332d29 || typeof _0x332d29 !== "object") {
      throw new Error("HYWmusic: 空响应");
    }
    if (_0x332d29.code === 200) {
      if (_0x332d29.url) {
        return _0x332d29.url;
      }
      if (_0x332d29.data && _0x332d29.data.url) {
        return _0x332d29.data.url;
      }
      if (typeof _0x332d29.data === "string" && _0x332d29.data.startsWith("http")) {
        return _0x332d29.data;
      }
    }
    if (_0x332d29.code === 401 || _0x332d29.code === 403) {
      throw new Error("HYWmusic: 鉴权失败");
    }
    if (_0x332d29.code === 429) {
      throw new Error("HYWmusic: 请求过速");
    }
    throw new Error("HYWmusic: " + (_0x332d29.message || _0x332d29.msg || "code=" + _0x332d29.code));
  };
  const _0x420659 = _0x206c7a => {
    if (!_0x206c7a) {
      return "0";
    }
    const _0x3e51f4 = /(?:^|;\s*)uin=o?(\d+)/.exec(_0x206c7a);
    if (_0x3e51f4) {
      return _0x3e51f4[1];
    } else {
      return "0";
    }
  };
  const _0x1bc471 = {
    "128k": {
      s: "M500",
      e: ".mp3"
    },
    "320k": {
      s: "M800",
      e: ".mp3"
    },
    flac: {
      s: "F000",
      e: ".flac"
    },
    flac24bit: {
      s: "Q000",
      e: ".flac"
    },
    hires: {
      s: "Q000",
      e: ".flac"
    },
    atmos: {
      s: "Q001",
      e: ".flac"
    },
    atmos_plus: {
      s: "Q003",
      e: ".flac"
    },
    master: {
      s: "AI00",
      e: ".flac"
    }
  };
  const _0xc92a6a = {
    "128k": "standard",
    "320k": "exhigh",
    flac: "lossless",
    flac24bit: "hires",
    hires: "hires",
    atmos: "sky",
    master: "jymaster"
  };
  const _0x1e3c11 = {
    "128k": "128k",
    "192k": "128k",
    "320k": "320k",
    flac: "lossless",
    flac24bit: "lossless"
  };
  const _0x16ad60 = {
    "128k": "standard",
    "192k": "standard",
    "320k": "exhigh",
    flac: "lossless",
    flac24bit: "hires",
    hires: "hires",
    atmos: "atmos",
    atmos_plus: "atmos",
    master: "clear"
  };
  const _0x41fa4b = {
    "128k": "128k",
    "192k": "128k",
    "320k": "320k",
    flac: "flac",
    flac24bit: "flac",
    hires: "hires",
    atmos: "atmos",
    atmos_plus: "atmos_plus",
    master: "master"
  };
  const _0x30023e = {
    "128k": 6,
    "320k": 8,
    flac: 10,
    flac24bit: 10,
    hires: 11,
    atmos: 13,
    atmos_plus: 16,
    master: 14
  };
  const _0x162ca6 = 1200000;
  const _0x4065f3 = 500;
  const _0x5b8311 = 3;
  const _0x4d125a = 1000;
  const _0x106695 = 1500;
  const _0x32fd03 = false;
  const _0x304d65 = (..._0x25e219) => {
    if (_0x32fd03) {
      console.log("[星澜-DEBUG]", ..._0x25e219);
    }
  };
  const _0x3e4ad7 = _0x2645e8 => {
    const _0x334e65 = new Uint8Array(_0x2645e8.length);
    for (let _0x4f0e9b = 0; _0x4f0e9b < _0x2645e8.length; _0x4f0e9b++) {
      _0x334e65[_0x4f0e9b] = _0x2645e8[_0x4f0e9b];
    }
    return _0x334e65;
  };
  const _0x2e78c3 = _0x5774dd => {
    const _0x38dd29 = [];
    for (let _0x5e4470 = 0; _0x5e4470 < _0x5774dd.length; _0x5e4470++) {
      let _0x957b68 = _0x5774dd.charCodeAt(_0x5e4470);
      if (_0x957b68 >= 55296 && _0x957b68 <= 56319 && _0x5e4470 + 1 < _0x5774dd.length) {
        const _0x2155da = _0x5774dd.charCodeAt(_0x5e4470 + 1);
        if (_0x2155da >= 56320 && _0x2155da <= 57343) {
          _0x957b68 = 65536 + (_0x957b68 - 55296 << 10) + (_0x2155da - 56320);
          _0x5e4470++;
        }
      }
      if (_0x957b68 < 128) {
        _0x38dd29.push(_0x957b68);
      } else if (_0x957b68 < 2048) {
        _0x38dd29.push(_0x957b68 >> 6 | 192, _0x957b68 & 63 | 128);
      } else if (_0x957b68 < 65536) {
        _0x38dd29.push(_0x957b68 >> 12 | 224, _0x957b68 >> 6 & 63 | 128, _0x957b68 & 63 | 128);
      } else {
        _0x38dd29.push(_0x957b68 >> 18 | 240, _0x957b68 >> 12 & 63 | 128, _0x957b68 >> 6 & 63 | 128, _0x957b68 & 63 | 128);
      }
    }
    return _0x3e4ad7(_0x38dd29);
  };
  const _0x43a261 = _0x5a2317 => {
    const _0x223869 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
    let _0xf563f6 = "";
    for (let _0x29891f = 0; _0x29891f < _0x5a2317.length; _0x29891f += 3) {
      const _0x482319 = _0x5a2317[_0x29891f];
      const _0x4e9cf3 = _0x29891f + 1 < _0x5a2317.length ? _0x5a2317[_0x29891f + 1] : 0;
      const _0x352c94 = _0x29891f + 2 < _0x5a2317.length ? _0x5a2317[_0x29891f + 2] : 0;
      _0xf563f6 += _0x223869[_0x482319 >> 2];
      _0xf563f6 += _0x223869[(_0x482319 & 3) << 4 | _0x4e9cf3 >> 4];
      _0xf563f6 += _0x29891f + 1 < _0x5a2317.length ? _0x223869[(_0x4e9cf3 & 15) << 2 | _0x352c94 >> 6] : "=";
      _0xf563f6 += _0x29891f + 2 < _0x5a2317.length ? _0x223869[_0x352c94 & 63] : "=";
    }
    return _0xf563f6;
  };
  const _0x54aa2c = _0x176c7f => {
    const _0x439e66 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
    const _0x5a98a0 = {};
    for (let _0x130df4 = 0; _0x130df4 < _0x439e66.length; _0x130df4++) {
      _0x5a98a0[_0x439e66[_0x130df4]] = _0x130df4;
    }
    _0x176c7f = _0x176c7f.replace(/=+$/, "");
    const _0x27344e = [];
    let _0x3bc119 = 0;
    let _0xc2bd7f = 0;
    for (let _0x17212d = 0; _0x17212d < _0x176c7f.length; _0x17212d++) {
      _0x3bc119 = _0x3bc119 << 6 | _0x5a98a0[_0x176c7f[_0x17212d]];
      _0xc2bd7f += 6;
      if (_0xc2bd7f >= 8) {
        _0xc2bd7f -= 8;
        _0x27344e.push(_0x3bc119 >> _0xc2bd7f & 255);
      }
    }
    return _0x3e4ad7(_0x27344e);
  };
  const _0x337f4e = _0x4a1591 => {
    const _0x1f2186 = new Uint8Array(_0x4a1591.length / 2);
    for (let _0x3bbce7 = 0; _0x3bbce7 < _0x1f2186.length; _0x3bbce7++) {
      _0x1f2186[_0x3bbce7] = parseInt(_0x4a1591.substr(_0x3bbce7 * 2, 2), 16);
    }
    return _0x1f2186;
  };
  const _0x25db58 = _0x2f3feb => {
    const _0x366603 = [1116352408, 1899447441, 3049323471, 3921009573, 961987163, 1508970993, 2453635748, 2870763221, 3624381080, 310598401, 607225278, 1426881987, 1925078388, 2162078206, 2614888103, 3248222580, 3835390401, 4022224774, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 2554220882, 2821834349, 2952996808, 3210313671, 3336571891, 3584528711, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2177026350, 2456956037, 2730485921, 2820302411, 3259730800, 3345764771, 3516065817, 3600352804, 4094571909, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2227730452, 2361852424, 2428436474, 2756734187, 3204031479, 3329325298];
    const _0x5d2f41 = _0x2f3feb.length;
    const _0x17374a = _0x5d2f41 * 8;
    const _0x1714f9 = new Uint8Array((_0x5d2f41 + 8 >> 6 << 6) + 64);
    _0x1714f9.set(_0x2f3feb);
    _0x1714f9[_0x5d2f41] = 128;
    const _0x17c2e3 = new DataView(_0x1714f9.buffer);
    _0x17c2e3.setUint32(_0x1714f9.length - 4, _0x17374a >>> 0, false);
    _0x17c2e3.setUint32(_0x1714f9.length - 8, Math.floor(_0x17374a / 4294967296), false);
    let _0x2c06c9 = 1779033703;
    let _0x73ae9b = 3144134277;
    let _0x60848a = 1013904242;
    let _0x46adf8 = 2773480762;
    let _0x53c150 = 1359893119;
    let _0x5a2e76 = 2600822924;
    let _0x57db19 = 528734635;
    let _0x440be0 = 1541459225;
    const _0x13bf97 = new Array(64);
    const _0x1931ff = (_0xb701ad, _0x4f536f) => _0xb701ad >>> _0x4f536f | _0xb701ad << 32 - _0x4f536f;
    for (let _0x3c0678 = 0; _0x3c0678 < _0x1714f9.length; _0x3c0678 += 64) {
      for (let _0x3315c8 = 0; _0x3315c8 < 16; _0x3315c8++) {
        _0x13bf97[_0x3315c8] = _0x17c2e3.getUint32(_0x3c0678 + _0x3315c8 * 4, false);
      }
      for (let _0x1adeae = 16; _0x1adeae < 64; _0x1adeae++) {
        const _0x33e1bf = _0x1931ff(_0x13bf97[_0x1adeae - 15], 7) ^ _0x1931ff(_0x13bf97[_0x1adeae - 15], 18) ^ _0x13bf97[_0x1adeae - 15] >>> 3;
        const _0x592c28 = _0x1931ff(_0x13bf97[_0x1adeae - 2], 17) ^ _0x1931ff(_0x13bf97[_0x1adeae - 2], 19) ^ _0x13bf97[_0x1adeae - 2] >>> 10;
        _0x13bf97[_0x1adeae] = _0x13bf97[_0x1adeae - 16] + _0x33e1bf + _0x13bf97[_0x1adeae - 7] + _0x592c28 | 0;
      }
      let _0xe30300 = _0x2c06c9;
      let _0x33318b = _0x73ae9b;
      let _0x555190 = _0x60848a;
      let _0x1c87ea = _0x46adf8;
      let _0x1d4a06 = _0x53c150;
      let _0x4566df = _0x5a2e76;
      let _0xa6ba0f = _0x57db19;
      let _0x4253b1 = _0x440be0;
      for (let _0x12a76e = 0; _0x12a76e < 64; _0x12a76e++) {
        const _0x2855a9 = _0x1931ff(_0x1d4a06, 6) ^ _0x1931ff(_0x1d4a06, 11) ^ _0x1931ff(_0x1d4a06, 25);
        const _0x52d02a = _0x1d4a06 & _0x4566df ^ ~_0x1d4a06 & _0xa6ba0f;
        const _0x252963 = _0x4253b1 + _0x2855a9 + _0x52d02a + _0x366603[_0x12a76e] + _0x13bf97[_0x12a76e] | 0;
        const _0xe09866 = _0x1931ff(_0xe30300, 2) ^ _0x1931ff(_0xe30300, 13) ^ _0x1931ff(_0xe30300, 22);
        const _0x848362 = _0xe30300 & _0x33318b ^ _0xe30300 & _0x555190 ^ _0x33318b & _0x555190;
        const _0x401097 = _0xe09866 + _0x848362 | 0;
        _0x4253b1 = _0xa6ba0f;
        _0xa6ba0f = _0x4566df;
        _0x4566df = _0x1d4a06;
        _0x1d4a06 = _0x1c87ea + _0x252963 | 0;
        _0x1c87ea = _0x555190;
        _0x555190 = _0x33318b;
        _0x33318b = _0xe30300;
        _0xe30300 = _0x252963 + _0x401097 | 0;
      }
      _0x2c06c9 = _0x2c06c9 + _0xe30300 | 0;
      _0x73ae9b = _0x73ae9b + _0x33318b | 0;
      _0x60848a = _0x60848a + _0x555190 | 0;
      _0x46adf8 = _0x46adf8 + _0x1c87ea | 0;
      _0x53c150 = _0x53c150 + _0x1d4a06 | 0;
      _0x5a2e76 = _0x5a2e76 + _0x4566df | 0;
      _0x57db19 = _0x57db19 + _0xa6ba0f | 0;
      _0x440be0 = _0x440be0 + _0x4253b1 | 0;
    }
    const _0x226573 = _0x3f3f11 => ("00000000" + (_0x3f3f11 >>> 0).toString(16)).slice(-8);
    return _0x226573(_0x2c06c9) + _0x226573(_0x73ae9b) + _0x226573(_0x60848a) + _0x226573(_0x46adf8) + _0x226573(_0x53c150) + _0x226573(_0x5a2e76) + _0x226573(_0x57db19) + _0x226573(_0x440be0);
  };
  const _0x29d4d7 = (_0x15222b, _0x546475) => {
    const _0xfb4146 = _0x15222b.length > 64 ? _0x337f4e(_0x25db58(_0x15222b)) : _0x15222b;
    const _0x3b94e5 = new Uint8Array(64);
    const _0x3958e6 = new Uint8Array(64);
    for (let _0x3766f3 = 0; _0x3766f3 < 64; _0x3766f3++) {
      _0x3b94e5[_0x3766f3] = 54;
    }
    for (let _0x4de243 = 0; _0x4de243 < 64; _0x4de243++) {
      _0x3958e6[_0x4de243] = 92;
    }
    for (let _0x556b6f = 0; _0x556b6f < _0xfb4146.length; _0x556b6f++) {
      _0x3b94e5[_0x556b6f] ^= _0xfb4146[_0x556b6f];
      _0x3958e6[_0x556b6f] ^= _0xfb4146[_0x556b6f];
    }
    const _0x580d88 = new Uint8Array(_0x3b94e5.length + _0x546475.length);
    _0x580d88.set(_0x3b94e5);
    _0x580d88.set(_0x546475, _0x3b94e5.length);
    const _0x11c6e6 = new Uint8Array(_0x3958e6.length + 32);
    _0x11c6e6.set(_0x3958e6);
    _0x11c6e6.set(_0x337f4e(_0x25db58(_0x580d88)), _0x3958e6.length);
    return _0x25db58(_0x11c6e6);
  };
  const _0x47cb27 = [99, 124, 119, 123, 242, 107, 111, 197, 48, 1, 103, 43, 254, 215, 171, 118, 202, 130, 201, 125, 250, 89, 71, 240, 173, 212, 162, 175, 156, 164, 114, 192, 183, 253, 147, 38, 54, 63, 247, 204, 52, 165, 229, 241, 113, 216, 49, 21, 4, 199, 35, 195, 24, 150, 5, 154, 7, 18, 128, 226, 235, 39, 178, 117, 9, 131, 44, 26, 27, 110, 90, 160, 82, 59, 214, 179, 41, 227, 47, 132, 83, 209, 0, 237, 32, 252, 177, 91, 106, 203, 190, 57, 74, 76, 88, 207, 208, 239, 170, 251, 67, 77, 51, 133, 69, 249, 2, 127, 80, 60, 159, 168, 81, 163, 64, 143, 146, 157, 56, 245, 188, 182, 218, 33, 16, 255, 243, 210, 205, 12, 19, 236, 95, 151, 68, 23, 196, 167, 126, 61, 100, 93, 25, 115, 96, 129, 79, 220, 34, 42, 144, 136, 70, 238, 184, 20, 222, 94, 11, 219, 224, 50, 58, 10, 73, 6, 36, 92, 194, 211, 172, 98, 145, 149, 228, 121, 231, 200, 55, 109, 141, 213, 78, 169, 108, 86, 244, 234, 101, 122, 174, 8, 186, 120, 37, 46, 28, 166, 180, 198, 232, 221, 116, 31, 75, 189, 139, 138, 112, 62, 181, 102, 72, 3, 246, 14, 97, 53, 87, 185, 134, 193, 29, 158, 225, 248, 152, 17, 105, 217, 142, 148, 155, 30, 135, 233, 206, 85, 40, 223, 140, 161, 137, 13, 191, 230, 66, 104, 65, 153, 45, 15, 176, 84, 187, 22];
  const _0x3a667d = () => {
    const _0x100463 = _0x47cb27.slice();
    const _0x5454cd = [[0, 99], [82, 120], [160, 224], [27, 212]];
    for (const [_0x2c3c4f, _0x16e4eb] of _0x5454cd) {
      const _0x2f8cb7 = _0x100463[_0x2c3c4f];
      _0x100463[_0x2c3c4f] = _0x100463[_0x16e4eb];
      _0x100463[_0x16e4eb] = _0x2f8cb7;
    }
    return _0x100463;
  };
  const _0x514f7c = _0x3e4ad7([75, 114, 154, 243, 29, 136, 197, 7, 190, 52, 97, 170, 9, 85, 226, 124]);
  const _0x12e574 = _0x3e4ad7([63, 145, 109, 4, 186, 39, 204, 88, 20, 249, 139, 224, 114, 74, 214, 1]);
  const _0x82cddd = _0x3e4ad7([156, 78, 113, 178, 218, 56, 6, 245, 131, 204, 26, 71, 41, 232, 93, 191]);
  const _0x264bc4 = _0x3e4ad7([90, 31, 142, 60, 183, 146, 100, 13, 250, 72, 21, 123, 227, 201, 42, 134]);
  const _0x2cf439 = _0x39ce16 => {
    const _0x50072d = _0x2e78c3(_0x39ce16);
    const _0x2bb4f3 = 16 - _0x50072d.length % 16;
    const _0x384ae9 = _0x2bb4f3 ^ 90;
    const _0x175995 = new Uint8Array(_0x50072d.length + _0x2bb4f3);
    _0x175995.set(_0x50072d);
    for (let _0x163449 = _0x50072d.length; _0x163449 < _0x175995.length; _0x163449++) {
      _0x175995[_0x163449] = _0x384ae9;
    }
    const _0x29dd87 = _0x3a667d();
    const _0x30db4b = _0x514f7c;
    const _0x26193f = _0x12e574.slice();
    const _0x24c273 = new Uint8Array(_0x175995.length);
    for (let _0x57540a = 0; _0x57540a < _0x175995.length; _0x57540a += 16) {
      const _0x3ef0dd = new Array(16);
      for (let _0x3b2307 = 0; _0x3b2307 < 16; _0x3b2307++) {
        _0x3ef0dd[_0x3b2307] = _0x175995[_0x57540a + _0x3b2307] & 255 ^ _0x26193f[_0x3b2307];
      }
      for (let _0x398f3d = 0; _0x398f3d < 16; _0x398f3d++) {
        _0x3ef0dd[_0x398f3d] = _0x29dd87[_0x3ef0dd[_0x398f3d]];
      }
      for (let _0x2afb03 = 0; _0x2afb03 < 16; _0x2afb03++) {
        _0x3ef0dd[_0x2afb03] = _0x3ef0dd[_0x2afb03] ^ _0x30db4b[_0x2afb03];
      }
      const _0x3bd145 = new Array(16);
      for (let _0x449bb4 = 0; _0x449bb4 < 4; _0x449bb4++) {
        for (let _0x1c6fb9 = 0; _0x1c6fb9 < 4; _0x1c6fb9++) {
          _0x3bd145[_0x449bb4 * 4 + _0x1c6fb9] = _0x3ef0dd[_0x449bb4 * 4 + (_0x1c6fb9 + _0x449bb4) % 4];
        }
      }
      for (let _0x233de7 = 0; _0x233de7 < 16; _0x233de7++) {
        _0x24c273[_0x57540a + _0x233de7] = _0x3bd145[_0x233de7];
        _0x26193f[_0x233de7] = _0x3bd145[_0x233de7];
      }
    }
    return _0x43a261(_0x24c273);
  };
  const _0x13443f = _0x432617 => {
    const _0xb2d853 = _0x54aa2c(_0x432617);
    const _0x36d6c2 = _0x82cddd;
    const _0x69cff3 = new Array(256);
    for (let _0x26483f = 0; _0x26483f < 256; _0x26483f++) {
      _0x69cff3[_0x26483f] = _0x26483f;
    }
    let _0x48ed50 = 0;
    for (let _0x402486 = 0; _0x402486 < 256; _0x402486++) {
      _0x48ed50 = _0x48ed50 + _0x69cff3[_0x402486] + _0x36d6c2[_0x402486 % _0x36d6c2.length] & 255;
      const _0x545ae5 = _0x69cff3[_0x402486];
      _0x69cff3[_0x402486] = _0x69cff3[_0x48ed50];
      _0x69cff3[_0x48ed50] = _0x545ae5;
    }
    const _0x4ab36f = new Uint8Array(_0xb2d853.length);
    let _0x50e5c9 = 0;
    _0x48ed50 = 0;
    for (let _0x4424b4 = 0; _0x4424b4 < _0xb2d853.length; _0x4424b4++) {
      _0x50e5c9 = _0x50e5c9 + 1 & 255;
      _0x48ed50 = _0x48ed50 + _0x69cff3[_0x50e5c9] & 255;
      const _0x2b4a81 = _0x69cff3[_0x50e5c9];
      _0x69cff3[_0x50e5c9] = _0x69cff3[_0x48ed50];
      _0x69cff3[_0x48ed50] = _0x2b4a81;
      _0x4ab36f[_0x4424b4] = _0xb2d853[_0x4424b4] ^ _0x69cff3[_0x69cff3[_0x50e5c9] + _0x69cff3[_0x48ed50] & 255];
    }
    let _0x2c51f1 = "";
    for (let _0x10e2f5 = 0; _0x10e2f5 < _0x4ab36f.length;) {
      const _0x1797dd = _0x4ab36f[_0x10e2f5];
      if (_0x1797dd < 128) {
        _0x2c51f1 += String.fromCharCode(_0x1797dd);
        _0x10e2f5++;
      } else if (_0x1797dd >= 192 && _0x1797dd < 224) {
        _0x2c51f1 += String.fromCharCode((_0x1797dd & 31) << 6 | _0x4ab36f[_0x10e2f5 + 1] & 63);
        _0x10e2f5 += 2;
      } else if (_0x1797dd >= 224 && _0x1797dd < 240) {
        _0x2c51f1 += String.fromCharCode((_0x1797dd & 15) << 12 | (_0x4ab36f[_0x10e2f5 + 1] & 63) << 6 | _0x4ab36f[_0x10e2f5 + 2] & 63);
        _0x10e2f5 += 3;
      } else {
        const _0x4eb81b = (_0x1797dd & 7) << 18 | (_0x4ab36f[_0x10e2f5 + 1] & 63) << 12 | (_0x4ab36f[_0x10e2f5 + 2] & 63) << 6 | _0x4ab36f[_0x10e2f5 + 3] & 63;
        _0x2c51f1 += String.fromCharCode(55296 + (_0x4eb81b - 65536 >> 10), 56320 + (_0x4eb81b - 65536 & 1023));
        _0x10e2f5 += 4;
      }
    }
    return _0x2c51f1;
  };
  const _0x2263fa = ["https://musicserver.haitangw.cc/v1/", "https://qt.haitangw.net/v1/"];
  const _0x5276fa = "Mozilla/5.0 (Android 13; Mobile) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36";
  const _0xcd33e4 = () => {
    const _0x41eba3 = "abcdefghijklmnopqrstuvwxyz0123456789";
    let _0x2ee9e7 = "";
    for (let _0x3fbf37 = 0; _0x3fbf37 < 10; _0x3fbf37++) {
      _0x2ee9e7 += _0x41eba3[Math.floor(Math.random() * _0x41eba3.length)];
    }
    return "qm-muwat0on-" + _0x2ee9e7;
  };
  const _0x418608 = {
    "128k": "standard",
    "320k": "exhigh",
    flac: "lossless",
    flac24bit: "hires",
    hires: "hires",
    atmos: "hires",
    atmos_plus: "sur",
    master: "jymaster"
  };
  const _0x4f2f64 = async (_0x3cd621, _0x710e69, _0x409613) => {
    const _0x548c3c = [];
    for (const _0x3e32cc of _0x2263fa) {
      try {
        const _0x185708 = await _0x5802c6(_0x3e32cc + "music/resolve-url", {
          method: "POST",
          timeout: 10000,
          headers: {
            "Content-Type": "application/json",
            "User-Agent": _0x5276fa,
            "x-request-id": _0xcd33e4()
          },
          body: {
            source: _0x3cd621,
            rid: String(_0x710e69),
            level: _0x409613
          }
        });
        const _0x1fffc0 = _0x185708.body;
        if (_0x1fffc0 && _0x1fffc0.data && _0x1fffc0.data.url) {
          return _0x1fffc0.data.url;
        }
        _0x548c3c.push(_0x3e32cc + " -> " + (_0x1fffc0 && (_0x1fffc0.message || _0x1fffc0.msg) || "HTTP " + _0x185708.statusCode));
      } catch (_0x12199c) {
        _0x548c3c.push(_0x3e32cc + " -> " + _0x12199c.message);
      }
    }
    throw new Error(_0x548c3c.join(" | ") || "无可用播放链接");
  };
  const _0x2cf314 = "标清高清/MP3_128_16_Stero";
  const _0x1d3587 = {
    "128k": {
      dir: _0x2cf314,
      ext: ".mp3"
    },
    "320k": {
      dir: "标清高清/MP3_320_16_Stero",
      ext: ".mp3"
    },
    flac: {
      dir: "歌曲下载/flac",
      ext: ".flac"
    },
    flac24bit: {
      dir: "歌曲下载/flac_24bit",
      ext: ".flac"
    },
    hires: {
      dir: "歌曲下载/flac_24bit",
      ext: ".flac"
    },
    atmos: {
      dir: "歌曲下载/wav_3d",
      ext: ".wav"
    },
    master: {
      dir: "歌曲下载/wav_32bit",
      ext: ".wav"
    }
  };
  const _0x541898 = (_0x5662e8, _0x5dc8ee) => {
    if (typeof _0x5662e8 !== "string" || !_0x5662e8) {
      return _0x5662e8;
    }
    const _0x34f210 = _0x1d3587[_0x5dc8ee];
    if (!_0x34f210) {
      return _0x5662e8;
    }
    try {
      let _0x293cf2 = decodeURIComponent(_0x5662e8).split("?")[0];
      const _0x43c65a = _0x293cf2;
      _0x293cf2 = _0x293cf2.replace(_0x2cf314, _0x34f210.dir);
      _0x293cf2 = _0x293cf2.replace(/\.mp3$/, _0x34f210.ext);
      if (_0x293cf2 === _0x43c65a && _0x5dc8ee !== "128k") {
        console.log("[mg] 云记咪咕: 链接未命中音质路径，返回原始链接（可能仍为 128k）");
      }
      return encodeURI(_0x293cf2);
    } catch (_0x4de60d) {
      _0x304d65("[mg] URL 重写失败，返回原始链接", _0x4de60d.message);
      return _0x5662e8;
    }
  };
  const _0x51cd3b = {
    master: ["master", "flac", "320k", "128k"],
    atmos: ["atmos", "flac", "320k", "128k"],
    hires: ["hires", "flac", "320k", "128k"],
    flac24bit: ["flac24bit", "flac", "320k", "128k"],
    flac: ["flac", "320k", "128k"],
    "320k": ["320k", "128k"],
    "128k": ["128k"]
  };
  const _0x4db51b = async _0x39a271 => {
    try {
      const _0x54704a = await _0x5802c6(_0x39a271, {
        method: "HEAD",
        timeout: 5000,
        headers: {
          "User-Agent": "Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36"
        }
      });
      return _0x54704a.statusCode >= 200 && _0x54704a.statusCode < 400;
    } catch (_0x4b3d49) {
      return true;
    }
  };
  const _0x4d52cf = async (_0x2f4613, _0x1650ff) => {
    if (typeof _0x2f4613 !== "string" || !_0x2f4613) {
      return _0x2f4613;
    }
    const _0x88fb85 = _0x51cd3b[_0x1650ff] || [_0x1650ff];
    let _0x2cb477 = _0x2f4613;
    for (let _0x49091a = 0; _0x49091a < _0x88fb85.length; _0x49091a++) {
      const _0x3a67b0 = _0x541898(_0x2f4613, _0x88fb85[_0x49091a]);
      if (!_0x3a67b0) {
        continue;
      }
      if (_0x3a67b0 === _0x2cb477 && _0x49091a > 0) {
        continue;
      }
      _0x2cb477 = _0x3a67b0;
      if (_0x3a67b0 === _0x2f4613) {
        return _0x3a67b0;
      }
      if (_0x49091a === _0x88fb85.length - 1) {
        return _0x3a67b0;
      }
      if (await _0x4db51b(_0x3a67b0)) {
        return _0x3a67b0;
      }
      _0x304d65("[mg] 档位不可用，降级重试:", _0x88fb85[_0x49091a], "->", _0x88fb85[_0x49091a + 1]);
    }
    return _0x2cb477;
  };
  const _0x434e40 = "music.gdstudio.xyz";
  const _0x5b927a = "20260510";
  const _0x5dd9fb = async _0x356682 => {
    const _0x1d5bb9 = await _0x5802c6(_0x743c62("cookn5**") + _0x434e40 + "/time", {
      method: "GET",
      timeout: 10000
    });
    const _0x5bcf5f = String(Number(_0x1d5bb9.body) || Date.now()).slice(0, 9);
    const _0x5ccc9f = _0x434e40 + "|" + _0x5b927a + "|" + _0x5bcf5f + "|" + _0x356682;
    return _0xd89880(_0x5ccc9f).slice(-8).toUpperCase();
  };
  const _0x3f779e = async (_0x15af35, _0x2753c6) => {
    const _0x213ab8 = await _0x5dd9fb(_0x2753c6);
    _0x15af35.s = _0x213ab8;
    const _0x19f0c5 = _0xe2f6b3(_0x15af35);
    const _0x186e26 = await _0x5802c6(_0x743c62("cookn5**") + _0x434e40 + "/api.php", {
      method: "POST",
      timeout: 15000,
      headers: {
        "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
        Origin: _0x743c62("cookn5**") + _0x434e40,
        Referer: _0x743c62("cookn5**") + _0x434e40 + "/",
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
        "X-Requested-With": "XMLHttpRequest"
      },
      body: _0x19f0c5
    });
    return _0x186e26.body;
  };
  const _0x431416 = async (_0x1ed864, _0x269af2, _0x3aa119) => {
    const _0x8d8fe1 = _0x3aa119?.songmid || _0x3aa119?.strMediaMid || _0x3aa119?.mediaMid || _0x1ed864;
    if (!_0x8d8fe1) {
      throw new Error("ygking: 缺少 mid");
    }
    const _0x5ce6d0 = {
      "128k": "128",
      "192k": "320",
      "320k": "320",
      flac: "flac",
      flac24bit: "hires",
      hires: "hires",
      master: "master",
      atmos: "master",
      atmos_plus: "master"
    };
    const _0x2ecb3c = _0x5ce6d0[_0x269af2] || "320";
    const _0x161f39 = _0x743c62("cookn5**\\kd)tbfdib)^i*\\kd*njib*pmg:hd_8") + encodeURIComponent(_0x8d8fe1) + _0x743c62("!lp\\gdot8") + _0x2ecb3c;
    const _0x54b9d2 = await _0x5802c6(_0x161f39, {
      method: "GET",
      timeout: 8000
    });
    const _0x3311c7 = _0x54b9d2.body;
    if (_0x3311c7?.code === 0 && _0x3311c7?.data?.[_0x8d8fe1]) {
      return _0x3311c7.data[_0x8d8fe1];
    }
    throw new Error("ygking 失败");
  };
  const _0x342bdc = async (_0x52aa39, _0x56365b, _0x59e921) => {
    const _0x2ddd1f = _0x59e921?.songId || _0x59e921?.id || _0x52aa39;
    const _0x3fa989 = _0x59e921?.songName || _0x59e921?.name || "";
    const _0x4af08f = _0x59e921?.singer || "";
    const _0x1ff642 = {
      "128k": "128k",
      "192k": "320k",
      "320k": "320k",
      flac: "flac",
      flac24bit: "hires",
      hires: "hires",
      master: "jymaster",
      atmos: "jymaster",
      atmos_plus: "jymaster"
    };
    const _0x4fe1ed = _0x1ff642[_0x56365b] || "320k";
    const _0x580584 = "canxiang_token_2026";
    const _0x5304d1 = {
      token: _0x580584,
      type: _0x4fe1ed
    };
    if (_0x2ddd1f) {
      _0x5304d1.id = String(_0x2ddd1f);
    } else if (_0x3fa989) {
      _0x5304d1.msg = _0x3fa989 + (_0x4af08f ? " " + _0x4af08f : "");
      _0x5304d1.n = 1;
    } else {
      throw new Error("残像: 缺少 id 或歌名");
    }
    const _0x5ec5ee = Object.keys(_0x5304d1).map(_0x185daf => _0x185daf + "=" + encodeURIComponent(_0x5304d1[_0x185daf])).join("&");
    const _0x3e99a7 = _0x743c62("cookn5**\\kd)^\\isd\\ib)^i*\\kd*rtthpnd^:") + _0x5ec5ee;
    const _0x55c69f = await _0x5802c6(_0x3e99a7, {
      method: "GET",
      timeout: 8000
    });
    const _0x2c1c63 = _0x55c69f.body;
    if (_0x2c1c63?.code === 200 && _0x2c1c63?.data?.url) {
      return _0x2c1c63.data.url;
    }
    throw new Error("残像 失败");
  };
  const _0x33031c = async (_0x5cff24, _0x3b8621, _0x5441f7, _0x51d991) => {
    const _0x36b728 = {
      kw: "kw",
      kg: "kg",
      mg: "migu"
    };
    const _0x3031c6 = _0x36b728[_0x5cff24];
    if (!_0x3031c6) {
      throw new Error("星海聚合: 不支持平台 " + _0x5cff24);
    }
    const _0x4716d9 = _0x5cff24 === "kg" ? _0x51d991?.hash || _0x3b8621 : _0x51d991?.songmid || _0x51d991?.rid || _0x3b8621;
    if (!_0x4716d9) {
      throw new Error("星海聚合: 缺少 id");
    }
    const _0x144fef = _0x51d991?.name || _0x51d991?.songName || "";
    const _0x298d44 = _0x51d991?.singer || "";
    const _0x32ab54 = {
      "128k": "128kmp3",
      "192k": "320kmp3",
      "320k": "320kmp3",
      flac: "flac",
      flac24bit: "hires",
      hires: "hires",
      master: "flac",
      atmos: "flac",
      atmos_plus: "flac"
    };
    const _0x37805b = _0x32ab54[_0x5441f7] || "320kmp3";
    const _0x1f1bf8 = _0x743c62("cookn5**\\kd)sdibc\\d)^jh*gs*\\kd*:njpm^`8") + _0x3031c6 + _0x743c62("!i\\h`8") + encodeURIComponent(_0x144fef + " " + _0x298d44) + _0x743c62("!njibhd_8") + encodeURIComponent(_0x4716d9) + _0x743c62("!lp\\gdot8") + _0x37805b;
    const _0x4683b8 = await _0x5802c6(_0x1f1bf8, {
      method: "GET",
      timeout: 8000
    });
    const _0x4b9fe4 = _0x4683b8.body;
    if (_0x4b9fe4?.code === 200 && _0x4b9fe4?.url) {
      return _0x4b9fe4.url;
    }
    throw new Error("星海聚合 失败");
  };
  const _0x1a0895 = (_0x2ce8aa, _0x545455, _0x4e88ab) => _0x33031c("kw", _0x2ce8aa, _0x545455, _0x4e88ab);
  const _0x25e473 = (_0x7e1a13, _0x192b63, _0x369a03) => _0x33031c("kg", _0x7e1a13, _0x192b63, _0x369a03);
  const _0x5654e5 = (_0x494cea, _0x3952b6, _0x5daf79) => _0x33031c("mg", _0x494cea, _0x3952b6, _0x5daf79);
  const _0x9ec94d = async (_0x55f6c3, _0x35e4a4, _0x1515bc) => {
    const _0x15f70d = _0x1515bc?.rid || _0x1515bc?.songmid || _0x55f6c3;
    if (!_0x15f70d) {
      throw new Error("yunmge: 缺少 id");
    }
    const _0x4546dc = {
      "128k": 128,
      "192k": 192,
      "320k": 320,
      flac: 2000,
      flac24bit: 2000,
      hires: 4000,
      master: 4000
    };
    const _0xba70c6 = _0x4546dc[_0x35e4a4] || 320;
    const _0x1f06c8 = _0x743c62("cookn5**\\kd)tpihb`)^jh*fprj:f`t8tpihb`Zf`t!ojf`i8tpihb`Zojf`i!d_8") + encodeURIComponent(_0x15f70d);
    const _0x194702 = await _0x5802c6(_0x1f06c8, {
      method: "GET",
      timeout: 8000
    });
    const _0x1d7153 = _0x194702.body;
    if (_0x1d7153?.code === 200 && _0x1d7153?.data?.all_bitrates) {
      const _0x52a2b6 = _0x1d7153.data.all_bitrates;
      for (const _0x102636 of [4000, 2000, 320, 192, 128]) {
        if (_0x102636 < _0xba70c6) {
          continue;
        }
        const _0x253c03 = _0x52a2b6.find(_0xf6f343 => _0xf6f343.bitrate === _0x102636 || String(_0xf6f343.bitrate) === String(_0x102636));
        if (_0x253c03 && _0x253c03.play_url) {
          return _0x253c03.play_url;
        }
      }
      const _0x3c9e6f = _0x52a2b6.find(_0x21bbc8 => _0x21bbc8.play_url);
      if (_0x3c9e6f) {
        return _0x3c9e6f.play_url;
      }
    }
    throw new Error("yunmge 失败");
  };
  const _0x1fdc77 = async (_0x48f95c, _0x519dd1, _0x26617e) => {
    const _0x2e8b99 = _0x26617e?.hash || _0x26617e?.songmid || _0x48f95c;
    if (!_0x2e8b99) {
      throw new Error("念心: 缺少 hash");
    }
    const _0x36614f = {
      "128k": "128kmp3",
      "192k": "320kmp3",
      "320k": "320kmp3",
      flac: "2000kflac",
      flac24bit: "4000kflac",
      hires: "hires",
      master: "4000kflac",
      atmos: "4000kflac",
      atmos_plus: "4000kflac"
    };
    const _0x3a87de = _0x36614f[_0x519dd1] || "320kmp3";
    const _0x1685c4 = _0x743c62("cookn5**h^k)id\\isdisu)^jh*fbll*fb)kck:d_8") + encodeURIComponent(_0x2e8b99) + _0x743c62("!g`q`g8") + _0x3a87de + _0x743c62("!otk`8hk.");
    const _0x22c357 = await _0x5802c6(_0x1685c4, {
      method: "GET",
      timeout: 8000
    });
    const _0x594dfa = _0x22c357.body;
    if (_0x594dfa?.code === 200 && _0x594dfa?.url) {
      return _0x594dfa.url;
    }
    if (typeof _0x594dfa === "string" && _0x594dfa.startsWith("http")) {
      return _0x594dfa;
    }
    throw new Error("念心 失败");
  };
  const _0x4537d9 = _0x5ef65b => {
    if (!_0x5ef65b || typeof _0x5ef65b !== "object") {
      return "";
    }
    if (typeof _0x5ef65b.url === "string" && _0x5ef65b.url.startsWith("http")) {
      return _0x5ef65b.url;
    }
    if (_0x5ef65b.data) {
      if (typeof _0x5ef65b.data === "string" && _0x5ef65b.data.startsWith("http")) {
        return _0x5ef65b.data;
      }
      if (typeof _0x5ef65b.data.url === "string" && _0x5ef65b.data.url.startsWith("http")) {
        return _0x5ef65b.data.url;
      }
      if (typeof _0x5ef65b.data.play_url === "string" && _0x5ef65b.data.play_url.startsWith("http")) {
        return _0x5ef65b.data.play_url;
      }
      if (_0x5ef65b.data.vipmusic && typeof _0x5ef65b.data.vipmusic.url === "string" && _0x5ef65b.data.vipmusic.url.startsWith("http")) {
        return _0x5ef65b.data.vipmusic.url;
      }
      if (Array.isArray(_0x5ef65b.data) && _0x5ef65b.data[0]) {
        if (typeof _0x5ef65b.data[0].url === "string" && _0x5ef65b.data[0].url.startsWith("http")) {
          return _0x5ef65b.data[0].url;
        }
        if (typeof _0x5ef65b.data[0] === "string" && _0x5ef65b.data[0].startsWith("http")) {
          return _0x5ef65b.data[0];
        }
      }
    }
    return "";
  };
  const _0x3d839d = async (_0x49aeea, _0x1f5e3a, _0x240742) => {
    const _0x36bfea = _0x240742 && _0x240742.source || "";
    const _0x1ca0b3 = _0x49aeea || "";
    if (!_0x1ca0b3) {
      return "";
    }
    let _0x16c125 = "";
    if (_0x36bfea === "tx") {
      _0x16c125 = "https://y.qq.com/n/ryqq/songDetail/" + _0x1ca0b3;
    } else if (_0x36bfea === "wy") {
      _0x16c125 = "https://music.163.com/song?id=" + _0x1ca0b3;
    } else if (_0x36bfea === "kw") {
      _0x16c125 = "https://www.kuwo.cn/play_detail/" + _0x1ca0b3;
    } else if (_0x36bfea === "kg") {
      _0x16c125 = "https://www.kugou.com/song/#hash=" + _0x1ca0b3;
    } else if (_0x36bfea === "mg") {
      _0x16c125 = "https://music.migu.cn/v3/music/song/" + _0x1ca0b3;
    } else {
      return "";
    }
    const _0x2505d9 = await _0x5802c6("https://ffapi.cn/int/v2/songurl?url=" + encodeURIComponent(_0x16c125), {
      method: "GET",
      timeout: 10000
    });
    const _0xdf35ee = _0x2505d9 && _0x2505d9.body;
    if (typeof _0xdf35ee === "string") {
      try {
        return _0x4537d9(JSON.parse(_0xdf35ee));
      } catch (_0x105fe5) {
        return "";
      }
    }
    return _0x4537d9(_0xdf35ee);
  };
  const _0x2ac6e6 = [{
    name: "落月QQ",
    fetch: async (_0x52c94c, _0x3bfb95, _0x3d1ff9) => {
      const _0x381425 = String(_0x3d1ff9?.songmid || _0x3d1ff9?.strMediaMid || _0x3d1ff9?.mediaMid || _0x52c94c || "");
      if (!_0x381425) {
        throw new Error("落月QQ: 缺少歌曲 mid");
      }
      const _0x39ad22 = _0x30023e[_0x3bfb95];
      if (!_0x39ad22) {
        throw new Error("落月QQ: 不支持音质 " + _0x3bfb95);
      }
      try {
        const _0x4627da = await _0x5802c6(`https://api.vkeys.cn/v2/music/tencent/geturl?mid=${encodeURIComponent(_0x381425)}&quality=${_0x39ad22}`, {
          method: "GET",
          timeout: 10000,
          headers: {
            "User-Agent": "Mozilla/5.0",
            Accept: "application/json"
          }
        });
        const _0x128399 = _0x4627da.body;
        const _0x38ff97 = _0x128399?.data?.url || (typeof _0x128399?.data === "string" && _0x128399.data.startsWith("http") ? _0x128399.data : "");
        if (_0x38ff97 && _0x3dc3af(_0x38ff97)) {
          return _0x38ff97;
        }
      } catch (_0x3719f8) {
        _0x304d65("[落月QQ] v2 geturl 失败:", _0x3719f8.message);
      }
      try {
        const _0x327473 = await _0x5802c6(`https://api.vkeys.cn/music/tencent/song/link?mid=${encodeURIComponent(_0x381425)}&quality=${_0x39ad22}`, {
          method: "GET",
          timeout: 10000,
          headers: {
            "User-Agent": "Mozilla/5.0",
            Accept: "application/json"
          }
        });
        const _0x4f94c5 = _0x327473.body;
        const _0x480ec7 = _0x4f94c5?.data?.url || (typeof _0x4f94c5?.data === "string" && _0x4f94c5.data.startsWith("http") ? _0x4f94c5.data : "");
        if (_0x480ec7 && _0x3dc3af(_0x480ec7)) {
          return _0x480ec7;
        }
      } catch (_0x41b2a3) {
        _0x304d65("[落月QQ] v3 song/link 失败:", _0x41b2a3.message);
      }
      throw new Error("落月QQ: 两线路均未返回有效 URL");
    }
  }, {
    name: "云记QQ(海堂)",
    fetch: async (_0x2e0d12, _0x5e13e9, _0x2e355f) => {
      const _0x4f7eca = String(_0x2e355f?.songmid || _0x2e355f?.id || _0x2e0d12 || "");
      if (!_0x4f7eca) {
        throw new Error("云记QQ: 缺少歌曲ID");
      }
      const _0x1a1ba8 = _0x418608[_0x5e13e9];
      if (!_0x1a1ba8) {
        throw new Error("云记QQ: 不支持音质 " + _0x5e13e9);
      }
      return await _0x4f2f64("tx", _0x4f7eca, _0x1a1ba8);
    }
  }, {
    name: "HYWmusic QQ",
    fetch: async (_0x469d9a, _0x2bfee1, _0x30bb33) => {
      return await _0x3fbd24("tx", _0x469d9a, _0x2bfee1, _0x30bb33);
    }
  }, {
    name: "baimusic QQ",
    fetch: async (_0x421755, _0x576244, _0x8b1e1a) => {
      const _0x3842ec = String(_0x8b1e1a?.songmid ?? "");
      if (!_0x3842ec) {
        throw new Error("baimusic QQ: 缺少歌曲ID");
      }
      const _0x1a2de5 = _0x576244 === "hires" ? "flac24bit" : _0x576244;
      const _0x3e932f = JSON.stringify({
        mid: _0x3842ec,
        quality: _0x1a2de5
      });
      const _0x3591ec = _0x2cf439(_0x3e932f);
      const _0x20f442 = _0x29d4d7(_0x264bc4, _0x2e78c3(_0x3591ec));
      const _0x12a590 = await _0x5802c6("http://106.55.0.102/baimusic/qqhoturl.php", {
        method: "POST",
        timeout: 15000,
        headers: {
          "User-Agent": "Mozilla/5.0 (Linux; Android 15; V2453A Build/AP3A.240905.015.A2_V000L1) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.7390.5 Mobile Safari/537.36",
          Accept: "*/*",
          "Accept-Language": "zh-CN,zh;q=0.9",
          "Content-Type": "application/octet-stream",
          "X-Sig": _0x20f442
        },
        body: _0x3591ec
      });
      const _0x10448e = _0x12a590.body;
      if (!_0x10448e || typeof _0x10448e !== "object" || !_0x10448e.d) {
        throw new Error("baimusic QQ: 响应缺少d字段" + (_0x10448e?.error ? ": " + _0x10448e.error : ""));
      }
      const _0x3521f5 = JSON.parse(_0x13443f(_0x10448e.d));
      if (!_0x3521f5.url) {
        throw new Error("baimusic QQ: " + (_0x3521f5.error || "获取URL失败"));
      }
      return _0x3521f5.url;
    }
  }, {
    name: "QQ官方",
    fetch: async (_0x38197b, _0x262db6) => {
      const _0x4cacec = _0x1bc471[_0x262db6];
      if (!_0x4cacec) {
        throw new Error("不支持的音质");
      }
      const _0x5188cd = _0x5cf4e6();
      const _0x219a4b = _0x4cacec.s + _0x38197b + _0x4cacec.e;
      const _0xeb55f2 = _0xd1e9c6 ? _0x420659(_0x2c5694) : "0";
      const _0xfc67c1 = {
        req_0: {
          module: "vkey.GetVkeyServer",
          method: "CgiGetVkey",
          param: {
            filename: [_0x219a4b],
            guid: _0x5188cd,
            songmid: [_0x38197b],
            songtype: [0],
            uin: _0xeb55f2,
            loginflag: _0xd1e9c6 ? 1 : 0,
            platform: "20"
          }
        },
        loginUin: _0xeb55f2,
        comm: {
          uin: _0xeb55f2,
          format: "json",
          ct: 24,
          cv: 0
        }
      };
      const _0x364357 = {
        "Content-Type": "application/json",
        "User-Agent": "Mozilla/5.0",
        Referer: _0x743c62("cookn5**t)ll)^jh*")
      };
      if (_0xd1e9c6) {
        _0x364357.Cookie = _0x2c5694;
      }
      const _0xb50fb2 = await _0x5802c6(_0x743c62("cookn5**p)t)ll)^jh*^bd(]di*hpnd^p)a^b"), {
        method: "POST",
        headers: _0x364357,
        body: JSON.stringify(_0xfc67c1)
      });
      const _0x509c37 = _0xb50fb2.body;
      const _0x667c1c = _0x509c37?.req_0?.data?.midurlinfo?.[0];
      if (_0x667c1c?.purl) {
        if (_0x667c1c.freeTrialInfo || /RS0/i.test(_0x667c1c.purl)) {
          throw new Error("QQ官方: 仅返回试听片段（VIP歌曲需在头部配置 @tx_cookie）");
        }
        const _0x3e9cd8 = _0x509c37.req_0.data.sip || [_0x743c62("cookn5**dnpm`)nom`\\h)llhpnd^)ll)^jh*")];
        return _0x3e9cd8[Math.floor(Math.random() * _0x3e9cd8.length)] + _0x667c1c.purl;
      }
      throw new Error("QQ官方: 无数据");
    }
  }, {
    name: "星海主后端",
    fetch: async (_0x9a9efc, _0x4368bc) => {
      const _0x11f6fe = await _0x5802c6(_0x743c62("cookn5**tt)u__tm)ojk*gs*\\kd*:njpm^`8ll!njibhd_8") + _0x9a9efc + "&quality=" + _0x4368bc, {
        method: "GET",
        timeout: 8000,
        headers: {
          "User-Agent": "Mozilla/5.0"
        }
      });
      const _0x333098 = _0x11f6fe.body;
      if (_0x333098?.code === 200 && _0x333098.url) {
        return _0x333098.url;
      }
      throw new Error("星海主后端: " + (_0x333098?.msg || "无数据"));
    }
  }, {
    name: "HelloWorld QQ",
    fetch: async (_0x563130, _0x312689, _0x53f3d0) => {
      const _0x38074a = encodeURIComponent(_0x53f3d0?.name || _0x53f3d0?.songName || "");
      if (!_0x38074a) {
        throw new Error("HelloWorld QQ: 缺少歌曲名");
      }
      const _0x39fdb9 = {
        "128k": "0",
        "320k": "1",
        flac: "4",
        master: "5"
      };
      const _0x4f44cc = _0x39fdb9[_0x312689] || "1";
      const _0x1ab57f = _0x743c62("cookn5**\\)\\\\)^\\]*ll)hpnd^:hnb8") + _0x38074a + _0x743c62("!i8,!otk`8") + _0x4f44cc;
      const _0x3590e1 = await _0x5802c6(_0x1ab57f, {
        method: "GET",
        timeout: 10000,
        headers: {
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
        }
      });
      const _0x4725d3 = _0x3590e1.body;
      if (_0x4725d3?.data?.music?.startsWith?.("http")) {
        return _0x4725d3.data.music;
      }
      if (_0x4725d3?.playUrl?.startsWith?.("http")) {
        return _0x4725d3.playUrl;
      }
      if (_0x4725d3?.url?.startsWith?.("http")) {
        return _0x4725d3.url;
      }
      if (_0x4725d3?.data?.url?.startsWith?.("http")) {
        return _0x4725d3.data.url;
      }
      throw new Error("HelloWorld QQ: 无有效链接");
    }
  }, {
    name: "vkeys",
    fetch: async (_0x5bf80d, _0x5b3878) => {
      const _0x1e9148 = {
        "128k": "8",
        "320k": "9",
        flac: "10",
        flac24bit: "16",
        hires: "14",
        atmos: "13",
        atmos_plus: "12",
        master: "11"
      };
      const _0x131c01 = _0x1e9148[_0x5b3878];
      if (!_0x131c01) {
        throw new Error("vkeys 不支持的音质");
      }
      const _0x3654e8 = await _0x5802c6(_0x743c62("cookn5**\\kd)qf`tn)^i*q-*hpnd^*o`i^`io*b`opmg:hd_8") + _0x5bf80d + "&quality=" + _0x131c01, {
        method: "GET",
        timeout: 10000,
        headers: {
          "User-Agent": "Mozilla/5.0",
          Accept: "application/json"
        }
      });
      const _0x3c8128 = _0x3654e8.body;
      if (_0x3c8128?.data?.url) {
        return _0x3c8128.data.url;
      }
      if (_0x3c8128?.url) {
        return _0x3c8128.url;
      }
      throw new Error("vkeys: 无数据");
    }
  }, {
    name: "317ak",
    fetch: async (_0x4cd7f5, _0x108309) => {
      const _0x42b3b8 = {
        "128k": "5",
        "320k": "6",
        flac: "8",
        flac24bit: "7",
        hires: "9",
        atmos: "10",
        atmos_plus: "10",
        master: "10"
      };
      const _0x49fb24 = _0x42b3b8[_0x108309] || "5";
      const _0x3fa95b = await _0x5802c6(_0x743c62("cookn5**\\kd).,2\\f)^i*\\kd*tditp`*lltditp`:^f`t8UF21LE>DC0KKD>EJJSPC!d8") + _0x4cd7f5 + "&br=" + _0x49fb24 + "&type=json&lrc=1", {
        method: "GET",
        timeout: 10000,
        headers: {
          "User-Agent": "Mozilla/5.0",
          Accept: "application/json"
        }
      });
      const _0x1f9f9c = _0x371968(_0x3fa95b.body, [["url"], ["data", "url"]]);
      if (_0x1f9f9c) {
        return _0x1f9f9c;
      }
      throw new Error("317ak: 无数据");
    }
  }, {
    name: "念心直链",
    fetch: async (_0x4a1b57, _0x579467) => {
      const _0x6cb372 = await _0x5802c6(_0x743c62("cookn5**hpnd^)isdisu)^jh*fbll*os)kck:d_8") + _0x4a1b57 + "&level=" + _0x579467 + "&type=mp3", {
        method: "GET",
        timeout: 8000,
        headers: {
          "User-Agent": "Mozilla/5.0"
        }
      });
      const _0x3302ce = _0x6cb372.body;
      if (typeof _0x3302ce === "string" && (_0x3302ce.startsWith(_0x743c62("cook5**")) || _0x3302ce.startsWith(_0x743c62("cookn5**")))) {
        return _0x3302ce;
      }
      if (_0x3302ce?.url) {
        return _0x3302ce.url;
      }
      throw new Error("念心直链: 无数据");
    }
  }, {
    name: "FishAPI",
    fetch: async (_0x53e6d0, _0x100cc9) => {
      const _0x1741a0 = {
        "128k": 128,
        "320k": 320,
        flac: 740,
        flac24bit: 999
      };
      const _0x2ef3d9 = _0x1741a0[_0x100cc9];
      if (!_0x2ef3d9) {
        throw new Error("FishAPI 不支持的音质");
      }
      const _0x2584b7 = await _0x3f779e({
        types: "url",
        id: _0x53e6d0,
        source: "qq",
        br: _0x2ef3d9
      }, encodeURIComponent(_0x53e6d0));
      const _0x4d4680 = _0x2584b7 && _0x2584b7.url ? _0x3a2e6e(String(_0x2584b7.url)) : "";
      if (_0x4d4680.startsWith("http")) {
        return _0x4d4680;
      }
      throw new Error("FishAPI: 无数据");
    }
  }, {
    name: "ygking QQ",
    fetch: _0x431416
  }, {
    name: "FFAPI",
    fetch: _0x3d839d
  }];
  const _0x3ece86 = [{
    name: "网易云官方",
    fetch: async (_0x1b8818, _0x25067c) => {
      const _0x586745 = _0xc92a6a[_0x25067c] || "standard";
      const _0x4c7daa = _0x743c62("cookn5**dio`ma\\^`.)hpnd^),1.)^jh*`\\kd*njib*`ic\\i^`*kg\\t`m*pmg*q,");
      const _0x1ab7c7 = "/api/song/enhance/player/url/v1";
      const _0x3811ed = {
        ids: "[" + String(_0x1b8818) + "]",
        level: _0x586745,
        encodeType: "flac"
      };
      if (_0x586745 === "sky") {
        _0x3811ed.immerseType = "c51";
      }
      const _0xcfacb1 = _0x48bdb0(_0x1ab7c7, _0x3811ed);
      let _0x4e01a6 = "os=pc; appver=2.10.2.200154; osver=; deviceId=pyncm!";
      if (_0x4b8706) {
        _0x4e01a6 = _0x581f8f + "; " + _0x4e01a6;
      }
      const _0x31328d = await _0x5802c6(_0x4c7daa, {
        method: "POST",
        timeout: 10000,
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; WOW64) AppleWebKit/537.36 (KHTML, like Gecko) Safari/537.36 Chrome/91.0.4472.164 NeteaseMusicDesktop/2.10.2.200154",
          Referer: _0x743c62("cookn5**hpnd^),1.)^jh*"),
          Cookie: _0x4e01a6
        },
        body: "params=" + _0xcfacb1.params
      });
      const _0x347705 = _0x31328d.body;
      if (_0x347705?.data?.[0]?.url && !_0x347705.data[0].freeTrialInfo) {
        return _0x347705.data[0].url;
      }
      if (_0x347705?.data?.[0]?.freeTrialInfo) {
        throw new Error("VIP歌曲仅试听（配置Cookie后可用完整版）");
      }
      if (_0x347705?.code && _0x347705.code !== 200) {
        throw new Error("网易云官方: code " + _0x347705.code + " " + (_0x347705.message || ""));
      }
      throw new Error("网易云官方: 无数据");
    }
  }, {
    name: "ikun网易云",
    fetch: async (_0x18e092, _0x49b588, _0x3649a5) => {
      const _0x296021 = _0x3649a5?.hash ?? _0x18e092;
      const _0x5a3654 = await _0x5802c6(_0x743c62("cookn5**^)rrrr`])ojk*hpnd^*pmg"), {
        method: "POST",
        timeout: 10000,
        headers: {
          "Content-Type": "application/json",
          "User-Agent": "lx-music-request/2.9.0",
          "X-Api-Key": ""
        },
        body: JSON.stringify({
          source: "wy",
          musicId: _0x296021,
          quality: _0x49b588
        }),
        follow_max: 5
      });
      const _0x1cf146 = _0x5a3654.body;
      if (!_0x1cf146 || isNaN(Number(_0x1cf146.code))) {
        throw new Error("ikun网易云: 未知错误");
      }
      if (_0x1cf146.code === 200 && _0x1cf146.url) {
        return _0x1cf146.url;
      }
      if (_0x1cf146.code === 403) {
        throw new Error("ikun网易云: 鉴权失败");
      }
      if (_0x1cf146.code === 429) {
        throw new Error("ikun网易云: 请求过速");
      }
      throw new Error("ikun网易云: " + (_0x1cf146.message || "获取URL失败"));
    }
  }, {
    name: "笒鬼鬼",
    fetch: async (_0x5617e2, _0x1fa873) => {
      const _0x2b8619 = _0xc92a6a[_0x1fa873] || "standard";
      const _0x1c09b1 = await _0x5802c6(_0x743c62("cookn5**\\kd)^`ibpdbpd)^i*\\kd*i`o`\\n`*hpnd^Zq,)kck:d_8") + _0x5617e2 + "&type=json&level=" + _0x2b8619, {
        method: "GET",
        timeout: 10000,
        headers: {
          "User-Agent": "Mozilla/5.0",
          Accept: "application/json"
        }
      });
      const _0x5709bf = _0x1c09b1.body;
      if (_0x5709bf?.data?.url) {
        return _0x5709bf.data.url;
      }
      if (_0x5709bf?.url) {
        return _0x5709bf.url;
      }
      throw new Error("笒鬼鬼: 无数据");
    }
  }, {
    name: "星海主后端",
    fetch: async (_0x385ed2, _0x2f5bec) => {
      const _0x414568 = await _0x5802c6(_0x743c62("cookn5**tt)u__tm)ojk*gs*\\kd*:njpm^`8i`o`\\n`!njibhd_8") + _0x385ed2 + "&quality=" + _0x2f5bec, {
        method: "GET",
        timeout: 8000,
        headers: {
          "User-Agent": "Mozilla/5.0"
        }
      });
      const _0x1f3cde = _0x414568.body;
      if (_0x1f3cde?.code === 200 && _0x1f3cde.url) {
        return _0x1f3cde.url;
      }
      throw new Error("星海主后端: " + (_0x1f3cde?.msg || "无数据"));
    }
  }, {
    name: "念心直链",
    fetch: async (_0x25c8e8, _0x16f56c) => {
      const _0x523f72 = await _0x5802c6(_0x743c62("cook5**hpnd^)isdisu)^jh*rt)kck:d_8") + _0x25c8e8 + "&level=" + _0x16f56c + "&type=mp3", {
        method: "GET",
        timeout: 8000,
        headers: {
          "User-Agent": "Mozilla/5.0"
        }
      });
      const _0x48528c = _0x523f72.body;
      if (typeof _0x48528c === "string" && (_0x48528c.startsWith(_0x743c62("cook5**")) || _0x48528c.startsWith(_0x743c62("cookn5**")))) {
        return _0x48528c;
      }
      if (_0x48528c?.url) {
        return _0x48528c.url;
      }
      throw new Error("念心直链: 无数据");
    }
  }, {
    name: "FishAPI",
    fetch: async (_0x2ac914, _0x2ae6a7) => {
      const _0x153278 = {
        "128k": 128,
        "320k": 320,
        flac: 740,
        flac24bit: 999
      };
      const _0x52f58d = _0x153278[_0x2ae6a7];
      if (!_0x52f58d) {
        throw new Error("FishAPI 不支持的音质");
      }
      const _0x3b5961 = await _0x3f779e({
        types: "url",
        id: _0x2ac914,
        source: "netease",
        br: _0x52f58d
      }, encodeURIComponent(_0x2ac914));
      const _0x15b9c6 = _0x3b5961 && _0x3b5961.url ? _0x3a2e6e(String(_0x3b5961.url)) : "";
      if (_0x15b9c6.startsWith("http")) {
        return _0x15b9c6;
      }
      throw new Error("FishAPI: 无数据");
    }
  }, {
    name: "HYWmusic WY",
    fetch: async (_0x48bd27, _0x181133, _0x3ca4de) => {
      return await _0x3fbd24("wy", _0x48bd27, _0x181133, _0x3ca4de);
    }
  }, {
    name: "残像 WY",
    fetch: (_0x1803c5, _0x555498) => _0x342bdc(_0x1803c5, _0x555498, {
      songId: _0x1803c5,
      songName: "",
      singer: ""
    })
  }, {
    name: "FFAPI",
    fetch: _0x3d839d
  }];
  const _0x13ff52 = [{
    name: "酷我流媒体",
    fetch: async (_0x521107, _0x217d63, _0x4bf67e) => {
      const _0xdccba8 = _0x41fa4b[_0x217d63] || "master";
      const _0x2ab1b0 = _0x4bf67e?.songmid || _0x4bf67e?.id || _0x4bf67e?.hash || _0x4bf67e?.songId || _0x4bf67e?.musicId || _0x521107;
      if (!_0x2ab1b0) {
        throw new Error("酷我流媒体: 找不到歌曲ID");
      }
      const _0x57720e = String(_0x2ab1b0).trim();
      return _0x743c62("cook5**,20)-2),11)-.1534-3*frnom`\\h:d_8") + encodeURIComponent(_0x57720e) + "&level=" + _0xdccba8 + "&stream=1";
    }
  }, {
    name: "星海主后端",
    fetch: async (_0x54725b, _0xa78803, _0xf931de) => {
      const _0x59bbb2 = _0xf931de?.name || "";
      const _0x6f09c4 = _0xf931de?.singer || "";
      const _0x1ac7d7 = _0xf931de?.interval || "";
      const _0x4da0a8 = _0xf931de?.albumName || _0xf931de?.album || "";
      const _0x247046 = await _0x5802c6(_0x743c62("cookn5**tt)u__tm)ojk*gs*\\kd*:njpm^`8fr!i\\h`8") + encodeURIComponent(_0x59bbb2) + "&singer=" + encodeURIComponent(_0x6f09c4) + "&songmid=" + encodeURIComponent(_0x54725b) + "&interval=" + encodeURIComponent(_0x1ac7d7) + "&albumName=" + encodeURIComponent(_0x4da0a8) + "&quality=" + _0xa78803, {
        method: "GET",
        timeout: 10000,
        headers: {
          "User-Agent": "Mozilla/5.0"
        }
      });
      const _0x45eaf1 = _0x247046.body;
      if (_0x45eaf1?.code === 200 && _0x45eaf1.url) {
        return _0x45eaf1.url;
      }
      throw new Error("星海主后端: " + (_0x45eaf1?.msg || "无数据"));
    }
  }, {
    name: "HelloWorld KW 主API",
    fetch: async (_0xd5ffab, _0x1b4c21, _0xdf864b) => {
      const _0x2e51de = _0xdf864b?.hash || _0xdf864b?.songmid || _0xdf864b?.rid || _0xdf864b?.id || _0xd5ffab;
      if (!_0x2e51de) {
        throw new Error("HelloWorld KW 主API: 找不到歌曲ID");
      }
      const _0x39dd3d = {
        atmos: "atmos",
        atmos_plus: "atmos_plus",
        master: "master"
      };
      const _0x3d252c = _0x39dd3d[_0x1b4c21];
      if (!_0x3d252c) {
        throw new Error("HelloWorld KW 主API: 不支持音质");
      }
      const _0x198777 = await _0x5802c6("https://musicserver.haitangw.cc/v1/music/resolve-url", {
        method: "POST",
        timeout: 10000,
        headers: {
          "Content-Type": "application/json",
          "User-Agent": "Mozilla/5.0"
        },
        body: {
          source: "kw",
          rid: _0x2e51de,
          level: _0x3d252c
        }
      });
      const _0x3119e7 = _0x198777.body;
      if (_0x3119e7?.data?.url) {
        return _0x3119e7.data.url;
      }
      throw new Error("HelloWorld KW 主API: 无数据");
    }
  }, {
    name: "HelloWorld KW 备用API",
    fetch: async (_0x4a169b, _0x171466, _0x3e17c9) => {
      const _0x59d832 = _0x3e17c9?.hash || _0x3e17c9?.songmid || _0x3e17c9?.rid || _0x3e17c9?.id || _0x4a169b;
      if (!_0x59d832) {
        throw new Error("HelloWorld KW 备用API: 找不到歌曲ID");
      }
      const _0x1d58d1 = {
        "128k": "128k",
        "320k": "320k",
        flac: "flac",
        flac24bit: "flac24bit",
        hires: "hires"
      };
      const _0x306bab = _0x1d58d1[_0x171466];
      if (!_0x306bab) {
        throw new Error("HelloWorld KW 备用API: 不支持音质");
      }
      const _0x5679bf = await _0x5802c6("https://c.wwwweb.top/music/url", {
        method: "POST",
        timeout: 10000,
        headers: {
          "Content-Type": "application/json",
          "User-Agent": "lx-music-desktop/2.10.1",
          "X-Api-Key": ""
        },
        body: {
          source: "kw",
          musicId: _0x59d832,
          quality: _0x306bab
        },
        follow_max: 5
      });
      const _0x42bac5 = _0x5679bf.body;
      if (!_0x42bac5 || isNaN(Number(_0x42bac5.code))) {
        throw new Error("HelloWorld KW 备用API: 未知错误");
      }
      if (_0x42bac5.code === 200 && _0x42bac5.url) {
        return _0x42bac5.url;
      }
      if (_0x42bac5.code === 403) {
        throw new Error("HelloWorld KW 备用API: 鉴权失败");
      }
      if (_0x42bac5.code === 429) {
        throw new Error("HelloWorld KW 备用API: 请求过速");
      }
      throw new Error("HelloWorld KW 备用API: " + (_0x42bac5.message || "获取URL失败"));
    }
  }, {
    name: "酷我官方",
    fetch: async (_0x5bd397, _0x46aa12, _0x184a83) => {
      const _0x5f4463 = {
        "128k": "128kmp3",
        "192k": "128kmp3",
        "320k": "320kmp3",
        flac: "2000kflac",
        flac24bit: "4000kflac"
      };
      const _0x116370 = _0x5f4463[_0x46aa12];
      if (!_0x116370) {
        throw new Error("酷我官方 不支持的音质");
      }
      let _0x1291e2 = _0x184a83?.rid || "";
      if (!_0x1291e2 && _0x184a83?.musicrid) {
        _0x1291e2 = String(_0x184a83.musicrid).replace(/^MUSIC_/, "");
      }
      if (!_0x1291e2) {
        _0x1291e2 = _0x5bd397;
      }
      const _0x24ecef = await _0x5802c6(_0x743c62("cookn5**hj]d)fprj)^i*hj]d)n:a8r`]!md_8") + _0x1291e2 + "&br=" + _0x116370 + "&source=jiakong&type=convert_url_with_sign&surl=1", {
        method: "GET",
        timeout: 10000,
        headers: {
          "User-Agent": "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.114 Mobile Safari/537.36"
        }
      });
      const _0x4f46c1 = _0x24ecef.body;
      if (_0x4f46c1?.code === 200 && _0x4f46c1?.data?.surl) {
        return _0x4f46c1.data.surl;
      }
      if (_0x4f46c1?.code === 200 && _0x4f46c1?.data?.url) {
        return _0x4f46c1.data.url;
      }
      throw new Error("酷我官方: 无数据");
    }
  }, {
    name: "酷我手机版",
    fetch: async (_0x244d72, _0x49b739) => {
      const _0x50b188 = {
        "128k": "128kmp3",
        "192k": "128kmp3",
        "320k": "320kmp3",
        flac: "2000kflac",
        flac24bit: "4000kflac"
      };
      const _0x3e92af = _0x50b188[_0x49b739];
      if (!_0x3e92af) {
        throw new Error("酷我手机版 不支持的音质");
      }
      const _0x44b405 = await _0x5802c6(_0x743c62("cookn5**ihj]d)fprj)^i*hj]d)n:a8r`]!pn`m8+!njpm^`8frkg\\t`mc_Z\\mZ/).)+)3Zod\\i]\\jZO,<Zldmpd)\\kf!otk`8^jiq`moZpmgZrdocZndbi!md_8") + _0x244d72 + "&br=" + _0x3e92af, {
        method: "GET",
        timeout: 10000,
        headers: {
          "User-Agent": "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36"
        }
      });
      const _0xe7a3e6 = _0x44b405.body;
      if (_0xe7a3e6?.code === 200 && _0xe7a3e6?.data?.url) {
        return _0xe7a3e6.data.url;
      }
      if (_0xe7a3e6?.code === 200 && _0xe7a3e6?.data?.surl) {
        return _0xe7a3e6.data.surl;
      }
      throw new Error("酷我手机版: 无数据");
    }
  }, {
    name: "念心直链",
    fetch: async (_0x191b54, _0x225703) => {
      const _0x5243d6 = _0xf5557e(_0x225703);
      const _0xd749e7 = await _0x5802c6(_0x743c62("cookn5**hpnd^)isdisu)^jh*fbll*fr)kck:d_8") + _0x191b54 + "&level=" + _0x5243d6 + "&type=mp3", {
        method: "GET",
        timeout: 8000,
        headers: {
          "User-Agent": "Mozilla/5.0"
        }
      });
      const _0x500aa7 = _0xd749e7.body;
      if (typeof _0x500aa7 === "string" && (_0x500aa7.startsWith(_0x743c62("cook5**")) || _0x500aa7.startsWith(_0x743c62("cookn5**")))) {
        return _0x500aa7;
      }
      if (_0x500aa7?.url) {
        return _0x500aa7.url;
      }
      throw new Error("念心直链: 无数据");
    }
  }, {
    name: "HYWmusic KW",
    fetch: async (_0xbc8e87, _0x38c753, _0x55f1fe) => {
      return await _0x3fbd24("kw", _0xbc8e87, _0x38c753, _0x55f1fe);
    }
  }, {
    name: "yunmge酷我",
    fetch: _0x9ec94d
  }, {
    name: "星海酷我",
    fetch: _0x1a0895
  }, {
    name: "FFAPI",
    fetch: _0x3d839d
  }];
  const _0x2d70c5 = [{
    name: "海堂KG",
    fetch: async (_0x1778fa, _0x2ade5a, _0xa4e4a4) => {
      const _0x1ac68f = _0xa4e4a4?.hash || _0xa4e4a4?.songmid || _0xa4e4a4?.id || _0x1778fa;
      if (!_0x1ac68f) {
        throw new Error("海堂KG: 找不到歌曲ID");
      }
      const _0x519a4f = {
        "128k": "standard",
        "320k": "exhigh",
        flac: "lossless",
        hires: "hires",
        atmos: "atmos",
        master: "clear"
      };
      const _0x14c2d8 = _0x519a4f[_0x2ade5a];
      if (!_0x14c2d8) {
        throw new Error("海堂KG: 不支持音质");
      }
      const _0x4a0877 = await _0x5802c6("https://musicserver.haitangw.cc/v1/music/resolve-url", {
        method: "POST",
        timeout: 10000,
        headers: {
          "Content-Type": "application/json",
          "User-Agent": "Mozilla/5.0"
        },
        body: {
          source: "kg",
          rid: _0x1ac68f,
          level: _0x14c2d8
        }
      });
      const _0x47e758 = _0x4a0877.body;
      if (_0x47e758?.data?.url) {
        return _0x47e758.data.url;
      }
      throw new Error("海堂KG: 无数据");
    }
  }, {
    name: "HYWmusic KG",
    fetch: async (_0x4c92a2, _0x3441ad, _0x1db449) => {
      return await _0x3fbd24("kg", _0x4c92a2, _0x3441ad, _0x1db449);
    }
  }, {
    name: "白姬KG",
    fetch: async (_0x347b66, _0x5564a8, _0x38ebdc) => {
      const _0x42abb0 = _0x38ebdc?.hash || _0x38ebdc?.songmid || _0x38ebdc?.id || _0x347b66;
      if (!_0x42abb0) {
        throw new Error("白姬KG: 找不到歌曲ID");
      }
      const _0x558813 = {
        "128k": "128k",
        "320k": "320k",
        flac: "flac"
      };
      const _0xc16959 = _0x558813[_0x5564a8];
      if (!_0xc16959) {
        throw new Error("白姬KG: 不支持音质");
      }
      const _0x2cb465 = "https://103.79.184.97/api/music/url?source=kg&songId={id}&quality={quality}&key=6C1F-53W0-GRKI-EVFG".replace("{id}", encodeURIComponent(_0x42abb0)).replace("{quality}", encodeURIComponent(_0xc16959));
      const _0x2792d4 = await _0x5802c6(_0x2cb465, {
        method: "GET",
        timeout: 10000,
        headers: {
          "User-Agent": "Mozilla/5.0"
        }
      });
      const _0x104390 = _0x2792d4.body;
      if (_0x104390 && _0x104390.url) {
        return _0x104390.url;
      }
      if (_0x104390 && _0x104390.data && _0x104390.data.url) {
        return _0x104390.data.url;
      }
      throw new Error("白姬KG: 无数据");
    }
  }, {
    name: "星海KG",
    fetch: async (_0x196b06, _0xc8b0ed, _0x1c9652) => {
      const _0x133371 = _0x1c9652?.hash || _0x1c9652?.songmid || _0x1c9652?.id || _0x196b06;
      if (!_0x133371) {
        throw new Error("星海KG: 找不到歌曲ID");
      }
      const _0x23e959 = {
        "128k": "128k",
        "320k": "320k",
        flac: "flac",
        hires: "hires",
        atmos: "atmos",
        master: "master"
      };
      const _0x35c834 = _0x23e959[_0xc8b0ed];
      if (!_0x35c834) {
        throw new Error("星海KG: 不支持音质");
      }
      const _0x2611e3 = "https://yy.zddyr.top/lx/api/?source=kg&quality={quality}&mainHash={id}".replace("{id}", encodeURIComponent(_0x133371)).replace("{quality}", encodeURIComponent(_0x35c834));
      const _0x11ba20 = await _0x5802c6(_0x2611e3, {
        method: "GET",
        timeout: 10000,
        headers: {
          "User-Agent": "Mozilla/5.0"
        }
      });
      const _0x4b0ec9 = _0x11ba20.body;
      if (_0x4b0ec9?.url) {
        return _0x4b0ec9.url;
      }
      throw new Error("星海KG: " + (_0x4b0ec9?.msg || "无数据"));
    }
  }, {
    name: "星海主后端",
    fetch: async (_0xa7698f, _0x342b63, _0x5e3e34) => {
      const _0x48399f = _0x5e3e34?.hash || _0x5e3e34?._types?.[_0x342b63]?.hash || _0xa7698f;
      const _0x5b1a73 = _0x5e3e34?.albumId || "";
      const _0x56c1a5 = await _0x5802c6(_0x743c62("cookn5**tt)u__tm)ojk*gs*\\kd*:njpm^`8fb!lp\\gdot8") + _0x342b63 + "&songmid=" + (_0x5e3e34?.songmid || _0xa7698f) + "&albumId=" + _0x5b1a73 + "&mainHash=" + _0x48399f + "&hash=" + _0x48399f, {
        method: "GET",
        timeout: 8000,
        headers: {
          "User-Agent": "Mozilla/5.0"
        }
      });
      const _0x1756d4 = _0x56c1a5.body;
      if (_0x1756d4?.code === 200 && _0x1756d4.url) {
        return _0x1756d4.url;
      }
      throw new Error("星海主后端: " + (_0x1756d4?.msg || "无数据"));
    }
  }, {
    name: "长青海棠",
    fetch: async (_0x404445, _0xf947b9, _0x270351) => {
      const _0x291fb7 = _0x16ad60[_0xf947b9] || "standard";
      const _0x416837 = _0x270351?.hash || _0x270351?.songmid || _0x404445;
      const _0x122149 = await _0x5802c6(_0x743c62("cookn5**hpnd^n`mq`m)c\\do\\ibr)^^*q,*hpnd^*m`njgq`(pmg"), {
        method: "POST",
        timeout: 10000,
        headers: {
          "Content-Type": "application/json",
          "User-Agent": "Mozilla/5.0"
        },
        body: JSON.stringify({
          source: "kg",
          rid: _0x416837,
          level: _0x291fb7
        })
      });
      const _0x39b964 = _0x122149.body;
      if (_0x39b964?.code === 0 && _0x39b964?.data?.url) {
        return _0x39b964.data.url;
      }
      throw new Error("长青海棠: " + (_0x39b964?.msg || "无数据"));
    }
  }, {
    name: "酷狗官方",
    fetch: async (_0x5cae8d, _0x4cbffd, _0x509f7b) => {
      const _0x633286 = _0x509f7b?.hash || _0x5cae8d;
      const _0x433a3d = _0x509f7b?.albumId || "";
      const _0x148eac = await _0x5802c6(_0x743c62("cookn5**rrr\\kd)fpbjp)^jh*tt*di_`s)kck:m8kg\\t*b`o_\\o\\!c\\nc8") + _0x633286 + "&platid=4&album_id=" + _0x433a3d + "&mid=00000000000000000000000000000000", {
        method: "GET",
        timeout: 10000,
        headers: {
          "User-Agent": "Mozilla/5.0",
          Referer: _0x743c62("cookn5**rrr)fpbjp)^jh*")
        }
      });
      const _0x3af90e = _0x148eac.body;
      if (_0x3af90e?.status === 1 && _0x3af90e?.data?.play_backup_url) {
        return _0x3af90e.data.play_backup_url;
      }
      if (_0x3af90e?.status === 1 && _0x3af90e?.data?.play_url) {
        return _0x3af90e.data.play_url;
      }
      throw new Error("酷狗官方: 无数据");
    }
  }, {
    name: "念心KG",
    fetch: async (_0x38487e, _0x5ada77) => {
      const _0x338b0c = _0x16ad60[_0x5ada77] || "standard";
      const _0x192277 = await _0x5802c6(_0x743c62("cookn5**hpnd^)isdisu)^jh*fbll*fb)kck:d_8") + _0x38487e + "&level=" + _0x338b0c + "&type=mp3", {
        method: "GET",
        timeout: 8000,
        headers: {
          "User-Agent": "Mozilla/5.0"
        }
      });
      const _0x5778b7 = _0x192277.body;
      if (_0x5778b7?.code === 200 && _0x5778b7.url) {
        return _0x5778b7.url;
      }
      if (typeof _0x5778b7 === "string" && (_0x5778b7.startsWith(_0x743c62("cook5**")) || _0x5778b7.startsWith(_0x743c62("cookn5**")))) {
        return _0x5778b7;
      }
      throw new Error("念心KG: 无数据");
    }
  }, {
    name: "星海酷狗",
    fetch: _0x25e473
  }, {
    name: "念心酷狗",
    fetch: _0x1fdc77
  }, {
    name: "FFAPI",
    fetch: _0x3d839d
  }];
  const _0x5b8e27 = [{
    name: "云记咪咕(海堂)",
    fetch: async (_0x258f23, _0x4f2494, _0x4cdeac) => {
      const _0x15d2ad = String(_0x4cdeac?.songmid || _0x4cdeac?.id || _0x258f23 || "");
      if (!_0x15d2ad) {
        throw new Error("云记咪咕: 缺少歌曲ID");
      }
      const _0x17c3ca = await _0x4f2f64("mg", _0x15d2ad, "standard");
      return await _0x4d52cf(_0x17c3ca, _0x4f2494);
    }
  }, {
    name: "星海主后端",
    fetch: async (_0x412f5e, _0x972eef) => {
      const _0x3a7098 = await _0x5802c6(_0x743c62("cookn5**tt)u__tm)ojk*gs*\\kd*:njpm^`8hdbp!njibhd_8") + _0x412f5e + "&quality=" + _0x972eef, {
        method: "GET",
        timeout: 8000,
        headers: {
          "User-Agent": "Mozilla/5.0"
        }
      });
      const _0x583e17 = _0x3a7098.body;
      if (_0x583e17?.code === 200 && _0x583e17.url) {
        return _0x583e17.url;
      }
      throw new Error("星海主后端: " + (_0x583e17?.msg || "无数据"));
    }
  }, {
    name: "Migu直接源",
    fetch: async (_0xd780fc, _0x52180c) => {
      const _0x432999 = _0xf5557e(_0x52180c);
      const _0x553140 = await _0x5802c6(_0x743c62("cookn5**hpnd^)hdbp)^i*q.*\\kd*hpnd^*\\p_djKg\\t`m*b`oKg\\tDiaj:^jktmdbcoD_8") + encodeURIComponent(String(_0xd780fc)) + "&level=" + _0x432999, {
        method: "GET",
        timeout: 8000,
        headers: {
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
          Referer: _0x743c62("cookn5**hpnd^)hdbp)^i*")
        }
      });
      const _0x4e3032 = _0x553140.body;
      if (_0x4e3032?.data?.playUrl) {
        return _0x4e3032.data.playUrl;
      }
      if (_0x4e3032?.url) {
        return _0x4e3032.url;
      }
      if (_0x4e3032?.playUrl) {
        return _0x4e3032.playUrl;
      }
      throw new Error("Migu直接源: 无数据");
    }
  }, {
    name: "Migu API",
    fetch: async (_0x2dd158, _0x597efe) => {
      const _0x311b30 = {
        "128k": "PQ",
        "320k": "HQ",
        flac: "SQ",
        flac24bit: "ZQ"
      };
      const _0x5ebd37 = _0x311b30[_0x597efe] || "HQ";
      const _0x1d014b = await _0x5802c6(_0x743c62("cookn5**\\kk)^)ia)hdbp)^i*HDBPH-)+*nom\\o`bt*gdno`i(pmg*q-)-:^jktmdbcoD_8") + encodeURIComponent(String(_0x2dd158)) + "&quality=" + _0x5ebd37, {
        method: "GET",
        timeout: 8000,
        headers: {
          "User-Agent": "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36",
          Referer: _0x743c62("cookn5**\\kk)^)ia)hdbp)^i*")
        }
      });
      const _0x4af5ed = _0x1d014b.body;
      if (_0x4af5ed?.data?.url) {
        return _0x4af5ed.data.url;
      }
      if (_0x4af5ed?.url) {
        return _0x4af5ed.url;
      }
      if (_0x4af5ed?.data?.playUrl) {
        return _0x4af5ed.data.playUrl;
      }
      throw new Error("Migu API: 无数据");
    }
  }, {
    name: "HYWmusic MG",
    fetch: async (_0x347ead, _0x185d10, _0x47322d) => {
      return await _0x3fbd24("mg", _0x347ead, _0x185d10, _0x47322d);
    }
  }, {
    name: "星海咪咕",
    fetch: _0x5654e5
  }, {
    name: "FFAPI",
    fetch: _0x3d839d
  }];
  const _0x46f688 = (_0x215c02, _0x4549fb) => ({
    name: _0x215c02,
    fetch: async (_0x3cc465, _0xb0587d, _0x5d54cd) => {
      const _0x5429f1 = String(_0x5d54cd?.songmid || _0x5d54cd?.id || _0x3cc465 || "");
      if (!_0x5429f1) {
        throw new Error(_0x215c02 + ": 缺少歌曲ID");
      }
      const _0x32b6df = {
        source: "qs",
        name: _0x5d54cd?.name || "",
        singer: _0x5d54cd?.singer || "",
        songmid: _0x5429f1,
        interval: _0x5d54cd?.interval || "",
        albumName: _0x5d54cd?.albumName || _0x5d54cd?.album || "",
        quality: _0xb0587d || ""
      };
      const _0x4dc2e4 = Object.keys(_0x32b6df).map(_0x362536 => encodeURIComponent(_0x362536) + "=" + encodeURIComponent(_0x32b6df[_0x362536])).join("&");
      const _0xadb5a7 = await _0x5802c6("https://" + _0x4549fb + "/lx/api/?" + _0x4dc2e4, {
        method: "GET",
        timeout: 10000,
        headers: {
          "User-Agent": "Mozilla/5.0",
          "X-Client": "XingHaiMusicSource"
        }
      });
      const _0x3fcfe9 = _0xadb5a7.body;
      if (!_0x3fcfe9 || Number(_0x3fcfe9.code) !== 200) {
        throw new Error(_0x215c02 + ": " + (_0x3fcfe9 && _0x3fcfe9.msg || "接口无数据"));
      }
      const _0x4b9b2c = _0x3fcfe9.data || {};
      let _0x1e0d9e = _0x4b9b2c.url || "";
      if (_0x1e0d9e && _0x4b9b2c.key && !/[?&]key=/.test(_0x1e0d9e)) {
        _0x1e0d9e += (_0x1e0d9e.includes("?") ? "&" : "?") + "key=" + encodeURIComponent(_0x4b9b2c.key);
      }
      if (!_0x1e0d9e) {
        _0x1e0d9e = _0x4b9b2c.source_url || "";
      }
      if (!_0x1e0d9e) {
        throw new Error(_0x215c02 + ": 未返回流媒体链接");
      }
      return _0x1e0d9e;
    }
  });
  const _0x1b6765 = [_0x46f688("星海汽水主线路", "yy.zddyr.top"), _0x46f688("星海汽水备用线路", "zrcdy.dpdns.org")];
  const _0x48dfdf = new Map();
  const _0x535fa = new Map();
  const _0x29f8d7 = [];
  const _0xac4b88 = _0x28a7fb => new Promise(_0x32380c => setTimeout(_0x32380c, _0x28a7fb));
  const _0x1cdc2a = async () => {
    const _0x5c7428 = Date.now() + _0x106695;
    while (true) {
      const _0x26d5f6 = Date.now();
      while (_0x29f8d7.length > 0 && _0x26d5f6 - _0x29f8d7[0] >= _0x4d125a) {
        _0x29f8d7.shift();
      }
      if (_0x29f8d7.length < _0x5b8311) {
        _0x29f8d7.push(_0x26d5f6);
        return;
      }
      const _0x1af9a3 = _0x4d125a - (_0x26d5f6 - _0x29f8d7[0]) + 10;
      if (Date.now() + _0x1af9a3 > _0x5c7428) {
        throw new Error("请求过于频繁，限制" + _0x5b8311 + "次/" + _0x4d125a / 1000 + "秒，请稍后重试");
      }
      _0x304d65("[限流] 窗口已满，等待", _0x1af9a3, "ms");
      await _0xac4b88(_0x1af9a3);
    }
  };
  const _0x2d36f6 = () => {
    const _0xc84719 = Date.now();
    for (const [_0x2d17a6, _0x45de71] of _0x48dfdf) {
      if (_0x45de71.expire <= _0xc84719) {
        _0x48dfdf.delete(_0x2d17a6);
      }
    }
    while (_0x48dfdf.size > _0x4065f3) {
      const _0x42944c = _0x48dfdf.keys().next();
      if (_0x42944c.done) {
        break;
      }
      _0x48dfdf.delete(_0x42944c.value);
    }
  };
  const _0x19f157 = async (_0x2648c9, _0x19754f) => {
    const _0x510377 = Date.now();
    const _0x2d0803 = _0x48dfdf.get(_0x2648c9);
    if (_0x2d0803) {
      if (_0x2d0803.expire > _0x510377) {
        return _0x2d0803.url;
      }
      _0x48dfdf.delete(_0x2648c9);
    }
    const _0x5ece1a = _0x535fa.get(_0x2648c9);
    if (_0x5ece1a) {
      return _0x5ece1a;
    }
    const _0x4d27b8 = (async () => {
      await _0x1cdc2a();
      const _0x2d7c89 = await _0x19754f();
      _0x48dfdf.set(_0x2648c9, {
        url: _0x2d7c89,
        expire: Date.now() + _0x162ca6
      });
      if (_0x48dfdf.size > _0x4065f3) {
        _0x2d36f6();
      }
      return _0x2d7c89;
    })();
    _0x535fa.set(_0x2648c9, _0x4d27b8);
    try {
      return await _0x4d27b8;
    } finally {
      _0x535fa.delete(_0x2648c9);
    }
  };
  const _0x1e60b1 = {
    tx: _0x2ac6e6,
    wy: _0x3ece86,
    kw: _0x13ff52,
    kg: _0x2d70c5,
    mg: _0x5b8e27,
    qs: _0x1b6765
  };
  const _0x49287f = ["atmos", "atmos_plus", "master"];
  const _0x5edbf6 = "酷我流媒体";
  const _0x3dc3af = _0x115065 => typeof _0x115065 === "string" && (_0x115065.startsWith("http://") || _0x115065.startsWith("https://"));
  const _0x1cd85c = (_0x3c9778, _0x37ff53, _0x4aa29f) => {
    if (_0x3c9778 !== "kw") {
      return _0x4aa29f;
    }
    if (_0x49287f.includes(_0x37ff53)) {
      return _0x4aa29f.filter(_0x207b9b => _0x207b9b.name === _0x5edbf6);
    }
    return _0x4aa29f.filter(_0x1da91b => _0x1da91b.name !== _0x5edbf6);
  };
  const _0x3adcb1 = async (_0x3eb923, _0x307c57, _0x147a50, _0x337f84) => {
    if (!_0x3eb923.length) {
      throw new Error("无可用后端");
    }
    const _0x3360d5 = [];
    const _0x9d7625 = _0x3eb923.slice(0, 3);
    const _0x2736cc = _0x3eb923.slice(3);
    if (_0x9d7625.length) {
      try {
        return await Promise.any(_0x9d7625.map(async _0xf8fb69 => {
          try {
            const _0x1b4785 = await _0xf8fb69.fetch(_0x307c57, _0x147a50, _0x337f84);
            if (_0x3dc3af(_0x1b4785)) {
              return _0x1b4785;
            }
            throw new Error("返回无效URL");
          } catch (_0x57226f) {
            throw new Error(_0xf8fb69.name + ": " + _0x57226f.message);
          }
        }));
      } catch (_0x1c71c3) {
        if (_0x1c71c3 && _0x1c71c3.errors) {
          _0x1c71c3.errors.forEach(_0x2f61e0 => _0x3360d5.push(_0x2f61e0.message));
        } else {
          _0x3360d5.push(_0x1c71c3.message);
        }
      }
    }
    for (const _0x5985a5 of _0x2736cc) {
      try {
        const _0xb0041d = await _0x5985a5.fetch(_0x307c57, _0x147a50, _0x337f84);
        if (_0x3dc3af(_0xb0041d)) {
          return _0xb0041d;
        }
        _0x3360d5.push(_0x5985a5.name + ": 返回无效URL");
      } catch (_0x4fd5d4) {
        _0x3360d5.push(_0x5985a5.name + ": " + _0x4fd5d4.message);
      }
    }
    throw new Error("所有后端均失败（共 " + _0x3eb923.length + " 个）\n" + _0x3360d5.join("\n"));
  };
  const _0x3f2998 = async (_0x118649, _0x1958c8, _0x54b5aa) => {
    const _0x40a97a = _0x1958c8?.hash ?? _0x1958c8?.songmid ?? _0x1958c8?.id;
    if (!_0x40a97a) {
      throw new Error("无法获取歌曲ID");
    }
    const _0x4adad5 = _0x1e60b1[_0x118649];
    if (!_0x4adad5) {
      throw new Error("未知音源: " + _0x118649);
    }
    const _0x39de95 = _0x1966e3[_0x118649] || ["128k"];
    const _0x4fdf82 = _0x39de95.includes(_0x54b5aa) ? _0x54b5aa : _0x39de95[_0x39de95.length - 1] || "128k";
    const _0x1e3e28 = _0x118649 + "-" + _0x40a97a + "-" + _0x4fdf82;
    return _0x19f157(_0x1e3e28, () => _0x3adcb1(_0x1cd85c(_0x118649, _0x4fdf82, _0x4adad5), String(_0x40a97a), _0x4fdf82, _0x1958c8));
  };
  const _0x432eec = ({
    action: _0x2a51a0,
    source: _0x11d5fd,
    info: _0x43d221
  }) => {
    switch (_0x2a51a0) {
      case "musicUrl":
        return _0x3f2998(_0x11d5fd, _0x43d221.musicInfo, _0x43d221.type);
      default:
        return Promise.reject("action not support: " + _0x2a51a0);
    }
  };
  const _0x29c4b4 = {
    tx: "QQ音乐",
    wy: "网易云音乐",
    kw: "酷我音乐",
    kg: "酷狗音乐",
    mg: "咪咕音乐",
    qs: "汽水音乐"
  };
  const _0x157319 = {};
  _0x574aa1.forEach(_0x3d2788 => {
    _0x157319[_0x3d2788] = {
      name: _0x29c4b4[_0x3d2788] || _0x3d2788,
      type: "music",
      actions: ["musicUrl"],
      qualitys: _0x1966e3[_0x3d2788]
    };
  });
  const _0x4cf441 = _0x157319;
  console.log("[星澜] v4.0.2 聚合音源已加载完成");
  console.log("[星澜] 平台: " + _0x574aa1.join(", "));
  console.log("[星澜] QQ 主线路: 落月（api.vkeys.cn）；备用: 云记 / HYWmusic / baimusic / 官方 / 星海 / vkeys 等");
  console.log("[星澜] 后端数 QQ:" + _0x2ac6e6.length + " 网易:" + _0x3ece86.length + " 酷我:" + _0x13ff52.length + " 酷狗:" + _0x2d70c5.length + " 咪咕:" + _0x5b8e27.length + " 汽水:" + _0x1b6765.length);
  console.log("[星澜] QQ Cookie: " + (_0xd1e9c6 ? "已配置" : "未配置") + " | 网易 Cookie: " + (_0x4b8706 ? "已配置" : "未配置"));
  console.log("[星澜] 缓存 " + _0x162ca6 / 60000 + " 分钟 | 限流 " + _0x5b8311 + " 次/" + _0x4d125a / 1000 + " 秒");
  return {
    config: _0x4cf441,
    handler: _0x432eec
  };
});
const {
  EVENT_NAMES: __EVENT_NAMES,
  on: __on,
  send: __send
} = globalThis.lx;
const __PLATFORM_NAMES = {
  wy: "网易云音乐",
  tx: "QQ音乐",
  kw: "酷我音乐",
  kg: "酷狗音乐",
  mg: "咪咕音乐",
  qs: "汽水音乐",
  sd: "汽水音乐"
};
function __unionList(_0x1a0b3d, _0x412736) {
  const _0xb9a024 = [];
  (_0x1a0b3d || []).concat(_0x412736 || []).forEach(_0x1109cc => {
    if (_0xb9a024.indexOf(_0x1109cc) < 0) {
      _0xb9a024.push(_0x1109cc);
    }
  });
  return _0xb9a024;
}
const __mergedSources = {};
const __handlersByPlatform = {};
const __actionHandlers = {};
[__S1, __S2, __S3, __S4, __S5, __S6].forEach(_0x5e40be => {
  Object.keys(_0x5e40be.config || {}).forEach(_0x15beda => {
    const _0xb15ff4 = _0x5e40be.config[_0x15beda];
    if (!__mergedSources[_0x15beda]) {
      __mergedSources[_0x15beda] = {
        name: "听风·" + (__PLATFORM_NAMES[_0x15beda] || _0x15beda),
        type: "music",
        actions: ["musicUrl"],
        qualitys: []
      };
      __handlersByPlatform[_0x15beda] = [];
    }
    __mergedSources[_0x15beda].qualitys = __unionList(__mergedSources[_0x15beda].qualitys, _0xb15ff4.qualitys);
    __mergedSources[_0x15beda].actions = __unionList(__mergedSources[_0x15beda].actions, _0xb15ff4.actions);
    __handlersByPlatform[_0x15beda].push(_0x5e40be.handler);
    (_0xb15ff4.actions || ["musicUrl"]).forEach(_0xceed02 => {
      if (!__actionHandlers[_0xceed02]) {
        __actionHandlers[_0xceed02] = {};
      }
      if (!__actionHandlers[_0xceed02][_0x15beda]) {
        __actionHandlers[_0xceed02][_0x15beda] = [];
      }
      __actionHandlers[_0xceed02][_0x15beda].push(_0x5e40be.handler);
    });
  });
});
function __withTimeout(_0x2c23d4, _0x3d3d9f) {
  return Promise.race([_0x2c23d4, new Promise((_0x324af2, _0x287ce6) => setTimeout(() => _0x287ce6(new Error("取链超时，尝试下一家")), _0x3d3d9f))]);
}
function __tryHandlers(_0x3ec75d, _0x54eb28) {
  let _0x1528fb = Promise.reject(new Error("__merged_start__"));
  _0x3ec75d.forEach(_0x44d01c => {
    _0x1528fb = _0x1528fb.catch(() => __withTimeout(Promise.resolve().then(() => _0x44d01c(_0x54eb28)), 30000));
  });
  return _0x1528fb;
}
__on(__EVENT_NAMES.request, _0x1def30 => {
  if (!_0x1def30) {
    return Promise.reject(new Error("请求参数不完整"));
  }
  if (_0x1def30.action === "musicUrl") {
    if (!_0x1def30.info || !_0x1def30.info.musicInfo) {
      return Promise.reject(new Error("请求参数不完整"));
    }
    const _0x1ed3c0 = __handlersByPlatform[_0x1def30.source] || [];
    if (!_0x1ed3c0.length) {
      return Promise.reject(new Error("不支持的音源: " + _0x1def30.source));
    }
    return __tryHandlers(_0x1ed3c0, _0x1def30);
  }
  const _0x1c4f12 = __actionHandlers[_0x1def30.action] && __actionHandlers[_0x1def30.action][_0x1def30.source] || [];
  if (!_0x1c4f12.length) {
    return Promise.reject(new Error("不支持的操作: " + _0x1def30.action));
  }
  return __tryHandlers(_0x1c4f12, _0x1def30);
});
__send(__EVENT_NAMES.inited, {
  status: true,
  openDevTools: false,
  sources: __mergedSources
});