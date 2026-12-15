# Mars3D 数据服务URL地址映射记录表

 
各位 Mars3D 用户：

感谢大家长期以来的支持。为提供更稳定、更快速的数据服务，Mars3D 演示数据已完成整体升级，统一迁移到新地址：

> **https://server.mars3d.cn/mars3d-server/**

旧数据域名 **data.mars3d.cn 将于 2026-12-14 23:59:59 停用**。停用后，所有指向该域名的瓦片、模型、图片、GeoJSON 等资源都将无法加载，请在此之前完成项目中的地址替换。

本通知适用于在项目中使用 Mars3D 公开演示数据（`data.mars3d.cn`）的开发者；只使用自建数据服务的项目不受影响。

> 说明：本文档及示例工程只提供这一个演示 token，无需申请，可直接用于学习与演示；正式项目如需要数据服务，建议自行离线部署一套自己的服务，或使用 Mars3D Server 管理自己的数据。

---

## 一、需要迁移的地址

请在项目代码、`config.json`、图层清单和 studio 导出配置中搜索以下写法：

- `//data.mars3d.cn/...`、`http://data.mars3d.cn/...`、`https://data.mars3d.cn/...`
- `{mars3d_data}` 占位符（其替换基址就是 `https://data.mars3d.cn`）
- 从示例工程、旧文档中复制、仍指向 `data.mars3d.cn` 的数据地址

> ⚠️ 新服务**不是简单换域名**：目录结构和部分文件名都变了，必须按下面的对照表改路径。

## 二、三步完成迁移

1. **搜**：全局搜索 `data.mars3d.cn` 和 `{mars3d_data}`，把所有引用列出来。
2. **改**：按第三节对照表替换地址；模型按第五节与附录 A；需要 key 的补 `?key=`（地址已有其他参数时用 `&key=`）。
3. **验**：运行项目，浏览器 Network 中不应再出现 `data.mars3d.cn`；瓦片、模型、服务请求应为 200；返回 401 说明缺少 key 或 key 无效。

## 三、新旧地址对照表

新服务统一前缀（下文用 `{server_origin}` 表示）：

```text
{server_origin} = https://server.mars3d.cn
数据服务根地址  = {server_origin}/mars3d-server
```

| 类型 | 旧地址 | 新地址 | 需要 key |
| --- | --- | --- | --- |
| 三维瓦片（3DTiles） | `//data.mars3d.cn/3dtiles/{数据集}/tileset.json` | `{server_origin}/mars3d-server/tileset/{数据集}/tileset.json?key={server_token}` | 需要 |
| 模型（glTF / GLB） | `//data.mars3d.cn/gltf/...` | `{server_origin}/mars3d-server/model/...?key={server_token}` | 需要 |
| 地形 | `//data.mars3d.cn/terrain` | `{server_origin}/mars3d-server/terrain/dem12/?key={server_token}` | 需要 |
| 图片、图标、缩略图 | `//data.mars3d.cn/img/...` | `{server_origin}/mars3d-server/file/image/...` | 不需要 |
| 视频 | `//data.mars3d.cn/file/video/...` | `{server_origin}/mars3d-server/file/video/...` | 不需要 |
| GeoJSON | `//data.mars3d.cn/file/geojson/...` | `{server_origin}/mars3d-server/file/vector/geojson/...` | 不需要 |
| 行政区 GeoJSON | `//data.mars3d.cn/file/geojson/areas/...` | `{server_origin}/mars3d-server/file/vector/geojson/areas/...` | 不需要 |
| 标绘数据 | `//data.mars3d.cn/file/geojson/mars3d-draw.json` | `{server_origin}/mars3d-server/file/vector/graphic/mars3d-draw.json` | 不需要 |
| CZML | `//data.mars3d.cn/file/czml/...` | `{server_origin}/mars3d-server/file/vector/czml/...` | 不需要 |
| 业务数据（台风、风场、洪水等） | `//data.mars3d.cn/file/apidemo/...` | `{server_origin}/mars3d-server/file/vector/apidata/...` | 不需要 |
| SHP | `//data.mars3d.cn/file/shp/...` | `{server_origin}/mars3d-server/file/archive/shp/...` | 不需要 |
| 地质瓦片 | `//data.mars3d.cn/tile/dizhiChina/{z}/{x}/{y}.png` | `{server_origin}/mars3d-server/xyz/china/dizhi/{z}/{x}/{y}?key={server_token}` | 需要 |
| ArcGIS 切片缓存 | `//data.mars3d.cn/arcgis_cache/hfgh/...` | `{server_origin}/mars3d-server/file/image/arcgis-cache/hfgh/...` | 不需要 |
| WMS | `//server.mars3d.cn/geoserver/mars/wms`（`layers: "mars:xxx"`） | `{server_origin}/mars3d-server/wms/hefei/{服务名}?key={server_token}`（`layers: "{服务名}"`） | 需要 |
| WFS | `//server.mars3d.cn/geoserver/mars/ows` | `{server_origin}/mars3d-server/wfs/hefei/{服务名}?key={server_token}` | 需要 |
| ArcGIS 服务 | `//server.mars3d.cn/arcgis/rest/services/mars/hefei/MapServer` | `{server_origin}/mars3d-server/arcgis/hefei/{服务名}/MapServer?key={server_token}` | 需要 |
| PBF（MVT） | 旧 GeoServer TMS 地址 | `{server_origin}/mars3d-server/mvt/hefei/{服务名}/{z}/{x}/{y}.pbf?key={server_token}` | 需要 |
| 代理 | `//server.mars3d.cn/proxy/` | `{server_origin}/mars3d-server/proxy/` | 不需要 |

几点说明：

- `3dtiles` 目录在新服务中叫 `tileset`，文件名 `tileset.json` 不变。
- `layers` 参数直接写服务名本身，不再带 `mars:` 前缀。
- 旧 ArcGIS 的 `MapServer/1`、`MapServer/24` 等图层 id 不能照抄，新服务按 `MapServer/0` 或实际图层处理。

## 四、地址怎么写

### 方式一：直接写完整地址（最省事）

```text
https://server.mars3d.cn/mars3d-server/tileset/jzw-hefei/tileset.json?key=mk_zYKA6rEBEgSYmZLbo3GAce3BFvHujckd
```

### 方式二：用占位符（推荐，切换环境不用改代码）

在 `config.json` 或 `mapOptions` 中配置：

```json
"templateValues": {
  "server_origin": "https://server.mars3d.cn",
  "server_token": "mk_zYKA6rEBEgSYmZLbo3GAce3BFvHujckd"
}
```

图层和配置里直接引用，SDK 会在创建地图时自动解析：

```json
{
  "type": "tileset",
  "name": "合肥市区",
  "url": "{server_origin}/mars3d-server/tileset/jzw-hefei/tileset.json?key={server_token}"
}
```

> 注意：`{server_origin}` 只在 `config.json`、`mapOptions`、图层 `url` 这类**创建地图前**的配置里由 SDK 解析；函数里的 `fetch` 不会解析占位符，请用下面的写法。

### 方式三：代码运行时拼接

```js
const url = `${server_origin}/mars3d-server/file/vector/geojson/areas/340000_full.json`
// 也可以直接写完整地址
```

### key（token）规则

- 需要 key：3DTiles、模型、地形、地质瓦片、WMS / WFS / WMTS / PBF / ArcGIS 服务；
- 不需要 key：图片、视频、GeoJSON、CZML、SHP 等静态文件；
- 地址已有其他查询参数时用 `&key=`，避免重复 `?`；
- 本文档和示例工程只提供这一个演示 token，无需申请；建议放在 `templateValues` 中统一配置，不要散落在业务代码里；
- 正式项目如需要自己的数据，建议自行离线部署一套数据服务，或使用 [Mars3D Server](http://mars3d.cn/product-server.html) 管理自己的数据。

## 五、模型地址：不能只换域名

旧模型统一放在 `gltf/` 下，新服务按业务分类重组为 `model/`，不少模型也从 `.gltf` 转成了 `.glb`。新旧地址**不是一一对应**，不能做前缀替换。

- 查看全部模型：`https://server.mars3d.cn/mars3d-server/model/?f=tree&key=mk_zYKA6rEBEgSYmZLbo3GAce3BFvHujckd`
- 常用模型的新旧对照见 **附录 A**，请按模型含义选择，不要机械照抄旧文件名。

示例：

```diff
- https://data.mars3d.cn/gltf/mars/qiche.gltf
+ https://server.mars3d.cn/mars3d-server/model/vehicle/car.glb?key=mk_zYKA6rEBEgSYmZLbo3GAce3BFvHujckd
```

## 六、WMS / WFS / ArcGIS / PBF 服务

旧演示服务 `server.mars3d.cn/geoserver/...`、`server.mars3d.cn/arcgis/rest/...` 也已停用，统一改为 `mars3d-server` 下的对应路径，并且需要 key：

| 服务 | 新地址写法 | 备注 |
| --- | --- | --- |
| WMS | `{server_origin}/mars3d-server/wms/hefei/{服务名}?key={server_token}` | `layers` 填服务名 |
| WFS | `{server_origin}/mars3d-server/wfs/hefei/{服务名}?key={server_token}` | `layer` 填服务名 |
| ArcGIS | `{server_origin}/mars3d-server/arcgis/hefei/{服务名}/MapServer?key={server_token}` | 单图层用 `MapServer/0` |
| PBF | `{server_origin}/mars3d-server/mvt/hefei/{服务名}/{z}/{x}/{y}.pbf?key={server_token}` | `{-y}` 改为 `{y}` |
| 代理 | `{server_origin}/mars3d-server/proxy/` | 转发地址写在子路径后 |

当前新服务提供的合肥演示服务有：`guihua`（规划用地）、`guidao`（轨道交通）、`shequ`（社区面）、`xiangmu`（项目设施点）、`jianzhuwu`（建筑物）、`img`（影像）。服务名以实际清单为准，可用附录 B 的接口查询。

## 七、迁移自检

- [ ] 代码和配置中搜索 `data.mars3d.cn`，结果为 0
- [ ] `{mars3d_data}` 已按新目录逐条改写，不是只换了基址
- [ ] 3DTiles、模型、地形、WMS / WFS / PBF / ArcGIS 地址都带了 `key`
- [ ] 浏览器 Network 中没有 404、401，也没有 `{server_origin}` 字面量请求
- [ ] 至少各打开一个三维瓦片、模型、图片/视频、WMS / PBF / ArcGIS 示例，确认显示正常

## 八、常见问题

**Q1：我只把域名换成 server.mars3d.cn，为什么还是 404？**
新服务的目录结构变了（例如 `/file/geojson/` 变成 `/file/vector/geojson/`，`/3dtiles/` 变成 `/tileset/`），必须按第三节对照表一并修改路径。

**Q2：请求返回 401 是什么原因？**
该资源需要 key。请检查是否带上了 `?key=mk_zYKA6rEBEgSYmZLbo3GAce3BFvHujckd`；如果地址原本已有查询参数，应使用 `&key=`。

**Q3：2026 年 12 月 14 日之后旧地址还能访问吗？**
不能。停用后 `data.mars3d.cn` 不再提供数据服务，引用旧地址的图层会加载失败。

**Q4：旧数据在新服务里找不到怎么办？**
部分历史数据（如部分 KML、个别业务 JSON）没有迁移到新服务，示例中已相应调整。如果你的项目依赖这些数据，请联系我们确认，不要继续引用旧域名。

**Q5：token 需要申请吗？从哪里获取？**
不需要申请。本文档和示例工程只提供这一个演示 token：`mk_zYKA6rEBEgSYmZLbo3GAce3BFvHujckd`，可直接用于学习和演示。正式项目如需要自己的数据，建议自行离线部署一套数据服务，或使用 [Mars3D Server](http://mars3d.cn/product-server.html) 管理自己的数据。

**Q6：配置里用的是 `{mars3d_data}`，直接把基址换成新域名可以吗？**
不可以。旧占位符后面的路径也要按第三节逐条改写（如 `file/geojson/`、`gltf/`、`img/` 的目录都变了）。新配置建议改用 `{server_origin}`。

---

## 附录 A：模型新旧路径对照表

旧地址完整写法为 `https://data.mars3d.cn/gltf/<旧路径>`，新地址完整写法为 `{server_origin}/mars3d-server/model/<新路径>?key={server_token}`。

| 旧路径（`gltf/` 后） | 新路径（`model/` 后） |
| --- | --- |
| `mars/feiji.glb` | `aircraft/airplane.glb` |
| `mars/wrj.glb` | `aircraft/drone.glb`（无人机；个别示例改用 `vehicle/car.glb`） |
| `sample/PointCloudWave/PointCloudWave.glb` | `aircraft/drone.glb`（点云飞机示例） |
| `mars/zhanji.glb` | `aircraft/fighter.glb` |
| `sample/launchvehicle/launchvehicle.glb` | `aircraft/launchvehicle.glb` |
| `mars/qiche.gltf` | `vehicle/car.glb`（小汽车；部分飞机示例改用 `aircraft/ma700.glb`） |
| `sample/GroundVehicle/GroundVehicle.glb` | `aircraft/ma700.glb` |
| `mars/MQ-9-Predator.glb` | `aircraft/mq9drone.glb` |
| `mars/dajiang/dajiang.gltf` | `aircraft/multirotordrone.glb` |
| `mars/weixin.gltf` | `aircraft/satellite.glb` |
| `mars/leida.glb` | `aircraft/satelliteradarstation.glb` |
| `mars/dikuai/c1.gltf` | `building/cityblockc1.glb` |
| `mars/dikuai/c2.gltf` | `building/cityblockc2.glb` |
| `mars/dikuai/c3.gltf` | `building/cityblockc3.glb` |
| `mars/dikuai/d1.gltf` | `building/cityblockd1.glb` |
| `imap/171112f22bf34b09a80dfe36b7a2c3ce/gltf/gltf2.gltf` | `building/commercialbuilding39.glb` |
| `mars/floor/floor.glb` | `building/floorplan.glb` |
| `mars/floor/top.glb` | `building/floortop.glb` |
| `mars/shanghai/jinmaodasha/scene.gltf` | `building/jinmaotower.glb` |
| `mars/shanghai/dongfangmingzhu/scene.gltf` | `building/orientalpearl.glb` |
| `mars/shanghai/pudong/scene.gltf` | `building/shanghaipudong.glb` |
| `mars/shanghai/shanghaizhongxin/scene.gltf` | `building/shanghaitower.glb` |
| `mars/shanghai/huanqiujingrong/scene.gltf` | `building/worldfinancialcenter.glb` |
| `mars/car/tufangche.glb` | `vehicle/earthmover.glb` |
| `mars/car/wajueji.glb` | `vehicle/excavator.glb` |
| `mars/firedrill/xiaofangche.gltf` | `vehicle/firetruck.glb` |
| `mars/firedrill/xiaofangche2.gltf` | `vehicle/firetruck2.glb` |
| `mars/jingche/jingche.gltf` | `vehicle/policecar.glb` |
| `mars/railway/bridge.glb` | `railway/bridgepier.glb` |
| `mars/railway/jiazi.glb` | `railway/catenarymast.glb` |
| `mars/train/body.glb` | `railway/highspeedcarriage.glb` |
| `mars/train/heada.glb` | `railway/highspeedlocomotive.glb` |
| `mars/railway/railway.glb` | `railway/railwayembankment.glb` |
| `mars/taiyang/taiyang.gltf` | `energy/solarpanel.glb` |
| `mars/tower/tower-500kV.glb` | `energy/transmissiontower500kv.glb` |
| `mars/tower/tower-jyz.glb` | `energy/transmissiontowerjyz.glb` |
| `mars/fengche.gltf` | `energy/windturbine.glb` |
| `mars/man/walk.gltf` | `people/pedestrian.glb` |
| `mars/man/running.glb` | `people/runningperson.glb` |
| `imap/a64cb3926a024fd8bc2638da6f7ebe32/gltf/gltf2.gltf` | `ship/militaryequipment8.glb` |
| `mars/zhamen.glb` | `ship/sluicegate.glb` |
| `mars/sign.gltf` | `city/signboard.glb` |
| `mars/zhui.glb` | `misc/cone.glb` |
| `imap/de07d417d587494291daccb7670609fb/gltf/gltf2.gltf` | `plant/tree5.glb` |
| `mars/sphere.gltf` | `example/sphere.glb` |

> 表中未列出的模型，请用 `model/?f=tree` 接口按名称查找；找不到时请联系我们，不要猜测路径。

## 附录 B：新服务数据清单接口

不确定新服务里有哪些数据、叫什么名字时，可直接请求以下清单（`mk_zYKA6rEBEgSYmZLbo3GAce3BFvHujckd` 即本文提供的演示 token，无需申请）：

```text
三维瓦片： https://server.mars3d.cn/mars3d-server/tileset/?f=list&key=mk_zYKA6rEBEgSYmZLbo3GAce3BFvHujckd
模型：     https://server.mars3d.cn/mars3d-server/model/?f=tree&key=mk_zYKA6rEBEgSYmZLbo3GAce3BFvHujckd
地形：     https://server.mars3d.cn/mars3d-server/terrain/?f=list&key=mk_zYKA6rEBEgSYmZLbo3GAce3BFvHujckd
瓦片：     https://server.mars3d.cn/mars3d-server/xyz/?f=list&key=mk_zYKA6rEBEgSYmZLbo3GAce3BFvHujckd
WMS：      https://server.mars3d.cn/mars3d-server/wms/hefei/?key=mk_zYKA6rEBEgSYmZLbo3GAce3BFvHujckd
WFS：      https://server.mars3d.cn/mars3d-server/wfs/hefei/?key=mk_zYKA6rEBEgSYmZLbo3GAce3BFvHujckd
ArcGIS：   https://server.mars3d.cn/mars3d-server/arcgis/hefei/?key=mk_zYKA6rEBEgSYmZLbo3GAce3BFvHujckd
PBF：      https://server.mars3d.cn/mars3d-server/mvt/hefei/?key=mk_zYKA6rEBEgSYmZLbo3GAce3BFvHujckd
```

返回结果为 JSON，包含每项数据的名称、类型、范围和可用服务地址，可直接对照使用。

## 附件

当前 功能示例 源码中的[config.json](../public/config/config.json) 或 各对应示例的 map.js中，均已经替换，可以直接参考。
