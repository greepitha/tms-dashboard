const DashboardData = (function () {

  function getData() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          meetings: 12,
          tasksToday: 8,
          pending: 5
        });
      }, 1000); // simulate 1s delay
    });
  }

  return { getData };

})();