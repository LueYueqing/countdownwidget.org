(function () {
  var script = document.currentScript
  var origin = "https://countdownwidget.org"
  try {
    if (script && script.src) origin = new URL(script.src).origin
  } catch {
    origin = "https://countdownwidget.org"
  }

  function hideFallbackText() {
    if (document.getElementById("countdownwidget-hide")) return
    var style = document.createElement("style")
    style.id = "countdownwidget-hide"
    style.textContent = ".countdownwidget{overflow:hidden!important;color:transparent!important;font-size:0!important;line-height:0!important;text-decoration:none!important}"
    ;(document.head || document.documentElement).appendChild(style)
  }

  function boot() {
    hideFallbackText()
    var nodes = document.querySelectorAll(".countdownwidget")
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i]
      if (el.getAttribute("data-cw-ready")) continue
      el.setAttribute("data-cw-ready", "1")
      var dataId = el.getAttribute("data-id")
      if (dataId) {
        var framed = document.createElement("iframe")
        framed.src = origin + "/embed/" + encodeURIComponent(dataId)
        framed.title = el.getAttribute("title") || "Countdown"
        framed.style.position = "absolute"
        framed.style.inset = "0"
        framed.style.width = "100%"
        framed.style.height = "100%"
        framed.style.border = "0"
        framed.setAttribute("scrolling", "no")
        el.appendChild(framed)
        continue
      }
      var params = new URLSearchParams()
      for (var j = 0; j < el.attributes.length; j++) {
        var attr = el.attributes[j]
        if (attr.name.indexOf("data-") === 0 && attr.name !== "data-cw-ready") {
          params.set(attr.name.slice(5), attr.value)
        }
      }
      var width = (params.get("w") || "100") + (params.get("wu") || "%")
      var height = (params.get("h") || "180") + (params.get("hu") || "px")
      var iframe = document.createElement("iframe")
      iframe.src = origin + "/embed?" + params.toString()
      iframe.title = params.get("name") || "Countdown"
      iframe.style.width = width
      iframe.style.height = height
      iframe.style.border = "0"
      iframe.setAttribute("scrolling", "no")
      el.appendChild(iframe)
    }
  }

  window.addEventListener("message", function (event) {
    var data = event.data
    if (!data || data.source !== "countdownwidget" || typeof data.height !== "number") return
    var frames = document.querySelectorAll(".countdownwidget iframe")
    for (var i = 0; i < frames.length; i++) {
      if (frames[i].contentWindow !== event.source) continue
      var height = Math.ceil(data.height) + "px"
      frames[i].style.height = height
      var parent = frames[i].parentElement
      if (!parent) continue
      parent.style.height = height
      parent.style.paddingBottom = "0"
    }
  })

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot)
  else boot()
})()
