import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 31.838348, lng: 117.206494, alt: 752, heading: 359, pitch: -54 }
  }
}

// 初始化地图业务，生命周期钩子函数（必须）,框架在地图初始化完成后自动调用该函数
export function onMounted(mapInstance) {
  map = mapInstance // 记录map



  map.readyPromise.then(() => {
    console.log("map初始化完成", map)
    addWfsLayer()
  })
}

// 释放当前地图业务的生命周期函数,具体项目中时必须写onMounted的反向操作（如解绑事件、对象销毁、变量置空）
export function onUnmounted() {
  map = null
}

function addWfsLayer() {
  // 单体化图层【支持geoserver的wfs服务配置】
  const wfsLayer = new mars3d.layer.WfsLayer({
    name: "建筑物面",
    url: "https://server.mars3d.cn/mars3d-server/wfs/hefei/jianzhuwu?key=mk_zYKA6rEBEgSYmZLbo3GAce3BFvHujckd",
    layer: "jianzhuwu",
    parameters: {
      // 支持所有wfs的参数
      maxFeatures: 500
    },
    minimumLevel: 15,
    debuggerTileInfo: false,
    popup: "编号：{gml_id}<br />高度：{height}",
    symbol: {
      type: "polygonP",
      styleOptions: {
        // 单体化默认显示样式
        color: "rgba(255, 255, 255, 0.01)",
        clampToGround: true,
        classification: true,
        buffer: 2,
        // 单体化鼠标移入或单击后高亮的样式
        highlight: {
          // type: mars3d.EventType.click,
          color: "rgba(255,255,0,0.4)"
        }
      }
    },
    show: true
  })
  map.addLayer(wfsLayer)

  // 单体化图层【也支持arcgis的wfs服务配置】
  //  let wfsLayer = new mars3d.layer.ArcGisWfsLayer({
  //   name: "建筑物面矢量图层",
  //   url: "https://server.mars3d.cn/mars3d-server/arcgis/hefei/jianzhuwu/MapServer/0?key=mk_zYKA6rEBEgSYmZLbo3GAce3BFvHujckd",
  //   minimumLevel: 15,
  //   debuggerTileInfo: false,
  //   popup: "编号：{gml_id}<br />高度：{height}",
  //   symbol: {
  //     type: "polygonP",
  //     styleOptions: {
  //       // 单体化默认显示样式
  //       color: "rgba(255, 255, 255, 0.01)",
  //       clampToGround: true,
  //       classification: true,
  //       // 单体化鼠标移入或单击后高亮的样式
  //       highlight: {
  //         // type: mars3d.EventType.click,
  //         color: "rgba(255,255,0,0.4)"
  //       }
  //     }
  //   }
  // })
  // map.addLayer(wfsLayer)
}
