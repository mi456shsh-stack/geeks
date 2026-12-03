const loadBtn = document.getElementById('load-btn');
const todoList = document.getElementById('todo-list');
const errorMessage = document.getElementById('error-message');

loadBtn.addEventListener('click', () => {
  todoList.innerHTML = '';
  errorMessage.textContent = '';

  fetch('https://jsonplaceholder.typicode.com/todos?_limit=10')
    .then((response) => {
      if (!response.ok) {
        throw new Error('Ошибка сети');
      }
      return response.json();
    })
    .then((todos) => {
      console.log('Загруженные задачи:', todos);

      todos.forEach((todo) => {
        const li = document.createElement('li');

        const titleSpan = document.createElement('span');
        titleSpan.textContent = todo.title;

        const statusSpan = document.createElement('span');
        statusSpan.classList.add('status');

        if (todo.completed) {
          statusSpan.textContent = 'Выполнено';
          statusSpan.classList.add('done');
        } else {
          statusSpan.textContent = 'В процессе';
          statusSpan.classList.add('in-progress');
        }

        li.appendChild(titleSpan);
        li.appendChild(statusSpan);
        todoList.appendChild(li);
      });
    })
    .catch((error) => {
      console.error('Ошибка при загрузке:', error);
      errorMessage.textContent = 'Не удалось загрузить задачи';
    });
});
