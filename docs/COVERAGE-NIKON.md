# 尼康数码相机覆盖审计

核对日期：2026-11-13。目标包括数码单反、Z 卡口与 Nikon 1 无反、COOLPIX 固定镜头数码相机；不包括胶片机。

本批新增20台数码单反，每台7～8组、41～46条简体中文参数。发行年份未从本次规格页验证，因此保留 null。规格来自实际读取的各型号尼康日本官方规格页。

## 已读取的官方目录

- https://nij.nikon.com/products/discontinue_slr/ （仅数码分类104010，明确排除胶片分类104020）
- https://nij.nikon.com/products/discontinue_mirrorless/ （包含11台Nikon 1的静态条目）
- https://nij.nikon.com/products/discontinue_compact/
- https://nij.nikon.com/products/discontinue_cdsc/
- https://nij.nikon.com/products/slr/
- https://nij.nikon.com/products/mirrorless/
- https://nij.nikon.com/products/cdsc/

目录采用动态加载。本次按该站公开 page_category.js 的实际产品接口读取分类104010、108010～108060、1050、1030、1010，并翻页至空页。1060接口返回404，Nikon 1改由官方目录静态条目读取。官方条目与现有已核实型号合并、按机型去重后发现152个型号；这是已发现清单，不能等同于尼康历史数码相机总数。

完整可合并清单位于 camera-inventory/nikon.json，每项含id、name、aliases、sourceUrl、category。目录仅证明机型存在，不代表全部规格及照片已补齐。

## 当前发现但尚未完成参数与照片的机型

### Nikon 1无反相机

Nikon 1 J5、Nikon 1 J4、Nikon 1 J3、Nikon 1 J2、Nikon 1 J1、Nikon 1 S2、Nikon 1 S1、Nikon 1 V3、Nikon 1 V2、Nikon 1 V1、Nikon 1 AW1

### Z卡口无反相机

Nikon Z50II、Nikon Z6III、Nikon Z5II、Nikon Z5IIC

### 单反相机

Nikon Df、Nikon D810A、Nikon D800E、Nikon D5000、Nikon D3000

### 固定镜头数码相机

Nikon COOLPIX A、Nikon COOLPIX A1000、Nikon COOLPIX A900、Nikon COOLPIX A300、Nikon COOLPIX A100、Nikon COOLPIX A10、Nikon COOLPIX B700、Nikon COOLPIX B600、Nikon COOLPIX B500、Nikon COOLPIX P1100、Nikon COOLPIX W300、Nikon COOLPIX W150、Nikon COOLPIX W100、Nikon COOLPIX AW130、Nikon COOLPIX AW120、Nikon COOLPIX AW110、Nikon COOLPIX AW100、Nikon COOLPIX L820、Nikon COOLPIX L810、Nikon COOLPIX L610、Nikon COOLPIX L120、Nikon COOLPIX L32、Nikon COOLPIX L30、Nikon COOLPIX L28、Nikon COOLPIX L26、Nikon COOLPIX L23、Nikon COOLPIX P7800、Nikon COOLPIX P7700、Nikon COOLPIX P7100、Nikon COOLPIX P7000、Nikon COOLPIX P6000、Nikon COOLPIX P5100、Nikon COOLPIX P5000、Nikon COOLPIX P1000、Nikon COOLPIX P900、Nikon COOLPIX P610、Nikon COOLPIX P600、Nikon COOLPIX P520、Nikon COOLPIX P510、Nikon COOLPIX P500、Nikon COOLPIX P340、Nikon COOLPIX P330、Nikon COOLPIX P310、Nikon COOLPIX P300、Nikon COOLPIX S9900、Nikon COOLPIX S9700、Nikon COOLPIX S9500、Nikon COOLPIX S9400、Nikon COOLPIX S9300、Nikon COOLPIX S9100、Nikon COOLPIX S8200、Nikon COOLPIX S8100、Nikon COOLPIX S8000、Nikon COOLPIX S7000、Nikon COOLPIX S6900、Nikon COOLPIX S6800、Nikon COOLPIX S6600、Nikon COOLPIX S6500、Nikon COOLPIX S6400、Nikon COOLPIX S6300、Nikon COOLPIX S6200、Nikon COOLPIX S6100、Nikon COOLPIX S6000、Nikon COOLPIX S5200、Nikon COOLPIX S5100、Nikon COOLPIX S4300、Nikon COOLPIX S4000、Nikon COOLPIX S3600、Nikon COOLPIX S3500、Nikon COOLPIX S3300、Nikon COOLPIX S3100、Nikon COOLPIX S2900、Nikon COOLPIX S1200pj、Nikon COOLPIX S800c、Nikon COOLPIX S100、Nikon COOLPIX S80、Nikon COOLPIX S33、Nikon COOLPIX S32、Nikon COOLPIX S31、Nikon COOLPIX S30、Nikon COOLPIX S02、Nikon COOLPIX S01

## 仍需继续审计的历史范围

D1、D1H、D1X、D2H、D2Hs、D2X、D2Xs、D50、D100、D200 等早期型号的旧版 /products/lineup/slr/.../spec.html 路径可能静默重定向到通用产品首页。不能把这种通用页当成型号规格证据；应改查下载中心的官方使用手册、历史发布稿与海外官网存档。

COOLPIX的早期三位/四位数字机型、未在现行日本旧产品目录列出的S/P/L/AW机型、地区别名及特殊版本仍需对照官方手册目录逐项审计。本次动态目录不是完整历史名录，因此不声称已收录全部尼康数码相机。

后续每台机型应在官方资料与确切型号实拍照片均核实后，才加入展示目录。照片由专门批次独立核对Commons作者、许可证、源文件及WebP尺寸。
