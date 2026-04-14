/* bài 1: tính lương nhân viên
giả sử 1 ngày làm việc là 100.000đ
thì nhập n =4 ngày làm việc
xử lý
    tạo biến ngày làm việc (Điêu kiện n > 0)
    tạo biến lương = n * 100000
    tạo biến rs thiết kế câu thông báo
đầu ra: lương nhân viên theo ngày
*/
let num1 = document.getElementById("num_1");
let btnSalary = document.getElementById("btnSalary");
let p__Info1 = document.getElementById("p__Info1");

btnSalary.onclick = () => {
  let n = Number(num1.value);

  // check điều kiện n > 0
  if (n <= 0 || !Number.isInteger(n)) {
  alert("Vui lòng nhập số nguyên > 0");
}

  let salary = n * 100000;
  let rs = `Lương nhân viên theo ngày là: ${salary}đ`;

  p__Info1.innerHTML = rs;
  p__Info1.classList.add("example1");
};