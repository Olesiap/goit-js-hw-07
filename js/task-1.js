'use strict';

const categories = document
  .querySelector('#categories')
  .querySelectorAll('.item');

const total = categories.length;

console.log(`Number of categories: ${total}`);

categories.forEach(item => {
  const h2Text = item.querySelector('h2').textContent;
  const listLength = item.querySelectorAll('li').length;
  console.log(`Category: ${h2Text}`);
  console.log(`Elements: ${listLength}`);
});
