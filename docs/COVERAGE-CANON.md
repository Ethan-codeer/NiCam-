# Canon 数码相机覆盖台账

截至2026-11-13，本文件记录的是已核实批次与官方目录发现清单，不代表已完成全部佳能数码相机。

## 官方目录发现清单

来源：[Canon Camera Museum 全相机索引](https://global.canon/en/c-museum/camera.html?s=dslr)。索引HTML同时包含多个相机类别；只纳入产品URL为 `dslr*.html`（可换镜头数码相机）和 `dcc*.html`（小型数码相机）的条目，未把胶片、模拟摄像机或数码摄像机混入静态数码相机数量。

已逐一读取325个官方产品页的地区型号标题，输出 [机器可读目录](camera-inventory/canon.json)：326款实体型号，其中240款小型数码相机、86款可换镜头数码相机。EOS 5DS与EOS 5DS R虽共用一个官方页面，仍分别计为两款实体机型。这个数字只是本次官方档案索引的发现数，不是佳能全部历史产品的最终总数；EOS R6 Mark III已在本站详列，但该档案索引暂未收录。

目录中的 `aliases` 只来自对应官方产品页上明确列出的地区名称。EOS Kiss／Rebel／数字D型号及 IXY／ELPH／IXUS属于同一官方产品页时合并记录；EOS 250D与200D II、EOS 2000D与1500D同理。未凭相似外观推断别名。不同代的PowerShot S100 DIGITAL ELPH与PowerShot S100保留不同ID。

## 本批次完成的20款

EOS 5D、5D Mark II、5D Mark III、6D、7D、7D Mark II、70D、80D、60D、50D、40D、30D、20D、10D、M、M2、M3、M5、M6、M50。

前19款直接读取对应Canon Camera Museum简体中文规格表，全部参数行带具体官方产品页URL；EOS M50读取该页链接的[官方中文帮助指南规格章节](https://global.canon/ja/c-museum/wp-content/uploads/2019/03/dslr874_zh.pdf)第85–91页，并以[欧洲官方规格表](https://www.canon-europe.com/cameras/eos-m50/specifications/)核对视频分辨率与帧率。每款9–23组、34–142项中文参数，保留RAW、CMOS、EF-M等技术名称。上市年份、有效像素与三轴尺寸均从各机官方规格取得；连拍驱动／对焦模式、视频尺寸对应帧率、缓存测试条件、ISO扩展条件等保留在数值或条件字段中。旧款无视频功能的机型未虚构视频参数。

照片来源、作者、授权、尺寸与修改说明由独立照片元数据记录；机身规格来源不承担照片授权证明。

## 未完成与下一批优先级

上述326款目录中，目前有39款与本站已详列的40款Canon机型对应，剩余287款属于发现清单，尚不具备本项目要求的逐行详细参数与经核对的本地授权照片。目录记录不能替代详细相机记录。

优先补全剩余EOS：D30、D60、D2000、D6000、DCS 1／3；EOS-1D／1Ds／1D X全部代际；300D至800D、1000D至1300D、100D／200D、750D／760D／77D；20Da／60Da；5DS／5DS R；EOS M10／M100／M200／M50 Mark II／M6 Mark II；EOS Ra、R50 V。EOS 4000D等区域产品还需从官方现售／支持目录补查，避免把博物馆索引误当最终全集。

小型数码相机240款仍为待办：PowerShot G、S、SX、A、Pro系列，DIGITAL ELPH／IXUS／IXY地区型号，早期PowerShot 30／30T／350／600／600N与CE300，以及PowerShot V1／V10等。下一步应按官方产品页分批核对规格与实物照片；同名跨代、地区别名及特殊版本必须继续做实体去重。
