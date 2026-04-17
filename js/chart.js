const ChartModule = (function () {

  function init() {
    const ctx = document.getElementById('myChart');

    new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['Meetings', 'Tasks', 'Pending'],
        datasets: [{
          label: 'Dashboard Data',
          data: [12, 8, 5],
          borderWidth: 1
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: false }
        }
      }
    });
  }

  return { init };

})();