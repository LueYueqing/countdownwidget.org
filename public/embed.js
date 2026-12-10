(function () {
  var script = document.currentScript
  var origin = "https://countdownwidget.org"
  try {
    if (script && script.src) origin = new URL(script.src).origin
  } catch {
    origin = "https://countdownwidget.org"
  }

  function hideFallbackText(el) {
    ;["overflow:hidden", "color:transparent", "font-size:0", "line-height:0", "text-decoration:none"].forEach(function (rule) {
      var parts = rule.split(":")
      el.style.setProperty(parts[0], parts[1], "important")
    })
  }

  var SHOW_GAP_MS = 60 * 60 * 1000

  function countToken(id) {
    var key = "cw-shown:" + id
    var now = Date.now()
    try {
      var previous = Number(localStorage.getItem(key) || 0)
      if (previous && now - previous < SHOW_GAP_MS) return "0"
      localStorage.setItem(key, String(now))
      return "1"
    } catch (error) {
      return "0"
    }
  }

  function boot() {
    var nodes = document.querySelectorAll(".countdownwidget")
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i]
      hideFallbackText(el)
      if (el.getAttribute("data-cw-ready")) continue
      el.setAttribute("data-cw-ready", "1")
      var dataId = el.getAttribute("data-id")
      if (dataId) {
        el.style.display = "block"
        el.style.position = "relative"
        el.style.width = "100%"
        el.style.height = "180px"
        el.style.margin = "0 auto"
        el.style.overflow = "hidden"
        var place = el.getAttribute("data-place") || "inline"
        if (place === "top" || place === "bottom" || place === "float") {
          try {
            if (sessionStorage.getItem("cw-closed:" + dataId) === "1") {
              el.style.display = "none"
              continue
            }
          } catch (error) {}
        }
        var framed = document.createElement("iframe")
        framed.src = origin + "/embed/" + encodeURIComponent(dataId) + "?count=" + countToken(dataId)
        framed.title = el.getAttribute("title") || "Countdown"
        framed.style.position = "absolute"
        framed.style.inset = "0"
        framed.style.width = "100%"
        framed.style.height = "100%"
        framed.style.border = "0"
        framed.setAttribute("scrolling", "no")
        el.appendChild(framed)
        if (place === "section") el.style.width = "100%"
        if (place === "top" || place === "bottom" || place === "float") {
          el.style.position = "fixed"
          el.style.zIndex = "20"
          el.style.margin = "0"
          if (place === "float") {
            el.style.right = "1rem"
            el.style.bottom = "1rem"
            el.style.width = "min(24rem, calc(100% - 2rem))"
          } else {
            el.style.left = "0"
            el.style.right = "0"
            el.style.width = "100%"
            el.style[place === "top" ? "top" : "bottom"] = "0"
          }
          var close = document.createElement("button")
          close.type = "button"
          close.textContent = "Close"
          close.setAttribute("aria-label", "Close countdown")
          close.style.position = "absolute"
          close.style.top = "4px"
          close.style.right = "4px"
          close.style.zIndex = "2"
          close.style.border = "0"
          close.style.borderRadius = "999px"
          close.style.padding = "4px 8px"
          close.style.background = "#171717"
          close.style.color = "#fff"
          close.style.font = "12px sans-serif"
          close.addEventListener("click", function (event) {
            event.preventDefault()
            el.style.display = "none"
            try {
              sessionStorage.setItem("cw-closed:" + dataId, "1")
            } catch (error) {}
          })
          el.appendChild(close)
        }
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
