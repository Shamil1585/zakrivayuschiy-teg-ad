/* этот скрипт использует такие имена классов:
✦ like-icon — для svg-иконки анимированного сердца
✦ card__like-button — для кнопки Like рядом с иконкой
✦ card__icon-button — для кнопки, оборачивающей иконку
✦ card__icon-button — для кнопки, оборачивающей иконку
✦ is-liked — для обозначения состояния лайкнутой иконки в виде сердца
✦ button__text — для обозначения текстового элемента внутри кнопки
Если эти классы поменять в HTML, скрипт перестанет работать. Будьте аккуратны.
*/

const likeHeartArray = document.querySelectorAll('.like-icon');
const likeButtonArray = document.querySelectorAll('.card__like-button');
const iconButtonArray = document.querySelectorAll('.card__icon-button');

iconButtonArray.forEach((iconButton, index) => {
  const heart = likeHeartArray[index];
  const likeButton = likeButtonArray[index];
  const label = likeButton.querySelector('.button__text');
  let labelUpdate;

  function toggleIsLiked() {
    const isLiked = heart.classList.toggle('is-liked');
    iconButton.setAttribute('aria-pressed', String(isLiked));
    clearTimeout(labelUpdate);
    labelUpdate = setTimeout(() => {
      label.textContent = isLiked ? 'Unlike' : 'Like';
    }, 500);
  }

  iconButton.addEventListener('click', toggleIsLiked);
  likeButton.addEventListener('click', toggleIsLiked);
});
