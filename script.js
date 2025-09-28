document.addEventListener('DOMContentLoaded', () => {
  const shareBtn = document.querySelector('.share-button');
  const shareIcons = document.querySelector('.share-container-button');

  shareBtn.addEventListener('click', () => {
    shareIcons.classList.toggle('show');
  });
});