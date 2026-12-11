# Relapse 网页越狱 · 简体中文版

![固件](https://img.shields.io/badge/%E5%9B%BA%E4%BB%B6-7.00%20--%2013.60-blue)
![界面](https://img.shields.io/badge/%E7%95%8C%E9%9D%A2-%E7%AE%80%E4%BD%93%E4%B8%AD%E6%96%87-green)
![基于](https://img.shields.io/badge/%E5%9F%BA%E4%BA%8E-soniciso1%2Frelapse-orange)


基于 [soniciso1/relapse](https://github.com/soniciso1/relapse)（作者 j0rdy & soniciso1）的**简体中文汉化版**，支持 PS5 固件 **7.00 – 13.60**（10.60 / 11.40 例外）。

**汉化：余温 · <https://github.com/lzq960605>**

> 只在 13.60 上完整验证过；7.00–13.60 的偏移表来自原项目，未逐个测试。

---

## 这是什么

PS5 的**网页越狱**（WebKit + 内核漏洞链）：把 PS5 的 DNS 指向运行本页面的服务器，打开「用户指南」，点一下按钮就能越狱。

这不是破解工具，不提供游戏，也不绕过任何购买验证；它只是把公开的漏洞利用打成一个能自我托管的网页。

## 部署（一台公网 VPS，5 分钟）

```bash
# 1. 拉代码
git clone https://github.com/lzq960605/relapse-zh.git
cd relapse-zh

# 2. 起一个静态服务器（80 端口）
sudo python3 -m http.server 80
```

然后把 PS5 的 DNS 指向这台机器（主 DNS = VPS 的 IP，副 DNS = `0.0.0.0`）。

> 上面出现的占位符换成你自己的服务器地址，再发给自己人。

## PS5 上怎么用

1. 设置 › 系统 › 系统软件 › 更新系统软件 → 关掉「自动下载更新文件」和「在待机模式中自动安装」
2. 设置 › 网络 › 设定 › 设定互联网连接 → 你的连接 → DNS 设定：手动
   - 主 DNS：`你的服务器 IP`
   - 副 DNS：`0.0.0.0`
3. **断电 30 秒**（清 DNS 缓存，不做等于没改）
4. 设置 › **用户指南与提示** → 打开就是越狱页面 → 点 Jailbreak
5. 等它跑完，出现插件菜单，先点 **WebKit Autoloader Installer**（装完以后首页多一个磁贴，点它就自动越狱，不用再改 DNS）


## 和原项目的区别

| 项目 | 原版 | 本仓库 |
|---|---|---|
| 界面语言 | 英文 | **简体中文**（主页 / 越狱页 / 插件菜单 / 提示 / 跑码日志） |
| 跑码日志 | `THREAD-LIST-WALK ...` | `线程·遍历列表 ...`（129 个阶段标签已映射） |
| 插件菜单 | 15 个条目 | 精选 7 个 + 中文说明 + **日版改中文** |
| 教程 | 无 | 越狱前检查页（6 张实拍，已内置在站点里） |
| 插件版本 | 较旧 | WebKit Autoloader 0.9.1 / syslang 0.4 / pldmgr 0.5.2 / ShadowMountPlus 1.7beta12 / kstuff-lite 1.11 / ps5upload 13.1.27 |

## 汉化改了什么

```
index.html      标题、副标题、按钮、「致谢 & 作者」、页脚署名
relapse.html    11 条状态提示 + 插件列表内联（不再依赖 payloads.js 缓存）
                + 129 个跑码标签的中文映射
main.js         非 PS5 打开时的弹窗
firmware.js     两条拒绝提示
payloads.js     15 条 → 7 条精选 + 中文说明
document/       /document/xx/ps5/ 越狱前检查页（6 张实拍 + DNS 教程）
```

## 免责

- 越狱会让你失去保修，也可能让主机变砖；**先备份存档**
- 越狱期间不要登录 PSN（会把系统升级，越狱立刻失效）
- 本仓库只做了汉化和界面整理，漏洞利用代码版权归原作者
- 仅供个人研究与备份用途

## 致谢

- [soniciso1/relapse](https://github.com/soniciso1/relapse) — 网页越狱框架
- Sonic_Iso — 内核漏洞；ntfargo — [Relapse-Exploit](https://github.com/ntfargo/Relapse-Exploit)
- 各 payload 作者：rdmrocha、owendswang、itsPLK、LightningMods、drakmor、EchoStretch、phantomptr
