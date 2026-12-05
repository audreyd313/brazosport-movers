(function () {
  var form = document.getElementById("estimate");
  if (!form || form.getAttribute("data-mode") !== "mailto") return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (typeof form.reportValidity === "function" && !form.reportValidity()) return;

    var labels = {
      name: "Name",
      phone: "Phone",
      email: "Email",
      move_date: "Move date",
      move_from: "Moving from",
      service: "Service",
      move_to: "Moving to",
      home_size: "Home or job size",
      notes: "Notes"
    };
    var data = new FormData(form);
    var lines = ["Free estimate request for Brazosport Movers", ""];
    Object.keys(labels).forEach(function (key) {
      var value = (data.get(key) || "").toString().trim();
      if (value) lines.push(labels[key] + ": " + value);
    });

    var email = form.getAttribute("data-email");
    var phone = form.getAttribute("data-phone");
    var href =
      "mailto:" +
      email +
      "?subject=" +
      encodeURIComponent("Free estimate request") +
      "&body=" +
      encodeURIComponent(lines.join("\n"));

    var status = document.getElementById("form-status");
    if (status) {
      status.textContent =
        "Your email app should open with this request filled in. Send that email. If nothing opens, call " +
        phone +
        ".";
    }
    window.location.href = href;
  });
})();
