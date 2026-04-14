/* 
-Giả sử n=97;
-lấy số hàng đơn vị: 7
-lấy số hàng chục: 9
Tính 9+7 =16
Phân tích mô hình ba khối
-Ba khối: Đầu vào, Xử lý, Đầu ra
-Đầu vào: n=97 nhập số n =97
-Xử lý: Lấy số hàng đơn vị, Lấy số hàng chục, Tính tổng
    + tạo biến hangChuc = n/10 lấy phần nguyên / 
        còn ko lấy phần nguyên thì dùng hàm Math.floor(n/10)
    + tạo biến hangDonVi = n%10 lấy phần dư /
        còn ko lấy phần dư thì dùng hàm Math.floor(n%10)
    + tạo biến tong = hangChuc + hangDonVi
    + tạo biến rs thiết kế câu thông báo
-Đầu ra: Tổng của hàng đơn vị và hàng chục
*/
let num = document.getElementById("num_5");
let btnTotalnumber = document.getElementById("btnTotalnumber");
let p__Info5 = document.getElementById("p__Info5");
btnTotalnumber.onclick = () => {
    num = Number(num.value);
    let hangChuc = Math.floor(num / 10);
    let hangDonVi = Math.floor(num % 10);
    let tong = hangChuc + hangDonVi;
    let rs = `Tổng của hàng đơn vị và hàng chục là: ${tong}`;
    p__Info5.innerHTML = rs;
    p__Info5.classList.add("example5");
}