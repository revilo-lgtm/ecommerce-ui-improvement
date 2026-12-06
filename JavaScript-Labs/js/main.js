// mở/đóng từng mục kiến thức
var mucs = document.querySelectorAll('.learn button');
for (var i = 0; i < mucs.length; i++) {
  mucs[i].addEventListener('click', function () {
    this.parentNode.classList.toggle('open');
  });
}

// giỏ hàng nhỏ: đổi số lượng thì tính lại tổng
var giaSP = [150000, 89000, 235000];

function dinhDang(so) {
  return so.toLocaleString('vi-VN') + ' đ';
}

function tinhTong() {
  var o = document.querySelectorAll('.sl');
  var tong = 0;
  for (var i = 0; i < o.length; i++) {
    var sl = parseInt(o[i].value);
    if (isNaN(sl) || sl < 0) {
      sl = 0;
    }
    var tt = sl * giaSP[i];
    document.getElementById('tt' + i).innerHTML = dinhDang(tt);
    tong += tt;
  }
  document.getElementById('tong').innerHTML = dinhDang(tong);
}

var cacO = document.querySelectorAll('.sl');
for (var j = 0; j < cacO.length; j++) {
  cacO[j].addEventListener('input', tinhTong);
}
tinhTong();

// kiểm tra form đăng ký nhận tin
document.getElementById('formTin').addEventListener('submit', function (e) {
  e.preventDefault();
  var ten = document.getElementById('hoten').value.trim();
  var mail = document.getElementById('mail').value.trim();
  var kq = document.getElementById('kq');
  var loi = [];

  if (ten == '') {
    loi.push('Chưa nhập họ tên');
  }
  if (mail == '') {
    loi.push('Chưa nhập email');
  } else if (mail.indexOf('@') < 1 || mail.indexOf('.', mail.indexOf('@')) < 0) {
    loi.push('Email chưa đúng định dạng');
  }

  if (loi.length > 0) {
    kq.className = 'err';
    kq.innerHTML = loi.join(', ');
  } else {
    kq.className = 'ok';
    kq.innerHTML = 'Đã đăng ký cho ' + ten;
  }
});
