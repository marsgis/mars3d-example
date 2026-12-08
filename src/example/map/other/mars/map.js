import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象

// 事件对象，用于抛出事件给面板
export const eventTarget = new mars3d.BaseClass()

const ellipsoid = new Cesium.Ellipsoid(6378137, 6378137, 6356752.314245179)
Cesium.Ellipsoid.default = ellipsoid
// Cesium.Ellipsoid.default = Cesium.Ellipsoid.MARS

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: -3.501681, lng: -45.33971, alt: 18894275, heading: 0, pitch: -90 },
    contextOptions: { webgl: { alpha: true } }, // 允许透明，只能Map初始化传入 [关键代码]
    showSun: false,
    showMoon: false,
    showSkyBox: false,
    ellipsoid: Cesium.Ellipsoid.MARS,
    skyAtmosphere: new Cesium.SkyAtmosphere(Cesium.Ellipsoid.MARS),
    globe: {
      showGroundAtmosphere: false,
      enableLighting: false
    },
    cameraController: {
      constrainedAxis: false
    }
  },
  control: {
    baseLayerPicker: false,
    locationBar: {
      fps: true,
      template:
        "<div>经度:{lng}</div> <div>纬度:{lat}</div> <div>大地高：{alt}米</div> <div class='hide700'>层级：{level}</div><div>方向：{heading}°</div> <div>俯仰角：{pitch}°</div><div class='hide700'>视高：{cameraHeight}米</div>"
    }
  },
  terrain: {
    url: "https://moon.bao.ac.cn/gis3globleMarsMoon/tilesets/MarsTerrain/1000",
    show: false
  },
  basemaps: [
    {
      name: "火星影像图",
      icon: "https://server.mars3d.cn/mars3d-server/file/image/thumbnail/basemap/tdt_img.png",
      type: "xyz",
      url: "https://moon.bao.ac.cn/gis3globleMarsMoon/tiles/getTiles/MarsTile/1000/jpg/{z}/{reverseY}/{x}",
      crs: "EPSG:4326",
      show: true
    }
  ],
  layers: [
    {
      name: "火星地名",
      type: "geojson",
      url: "https://server.mars3d.cn/mars3d-server/file/vector/geojson/mars-name.json",
      crs: "EPSG:4326",
      symbol: {
        type: "labelP",
        styleOptions: {
          text: "{CN_Name}",
          font_size: 15,
          color: "#ffffff",
          outline: true,
          outlineColor: "#000000",
          scaleByDistance: true,
          scaleByDistance_near: 3000000,
          scaleByDistance_nearValue: 1,
          scaleByDistance_far: 30000000,
          scaleByDistance_farValue: 0.2,
          distanceDisplayCondition: true,
          distanceDisplayCondition_far: 30000000,
          distanceDisplayCondition_near: 0
        }
      },
      popup: "all",
      show: true
    }
  ]
}

// 初始化地图业务，生命周期钩子函数（必须）,框架在地图初始化完成后自动调用该函数
export function onMounted(mapInstance) {
  map = mapInstance // 记录map

  // https://moon.bao.ac.cn/
  globalNotify("已知问题提示", `如图层未显示或服务URL访问超时，是因为数据来源方“中国科学院国家天文台”的 http://moon.bao.ac.cn 服务存在异常。`)

  // Adjust the default atmosphere coefficients to be more Mars-like
  const scene = map.scene
  scene.skyAtmosphere.atmosphereMieCoefficient = new Cesium.Cartesian3(9.0e-5, 2.0e-5, 1.0e-5)
  scene.skyAtmosphere.atmosphereRayleighCoefficient = new Cesium.Cartesian3(9.0e-6, 2.0e-6, 1.0e-6)
  scene.skyAtmosphere.atmosphereRayleighScaleHeight = 9000
  scene.skyAtmosphere.atmosphereMieScaleHeight = 2700.0
  scene.skyAtmosphere.saturationShift = -0.1
  scene.skyAtmosphere.perFragmentAtmosphere = true

  // Adjust postprocess settings for brighter and richer features
  const bloom = map.scene.postProcessStages.bloom
  bloom.enabled = true
  bloom.uniforms.brightness = -0.5
  bloom.uniforms.stepSize = 1.0
  bloom.uniforms.sigma = 3.0
  bloom.uniforms.delta = 1.5
  scene.highDynamicRange = true
  map.scene.postProcessStages.exposure = 1.5

  openLighting()
}

// 释放当前地图业务的生命周期函数,具体项目中时必须写onMounted的反向操作（如解绑事件、对象销毁、变量置空）
export function onUnmounted() {
  map = null
}

// 火星昼夜阴影变化
function openLighting() {
  map.scene.globe.enableLighting = true

  let longitude
  let latitude
  // 火星的春分点
  let startTime = "2022-12-26T00:00:00Z"
  startTime = Cesium.JulianDate.fromIso8601(startTime)
  let direction
  // 实时计算新的太阳直射点，difference为与春分时间的时差
  map.clock.onTick.addEventListener(function (clock) {
    const currentTime = clock.currentTime
    const difference = Cesium.JulianDate.secondsDifference(currentTime, startTime)
    longitude = 0 - difference / 246.6
    latitude = 0 - 25.19 * Math.sin((6.28 / (687 * 24 * 3600)) * difference)
    direction = Cesium.Cartesian3.fromDegrees(longitude, latitude, 2.29e11)
    map.scene.light = new Cesium.DirectionalLight({
      color: new Cesium.Color(1.0, 1.0, 1.0, 0.5),
      direction: direction
    })
  })
}
