import * as mars3d from "mars3d"

const JINGDIAN_URL = "https://server.mars3d.cn/mars3d-server/graphic/china/jingdian/data.json?key=mk_zYKA6rEBEgSYmZLbo3GAce3BFvHujckd"

export let map // mars3d.Map三维地图对象

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 20.126986, lng: 115.78076, alt: 4758203, heading: 351, pitch: -77 }
  }
}

// 初始化地图业务，生命周期钩子函数（必须）,框架在地图初始化完成后自动调用该函数
export async function onMounted(mapInstance) {
  map = mapInstance // 记录map

  const res = await mars3d.Util.fetchJson({ url: JINGDIAN_URL })
  const geojson = {
    type: "FeatureCollection",
    features: res.data.map((item) => ({
      type: "Feature",
      geometry: { type: "Point", coordinates: item.position },
      properties: {
        ...item.attr,
        text: item.attr["景区名称"],
        province: item.attr["省级"],
        city: "",
        district: "",
        address: item.attr["地址"]
      }
    }))
  }

  // 创建矢量数据图层（业务数据图层）
  const busineDataLayer = new mars3d.layer.BusineDataLayer({
    data: geojson,
    symbol: {
      type: "billboardP", // 对应是 mars3d.graphic.BillboardPrimitive
      styleOptions: {
        image: "https://server.mars3d.cn/mars3d-server/file/image/marker/mark-blue.png",
        horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
        verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
        scaleByDistance: new Cesium.NearFarScalar(1.5e2, 1.0, 8.0e6, 0.2),
        label: {
          text: "{text}",
          font_size: 17,
          color: Cesium.Color.AZURE,
          outline: true,
          outlineColor: Cesium.Color.BLACK,
          outlineWidth: 2,
          horizontalOrigin: Cesium.HorizontalOrigin.LEFT,
          verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
          pixelOffset: new Cesium.Cartesian2(15, 0), // 偏移量
          distanceDisplayCondition: new Cesium.DistanceDisplayCondition(0.0, 90000)
        }
      }
    }
  })
  map.addLayer(busineDataLayer)

  busineDataLayer.bindPopup(function (event) {
    const item = event.graphic?.attr
    if (!item) {
      return false
    }
    const inthtml = `
      <table style="width: auto;">
        <tr><th scope="col" colspan="2" style="text-align:center;font-size:15px;">${item.text} </th> </tr>
        <tr> <td>省：</td> <td>${item.province}</td></tr>
        <tr> <td>市：</td> <td>${item.city}</td></tr>
        <tr><td>县/区：</td> <td>${item.district}</td> </tr>
        <tr><td>地址：</td> <td>${item.address}</td> </tr>
        <tr> <td>视频：</td><td><video src='https://server.mars3d.cn/mars3d-server/file/video/lukou.mp4' controls autoplay style="width: 300px;" ></video></td></tr>
      </table>`
    return inthtml
  })

  // 单击事件
  busineDataLayer.on(mars3d.EventType.click, function (event) {
    console.log("你单击了", event)

    if (map.camera.positionCartographic.height > 90000) {
      const graphic = event.graphic
      const position = graphic.position
      map.flyToPoint(position, {
        radius: 5000, // 距离目标点的距离
        duration: 4,
        complete: function (e) {
          // 飞行完成回调方法
        }
      })
    }
  })
}

// 释放当前地图业务的生命周期函数,具体项目中时必须写onMounted的反向操作（如解绑事件、对象销毁、变量置空）
export function onUnmounted() {
  map = null
}
