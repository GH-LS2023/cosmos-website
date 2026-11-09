# 宇宙官网共同维护

正式站：[cosmosebike.com](https://cosmosebike.com/)。私有共享仓库：[GH-LS2023/cosmos-website](https://github.com/GH-LS2023/cosmos-website)。

2026-10-26 接管实际线上完整静态站为 `website/`，今后所有文案与页面修改从这里进入。73 个内容页、历史文章、素材、统计和 SEO 均完整保留。旧 Astro 及历史运维资料仍保留在原机，不再作为本仓库发布入口。

- [官网进度记录](docs/官网进度记录.md)
- [共同维护与发布方法](docs/官网共同维护.md)
- [程泓宁首次接入](maintenance/开始使用.md)
- [Codex 项目规则](AGENTS.md)
- [接管前的项目入口与历史状态](docs/历史项目入口_20261020.md)

```sh
python3 maintenance/site.py check
python3 -m unittest discover -s maintenance/tests -v
python3 maintenance/site.py preview
```

预览在 http://127.0.0.1:4321/ 。`website/` 是可编辑源码；构建无需 npm 或第三方 Python 包。

推送 main 会自动校验并发布正式站。只想预览时不要推送 main。发布完成以 GitHub Actions 成功及实际公网核对为准，发布元数据见 [__release.json](https://cosmosebike.com/__release.json)。

共享包由 `python3 maintenance/site.py bundle` 生成，不包含密钥和登录凭据。
