// mở/đóng từng mục kiến thức
var mucs = document.querySelectorAll('.learn button');
for (var i = 0; i < mucs.length; i++) {
  mucs[i].addEventListener('click', function () {
    this.parentNode.classList.toggle('open');
  });
}
