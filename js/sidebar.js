const Sidebar = (function () {
  function init() {
    $(".sidebar div").click(function () {
      $(".sidebar div").removeClass("bg-light");
      $(this).addClass("bg-light");
    });
  }

  return { init };
})();