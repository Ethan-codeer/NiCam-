# 镜头目录与价格资料

镜头入口为 `#/catalog/lenses`，器材档案的网址为 `#/lens/<id>`。全站搜索、收藏和对比都使用镜头与相机各自的器材 ID。镜头可按品牌、卡口、覆盖画幅、类型和发布年代筛选。

## 目录范围与维护

- 佳能收录博物馆中可区分型号的原厂镜头，包括早期螺口、R、FL、FD、EF、EF-S、EF-M、RF、RF-S 及部分电影镜头，并补充近期 RF 型号。[佳能相机博物馆](https://global.canon/en/c-museum/lens.html)
- 尼康收录 Z、F、Nikon 1 和 Nikon S 卡口镜头。早期 F 卡口列表中的 AI、AI-S 等外观和机械修订有时共用同一型号档案，版本标记保存在规格中。[尼康 Z 卡口产品](https://imaging.nikon.com/imaging/lineup/lens/z-mount/) · [F 卡口目录](https://en.wikipedia.org/wiki/Nikon_F-mount) · [Nikon 1 卡口目录](https://en.wikipedia.org/wiki/Nikon_1-mount) · [Nikon S 卡口目录](https://en.wikipedia.org/wiki/Nikon_S-mount)
- 索尼收录 E、A 卡口原厂型号。与索尼联合品牌标示的镜头按索尼产品型号收录。[索尼 E 卡口目录](https://www.sony.jp/ichigan/lineup/e-lens.html) · [E 卡口型号表](https://en.wikipedia.org/wiki/List_of_Sony_E-mount_lenses) · [索尼 A 卡口产品页示例](https://www.sony.jp/ichigan/products/SAL2470Z2/)

镜头记录位于 `src/lenses.json`。每个规格分组的参数保留来源链接。型号和规格来自汇总目录时标为待核验。当前覆盖以这些目录所载型号为准，早期版本和部分专用产品仍需逐项核对。维基百科目录所载数据按页注明来源并整理了字段和标示，相关来源页面采用 CC BY-SA 许可。

镜头照片记录位于 `src/lens-photos.json`，照片保存在 `public/lenses`。照片逐张保留署名、原始页面和许可证，调整尺寸后以 WebP 保存。厂商与 MPB 原站产品图的链接记录在 `src/lens-source-photos.json`，页面附上原始产品页。尚无可核实照片的条目显示待补充状态。[图片索引及许可](https://github.com/kapsikkum/camera-gear-database/blob/05f34baf69747263e278295179f7687d630cb51d/images/CREDITS.csv)

## 镜头系列与三元昵称

卡片和档案在一行内显示适用的原厂系列，例如佳能 L、尼康 NIKKOR S-Line、索尼 G 大师和 G 镜头，以及索尼蔡司 ZA。三元昵称按品牌、卡口、全画幅覆盖、焦段和恒定光圈判断，适用于所列组合及其同规格代次。大三元为常见的 F2.8 广角、标准与长焦组合，小三元为常见的 F4 组合。尼康 Z 的 17–28、28–75 和 70–180mm F2.8 轻量组合使用摄影媒体常用的「中三元」。[佳能 RF 大三元](https://www.canon.com.cn/product/rf70200f28lis/index.html) · [佳能 RF 小三元](https://www.canon.com.cn/info/products/2427.html) · [索尼 G 大师大三元](https://www.sonystyle.com.cn/minisite/di/lenses/dasanyuan/index.htm) · [索尼 F4 小三元](https://www.sony.com.cn/content/sonyportal/zh-cn/cms/newscenter/product/2023/20230809-1.html) · [尼康 Z 双套 F2.8 组合](https://www.nikon.co.uk/en_GB/learn-and-explore/magazine/gear/what-are-trinity-lenses) · [尼康 Z 中三元](https://info.xitek.com/reviews/202307/13-364598_9.html)

## 人民币参考价

`src/equipment-prices.json` 按器材 ID 保存有出处的原币金额、价格口径及来源，同时可保存二手挂牌范围和采集日期。中国商店或发布稿的人民币价格直接显示。美元、日元和欧元价格按 2026 年 12 月 1 日中间价折算，四舍五入到元。首发价、建议零售价、官方商城挂牌价和二手挂牌价均注明口径。缺少可靠价格时，页面显示「暂无可核实价格」。[人民币汇率中间价](https://www.chinamoney.com.cn/chinese/bkccpr/index.html?tab=2)
