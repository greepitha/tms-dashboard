const Dashboard = (function () {

  function showLoading() {
    $("#meetingCount").text("...");
    $("#taskCount").text("...");
    $("#pendingCount").text("...");
  }

  function load() {
    showLoading();

    DashboardData.getData().then((data) => {
      $("#meetingCount").text(data.meetings);
      $("#taskCount").text(data.tasksToday);
      $("#pendingCount").text(data.pending);
    });
  }

  return { load };

})();