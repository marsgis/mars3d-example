import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 31.249901, lng: 115.7937, alt: 2676583.1, heading: 360, pitch: -88 }
  },
  // 方式1：在创建地球前的参数中配置
  basemaps: [
    {
      name: "天地图影像",
      icon: "https://server.mars3d.cn/mars3d-server/file/image/thumbnail/basemap/tdt_img.png",
      type: "tdt",
      layer: "img_d",
      show: true
    },
    {
      name: "山西天地图",
      icon: "https://server.mars3d.cn/mars3d-server/file/image/thumbnail/basemap/my_night.png",
      type: "wmts",
      url: "http://shanxi.tianditu.gov.cn/service/SX_DOM/wmts",
      layer: "WD_DOM",
      format: "image/tile",
      tileMatrixSetID: "Matrix_WD_DOM_1",
      crs: "EPSG:4490",
      proxy: "https://server.mars3d.cn/mars3d-server/proxy/", // 代理服务，解决跨域问题
      show: false
    },
    {
      name: "geoserver",
      url: "http://localhost:8080/geoserver/ne/gwc/service/wmts",
      layer: "ne:world",
      type: "wmts",
      show: false
    },
    {
      name: "单张图片",
      icon: "https://server.mars3d.cn/mars3d-server/file/image/thumbnail/basemap/offline.png",
      type: "image",
      url: "https://server.mars3d.cn/mars3d-server/file/image/map/world/world.jpg",
      show: false
    }
  ],
  layers: [
    // {
    //   name: "瓦片测试信息",
    //   type: "tileinfo",
    //   color: "rgba(255,255,0,0.6)",
    //   show: true
    // }
  ]
}

// 初始化地图业务，生命周期钩子函数（必须）,框架在地图初始化完成后自动调用该函数
export function onMounted(mapInstance) {
  map = mapInstance // 记录首次创建的map
}

// 释放当前地图业务的生命周期函数,具体项目中时必须写onMounted的反向操作（如解绑事件、对象销毁、变量置空）
export function onUnmounted() {
  map = null
}

// 叠加的图层
let tileLayer
export function addTileLayer() {
  removeTileLayer()

  map.setCameraView({ lat: 31.528964, lng: 117.245717, alt: 81718, heading: 0, pitch: -67 })

  // 方式2：在创建地球后调用addLayer添加图层(直接new对应type类型的图层类)
  tileLayer = new mars3d.layer.WmtsLayer({
    url: "https://server.mars3d.cn/mars3d-server/wmts/hefei/img?key=mk_zYKA6rEBEgSYmZLbo3GAce3BFvHujckd",
    layer: "img",
    format: "image/png",
    alpha: 0.8,
    minimumLevel: 1,
    maximumLevel: 14,
    minimumTerrainLevel: 1,
    maximumTerrainLevel: 14,
    pickFeaturesUrl: "https://server.mars3d.cn/mars3d-server/wms/hefei/img?key=mk_zYKA6rEBEgSYmZLbo3GAce3BFvHujckd",
    popup: "all",
    highlight: {
      type: "wallP",
      diffHeight: 100,
      materialType: mars3d.MaterialType.LineFlow,
      materialOptions: {
        image: "https://server.mars3d.cn/mars3d-server/file/image/textures/fence.png",
        color: "#ffff00",
        speed: 10, // 速度，建议取值范围1-100
        axisY: true
      }
    },

    flyTo: true
  })
  map.addLayer(tileLayer)
}

export function removeTileLayer() {
  if (tileLayer) {
    map.removeLayer(tileLayer, true)
    tileLayer = null
  }
}
