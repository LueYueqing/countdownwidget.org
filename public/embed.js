(function () {
  var script = document.currentScript
  var origin = "https://countdownwidget.org"
  try {
    if (script && script.src) origin = new URL(script.src).origin
  } catch {
    origin = "https://countdownwidget.org"
  }

  function boot() {
    var nodes = document.querySelectorAll(".countdownwidget")
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i]
      if (el.getAttribute("data-cw-ready")) continue
      el.setAttribute("data-cw-ready", "1")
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

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot)
  else boot()
})()
