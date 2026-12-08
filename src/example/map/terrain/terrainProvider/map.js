import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象

/**
 * 合并属性参数，可覆盖config.json中的对应配置
 * @type {object}
 */
export const mapOptions = {
  terrain: false
  // 方式1：在创建地球前的传参中配置 terrain 参数[目前1个球只支持1个地形服务]
  // terrain: {
  //   url: "https://server.mars3d.cn/mars3d-server/terrain/dem12/?key=mk_zYKA6rEBEgSYmZLbo3GAce3BFvHujckd",
  //   show: true
  // },
  // control: {
  //   baseLayerPicker: true,
  //   terrainProviderViewModels: getTerrainProviderViewModelsArr() // 自baseLayerPicker面板的地形可选数组
  // }
  // 方式3：图层的方式（一般用于图层管理中，多个地形的切换）
  // layers: [
  //   {
  //     type: "terrain",
  //     url: "http://localhost/tile/terrain/LB1JLTBH",
  //     show: true
  //   }
  // ]
}

// 初始化地图业务，生命周期钩子函数（必须）,框架在地图初始化完成后自动调用该函数
export function onMounted(mapInstance) {
  map = mapInstance // 记录map

  map.on(mars3d.EventType.terrainLoadSuccess, function (event) {
    console.log("地形服务加载完成", event)
  })
  map.on(mars3d.EventType.terrainLoadError, function (event) {
    console.log("地形服务加载失败", event)
  })

  // 方式2：在创建地球后更新terrainProvider(用 mars3d.layer.createTerrainProvider工厂方法创建)[目前1个球只支持1个地形服务]
  map.terrainProvider = mars3d.LayerUtil.createTerrainProvider({
    url: "https://server.mars3d.cn/mars3d-server/terrain/dem12/?key=mk_zYKA6rEBEgSYmZLbo3GAce3BFvHujckd"
  })

  // 方式3：图层的方式（一般用于图层管理中，多个地形的切换）
  // const terrainLayer = new mars3d.layer.TerrainLayer({
  //   url: "https://server.mars3d.cn/mars3d-server/terrain/dem12/?key=mk_zYKA6rEBEgSYmZLbo3GAce3BFvHujckd"
  // })
  // map.addLayer(terrainLayer)

  map.on(mars3d.EventType.click, function (event) {
    console.log("单击了地图", event)

    const point = mars3d.LngLatPoint.fromCartesian(event.cartesian)

    const tilingScheme = map.terrainProvider.tilingScheme
    const level = map.terrainProvider._availability._maximumLevel

    const xy = tilingScheme.positionToTileXY(point.toCartographic(), level)
    const reverseY = tilingScheme.getNumberOfYTilesAtLevel(level) - xy.y - 1 // 地形是TMS服务

    const popup = `当前点击的坐标：${point.lng},${point.lat} <br /> 对应地形瓦片的xyz值：${xy.x},${reverseY},${level}`
    map.openPopup(point, popup)
  })
}

// 释放当前地图业务的生命周期函数,具体项目中时必须写onMounted的反向操作（如解绑事件、对象销毁、变量置空）
export function onUnmounted() {
  map = null
}

export function radioTerrain(type) {
  switch (type) {
    case "none": // 无地形
      map.terrainProvider = mars3d.LayerUtil.getNoTerrainProvider()
      // map.setOptions({
      //   terrain: {
      //     type: "none"
      //   }
      // })
      break
    case "xyz": // 标准xyz服务
      map.terrainProvider = mars3d.LayerUtil.createTerrainProvider({
        url: "https://server.mars3d.cn/mars3d-server/terrain/dem12/?key=mk_zYKA6rEBEgSYmZLbo3GAce3BFvHujckd"
      })
      // map.setOptions({
      //   terrain: {
      //     type: "xyz",
      //     url: "https://server.mars3d.cn/mars3d-server/terrain/dem12/?key=mk_zYKA6rEBEgSYmZLbo3GAce3BFvHujckd"
      //   }
      // })
      break
    case "arcgis": // ArcGIS地形服务
      globalNotify(
        "已知问题提示",
        `如图层未显示或服务URL访问超时，是因为目前国家测绘主管部门对未经审核批准的国外地图服务做了屏蔽封锁。您可以需翻墙使用 或 参考示例代码替换本地服务地址使用。`
      )
      map.terrainProvider = mars3d.LayerUtil.createTerrainProvider({
        type: "arcgis",
        url: "https://elevation3d.arcgis.com/arcgis/rest/services/WorldElevation3D/Terrain3D/ImageServer"
      })
      // map.setOptions({
      //   terrain: {
      //     type: "arcgis",
      //     url: "https://elevation3d.arcgis.com/arcgis/rest/services/WorldElevation3D/Terrain3D/ImageServer"
      //   }
      // })
      break
    case "ion": // cesium官方ion在线服务
      globalNotify(
        "已知问题提示",
        `如图层未显示或服务URL访问超时，是因为目前国家测绘主管部门对未经审核批准的国外地图服务做了屏蔽封锁。您可以需翻墙使用 或 参考示例代码替换本地服务地址使用。`
      )

      map.terrainProvider = mars3d.LayerUtil.createTerrainProvider({
        type: "ion",
        requestWaterMask: true,
        requestVertexNormals: true
      })
      // map.setOptions({
      //   terrain: {
      //     type: "ion",
      //     requestWaterMask: true,
      //     requestVertexNormals: true
      //   }
      // })

      break
    case "gee": // 谷歌地球企业服务
      map.terrainProvider = mars3d.LayerUtil.createTerrainProvider({
        type: "gee",
        url: "http://www.earthenterprise.org/3d",
        proxy: "https://server.mars3d.cn/mars3d-server/proxy/"
      })
      // map.setOptions({
      //   terrain: {
      //     type: "gee",
      //     url: "http://www.earthenterprise.org/3d",
      //     proxy: "https://server.mars3d.cn/mars3d-server/proxy/"
      //   }
      // })
      break
    case "vr": // vr地形服务
      map.terrainProvider = mars3d.LayerUtil.createTerrainProvider({
        type: "vr",
        url: "https://www.vr-theworld.com/vr-theworld/tiles1.0.0/73/"
      })
      // map.setOptions({
      //   terrain: {
      //     type: "vr",
      //     url: "https://www.vr-theworld.com/vr-theworld/tiles1.0.0/73/"
      //   }
      // })
      break
    default:
  }
}

// 可以开启和关闭地形
export function enabledTerrain(val) {
  map.hasTerrain = val
}

// 是否开启三角网
export function enabledTerrainSJW(val) {
  map.scene.globe._surface.tileProvider._debug.wireframe = val
}

function getTerrainProviderViewModelsArr() {
  return [
    new Cesium.ProviderViewModel({
      name: "无地形",
      tooltip: "WGS84标准球体",
      iconUrl: "https://server.mars3d.cn/mars3d-server/file/image/thumbnail/basemap/TerrainEllipsoid.png",
      creationFunction: function () {
        return mars3d.LayerUtil.getNoTerrainProvider()
      }
    }),
    new Cesium.ProviderViewModel({
      name: "中国地形",
      tooltip: "由 Mars3D平台 提供的中国国内地形",
      iconUrl: "https://server.mars3d.cn/mars3d-server/file/image/thumbnail/basemap/TerrainSTK.png",
      creationFunction: function () {
        return mars3d.LayerUtil.createTerrainProvider({
          url: "https://server.mars3d.cn/mars3d-server/terrain/dem12/?key=mk_zYKA6rEBEgSYmZLbo3GAce3BFvHujckd"
        })
      }
    }),
    new Cesium.ProviderViewModel({
      name: "ArcGIS地形",
      tooltip: "由 Mars3D平台 提供的中国国内地形",
      iconUrl: "https://server.mars3d.cn/mars3d-server/file/image/thumbnail/basemap/TerrainSTK.png",
      creationFunction: function () {
        return mars3d.LayerUtil.createTerrainProvider({
          type: "arcgis",
          url: "https://elevation3d.arcgis.com/arcgis/rest/services/WorldElevation3D/Terrain3D/ImageServer"
        })
      }
    }),
    new Cesium.ProviderViewModel({
      name: "全球地形",
      tooltip: "由 Cesium官方 提供的高分辨率全球地形",
      iconUrl: "https://server.mars3d.cn/mars3d-server/file/image/thumbnail/basemap/TerrainSTK.png",
      creationFunction: function () {
        return mars3d.LayerUtil.createTerrainProvider({
          type: "ion",
          requestWaterMask: true,
          requestVertexNormals: true
        })
      }
    })
  ]
}
