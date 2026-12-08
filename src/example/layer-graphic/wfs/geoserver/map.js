import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 31.798703, lng: 117.207366, alt: 2033, heading: 31, pitch: -29 }
  },
  terrain: {
    show: false
  },
  layers: [
    {
      name: "合肥教育点",
      type: "wfs",
      url: "https://server.mars3d.cn/mars3d-server/wfs/hefei/xiangmu?key=mk_zYKA6rEBEgSYmZLbo3GAce3BFvHujckd",
      layer: "xiangmu",
      parameters: {
        // 支持所有wfs的参数
        maxFeatures: 500
        // filter: `<Filter xmlns="http://www.opengis.net/ogc" xmlns:gml="http://www.opengis.net/gml">
        //   <And>
        //     <PropertyIsEqualTo>
        //       <PropertyName>举办者类型</PropertyName>
        //       <Literal>民办</Literal>
        //     </PropertyIsEqualTo>
        //     <Intersects>
        //       <PropertyName>the_geom</PropertyName>
        //       <gml:Polygon srsName="EPSG:4326">
        //         <gml:outerBoundaryIs>
        //           <gml:LinearRing>
        //             <gml:coordinates>{xmin},{ymin} {xmax},{ymin} {xmax},{ymax} {xmin},{ymax} {xmin},{ymin}</gml:coordinates>
        //           </gml:LinearRing>
        //         </gml:outerBoundaryIs>
        //       </gml:Polygon>
        //     </Intersects>
        //   </And>
        // </Filter>`
        // cql_filter: "minLevel<{level} and {level}<maxLevel" //可以数据加限定的最大最小层级字段，达到按不同层级显示数据的优化策略
      },
      minimumLevel: 13,
      debuggerTileInfo: false,
      symbol: {
        type: "billboardP",
        styleOptions: {
          image: "https://server.mars3d.cn/mars3d-server/file/image/marker/mark-red.png",
          verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
          scaleByDistance: true,
          scaleByDistance_far: 20000,
          scaleByDistance_farValue: 0.6,
          scaleByDistance_near: 1000,
          scaleByDistance_nearValue: 1,
          clampToGround: true,
          label: {
            text: "{项目名称}",
            font_size: 15,
            color: "#ffffff",
            outline: true,
            outlineColor: "#000000",
            pixelOffsetY: -30,
            distanceDisplayCondition: true,
            distanceDisplayCondition_far: 2000,
            distanceDisplayCondition_near: 0
          }
        }
      },
      popup: "all",
      show: true
    }
  ]
}

// 初始化地图业务，生命周期钩子函数（必须）,框架在地图初始化完成后自动调用该函数
export function onMounted(mapInstance) {
  map = mapInstance // 记录首次创建的map
  map.basemap = 2017 // 蓝色底图

  addWmsLayer()
}

// 释放当前地图业务的生命周期函数,具体项目中时必须写onMounted的反向操作（如解绑事件、对象销毁、变量置空）
export function onUnmounted() {
  map = null
}
/**
 * WFS图层
 *
 * @returns {void} 无
 */
function addWmsLayer() {
  const changeLevel = 15

  // 瓦片图，参考用
  const tileLayer = new mars3d.layer.WmsLayer({
    name: "建筑物面WMS",
    type: "wms",
    url: "https://server.mars3d.cn/mars3d-server/wms/hefei/jianzhuwu?key=mk_zYKA6rEBEgSYmZLbo3GAce3BFvHujckd",
    layers: "jianzhuwu",
    crs: "EPSG:4326",
    parameters: {
      transparent: "true",
      format: "image/png"
    },
    maximumLevel: changeLevel - 1,
    maximumTerrainLevel: changeLevel - 1,
    popup: "编号：{gml_id}<br />高度：{height}",
    show: true
  })
  map.addLayer(tileLayer)

  const wfsLayer = new mars3d.layer.WfsLayer({
    name: "建筑物面WFS",
    url: "https://server.mars3d.cn/mars3d-server/wfs/hefei/jianzhuwu?key=mk_zYKA6rEBEgSYmZLbo3GAce3BFvHujckd",
    layer: "jianzhuwu",
    parameters: {
      // 支持所有wfs的参数
      maxFeatures: 210
    },
    minimumLevel: changeLevel,
    maxCacheCount: 1000, // 记录临时缓存数据的最大数据量(有缓存的瓦片不再二次请求), 0时不记录
    symbol: {
      type: "polygonP",
      styleOptions: {
        color: "#00469c",
        outline: false,
        opacity: 1
      }
    },
    buildings: {
      height: "{height}"
    },
    debuggerTileInfo: false,
    popup: "编号：{gml_id}<br />高度：{height}",
    show: true
  })
  map.addLayer(wfsLayer)

  // 绑定事件
  wfsLayer.on(mars3d.EventType.click, function (event) {
    console.log("单击了图层", event)
  })

  let timeTik
  let count = 0
  wfsLayer.on(mars3d.EventType.update, function (event) {
    count++
    console.log(`图层内数据更新了`, count, event)

    clearTimeout(timeTik)
    timeTik = setTimeout(() => {
      if (!wfsLayer.isLoading) {
        console.log(`本批次数据加载完成`, count)
        count = 0
      }
    }, 1000)
  })
}

// 图层状态 在组件中进行管理的图层
export function getManagerLayer() {
  return map.getLayerByAttr("建筑物面WFS", "name")
}

// 需要自定义bbox参数时参考
// const _queryGridData_old = mars3d.layer.WfsLayer.prototype.queryGridData
// mars3d.layer.WfsLayer.prototype.queryGridData = function (grid) {
//   this.options.parameters.bbox = grid.extent.ymin + "," + grid.extent.xmin + "," + grid.extent.ymax + "," + grid.extent.xmax
//   return _queryGridData_old.bind(this)(grid)
// }
