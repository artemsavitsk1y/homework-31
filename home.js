import { getData, postData, putData, patchData, deleteData } from "./main.js";


getData('/posts');
getData('/posts/1');
getData('/users/1');


postData('/posts', {
  title: 'Новий заголовок',
  body: 'Текст для нового поста',
  userId: 10,
});


putData(5, {
  id: 5,
  title: 'Оновлений заголовок',
  body: 'Оновлений текст для поста',
  userId: 1,
});


patchData(7, {
  title: 'Частково оновлений заголовок',
});


deleteData(3);