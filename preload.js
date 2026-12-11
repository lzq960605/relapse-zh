/* 提前把漏洞链中途要用的 elfldr 拉进内存。
   原本 main.js 在内核 ROP 之后才 fetch 这 397 KB，跨洋网络下经常超时；
   这里在页面刚打开（还没开始越狱）就先取好，漏洞链里直接读内存。
   取失败也不要紧，main.js 会退回原来的 fetch。 */
(function () {
    window.__ELF_PRELOAD = window.__ELF_PRELOAD || {};
    var files = ["elfldr-ps5-1360.elf"];
    files.forEach(function (name) {
        fetch("payloads/" + name, { cache: "force-cache" })
            .then(function (r) { return r.ok ? r.arrayBuffer() : null; })
            .then(function (buf) {
                if (buf) {
                    window.__ELF_PRELOAD[name] = buf;
                    try { console.log("[preload] " + name + " ready: " + buf.byteLength + " bytes"); } catch (e) {}
                }
            })
            .catch(function () { /* main.js 会自己再试一次 */ });
    });
})();
