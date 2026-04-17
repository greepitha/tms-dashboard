function initTasks() {

  $("#addTask").click(function () {
    let task = $("#taskInput").val();

    if (task.trim() !== "") {
      $("#taskList").append(`
        <li class="list-group-item d-flex justify-content-between">
          ${task}
          <span class="text-danger deleteTask" style="cursor:pointer;">✖</span>
        </li>
      `);
      $("#taskInput").val("");
    }
  });

  $("#taskInput").keypress(function (e) {
    if (e.which === 13) {
      $("#addTask").click();
    }
  });

  $(document).on("click", ".deleteTask", function () {
    $(this).parent().remove();
  });
}