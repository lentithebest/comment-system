const input = document.getElementById('commentInput');
const button = document.getElementById('submitComment');
const commentsDiv = document.getElementById('comments');

let savedComments = JSON.parse(localStorage.getItem('comments')) || [];
savedComments.forEach(text => addComment(text));

button.addEventListener('click', () => {
  const text = input.value.trim();
  if (text) {
    addComment(text);
    savedComments.push(text);
    localStorage.setItem('comments', JSON.stringify(savedComments));
    input.value = '';
  }
});

function addComment(text) {
  const div = document.createElement('div');
  div.className = 'comment';

  const span = document.createElement('span');
  span.textContent = text;

  const deleteBtn = document.createElement('button');
  deleteBtn.className = 'delete-btn';
  deleteBtn.textContent = 'Delete';

  deleteBtn.addEventListener('click', () => {
    div.remove();
    savedComments = savedComments.filter(comment => comment !== text);
    localStorage.setItem('comments', JSON.stringify(savedComments));
  });

  div.appendChild(span);
  div.appendChild(deleteBtn);
  commentsDiv.appendChild(div);
}
