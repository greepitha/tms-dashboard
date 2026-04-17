const Greeting = (function () {
  function init() {
    const hour = new Date().getHours();
    let greeting = "Hello";

    if (hour < 12) greeting = "Good Morning";
    else if (hour < 18) greeting = "Good Afternoon";
    else greeting = "Good Evening";

    $("#greetingText").text(greeting + ", Kamlesh");
  }

  return { init };
})();