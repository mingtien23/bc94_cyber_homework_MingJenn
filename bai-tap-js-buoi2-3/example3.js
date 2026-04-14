/* bài 3: quy đổi tiền
nhập n số tiền USD, quy đổi USD -> VND với tỉ giá 1:23.500vnđ
input: 5$
output: 117.500vnđ
process:
1. lấy giá trị người dùng nhập vào n
2. quy đổi n * 23.500
3. hiển thị kết quả ra result = n * 23.500
4. in kết quả ra màn hình
*/
 let num_3 = document.getElementById("num_3");
 let btnMoney3 = document.getElementById("btnConvert");
 let p__Info3 = document.getElementById("p__Info3");
 btnMoney3.onclick = () => {
   let n = Number(num_3.value);
   let rs = `Số tiền sau khi quy đổi là: ${n * 23500}vnđ`;
   p__Info3.innerHTML = rs;
   p__Info3.classList.add("example3");
 }