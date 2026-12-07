# NiCam!

**Explore Beyond the Lens.**

NiCam! 是一个中文摄影学习网站。你可以查阅数码相机、胶片相机和镜头的资料，并通过互动实验理解光圈、快门、焦距和画幅如何改变照片。

[打开 NiCam!](https://nicam-photography.ycwang1110.chatgpt.site/) · [浏览项目源码](https://github.com/Ethan-codeer/NiCam-/tree/feat/lens-catalog)

## 你可以做什么

| 功能 | 内容 |
| --- | --- |
| [器材百科](https://nicam-photography.ycwang1110.chatgpt.site/#/catalog) | 按品牌、画幅及成像介质筛选相机，查看分组规格、发布时间、实物照片和人民币参考价。 |
| [镜头图鉴](https://nicam-photography.ycwang1110.chatgpt.site/#/catalog/lenses) | 按品牌、卡口和画幅筛选镜头，查看原厂系列及「大三元」「中三元」「小三元」等适用标注。 |
| [器材对比](https://nicam-photography.ycwang1110.chatgpt.site/#/compare) | 选取最多三件相机或镜头，逐项查看规格和参考价，可隐藏相同参数并复制对比链接。收藏保存在当前浏览器。 |
| [品牌博物馆](https://nicam-photography.ycwang1110.chatgpt.site/#/museum) | 通过品牌时间线和代表机型了解摄影器材的发展。 |
| [光学实验室](https://nicam-photography.ycwang1110.chatgpt.site/#/labs) | 调整参数，观察光圈与景深、快门与运动、焦距与画幅三组关系。 |
| [摄影知识](https://nicam-photography.ycwang1110.chatgpt.site/#/knowledge) | 阅读 20 篇带实拍图例和练习的摄影课程。 |

## 目录覆盖与资料说明

- **197 款相机**，包括 195 款数码相机及哈苏 500C/M、奥林巴斯 OM-1 MD 两款胶片相机。覆盖佳能、尼康、索尼、富士、徕卡、哈苏、松下、奥林巴斯／OM SYSTEM、宾得和理光。
- **1,026 条镜头档案**，覆盖佳能、尼康、索尼的多个原厂卡口。其中 820 条有实物照片，770 条有可核实的人民币参考价。
- 照片标有原始出处，收录的授权照片保留署名和许可信息。参考价标注首发价、官方商城价或二手挂牌价等口径，外币价格注明折算基准。部分历史型号、规格、图片和价格仍待补充。详见[镜头目录与价格资料](https://github.com/Ethan-codeer/NiCam-/blob/feat/lens-catalog/docs/LENS-CATALOG.md)。

## 本地运行

项目使用 React、TypeScript 和 Vite，采用 hash 路由。建议使用 Node.js 22 或更新的 LTS 版本。

```sh
git clone --branch feat/lens-catalog https://github.com/Ethan-codeer/NiCam-.git
cd NiCam-
npm ci
npm run dev
```

打开终端显示的本地地址。运行测试和生产构建的命令如下。

```sh
npm test
npm run build
```

静态构建输出到 `dist/`。线上版本托管于 ChatGPT Sites，站点配置在 `.openai/hosting.json`。

## 维护数据

| 路径 | 内容 |
| --- | --- |
| `src/cameras/` | 按型号维护相机档案，涵盖成像介质、基础参数和分组规格。 |
| `src/camera-order.json`、`src/camera-release-dates.json` | 相机目录顺序与有出处的发布或上市日期。 |
| `src/lenses.json`、`src/equipment-prices.json` | 镜头档案及相机和镜头的参考价格。 |
| `src/photos.json`、`src/lens-photos.json`、`src/lens-source-photos.json` | 相机和镜头的实物照片索引与来源。 |
| `src/lessons/` | 摄影课程正文和图例信息。 |

安装、开发、测试和构建时会运行 `scripts/build-catalog.mjs`，用源档案生成运行时目录和校验所需的批次文件。维护相机数据时修改逐款源文件，并按需用 `npm run catalog:build` 重新生成目录。

[项目架构](https://github.com/Ethan-codeer/NiCam-/blob/feat/lens-catalog/docs/ARCHITECTURE.md) · [设计规范](https://github.com/Ethan-codeer/NiCam-/blob/feat/lens-catalog/docs/DESIGN.md) · [数据接口](https://github.com/Ethan-codeer/NiCam-/blob/feat/lens-catalog/docs/DIGITAL-CONTRACT.md)
