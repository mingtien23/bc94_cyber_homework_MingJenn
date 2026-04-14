/*bài 4 : Tính chu vi và diện tích hình chữ nhật
Giả sử cho CD =5 và CR = 10
input: a=5, b=10
output: Chu vi = 30, Diện tích = 50
process:
1. Lấy giá trị người dùng nhập vào a, b
2. Tính chu vi: (a + b) * 2
3. Tính diện tích: a * b
4. Hiển thị kết quả ra màn hình

*/
let num_4a = document.getElementById("num_4a");
let num_4b = document.getElementById("num_4b");
let btnRectangle = document.getElementById("btnRectangle");
let p__Info4 = document.getElementById("p__Info4");
btnRectangle.onclick = () => {
    a= Number(num_4a.value);
    b= Number(num_4b.value);
    let C = (a + b) * 2;
    let S = a * b;
    let rs = `Chu vi hình chữ nhật là: ${C} <br> Diện tích hình chữ nhật là: ${S}`;
    p__Info4.innerHTML = rs;
    p__Info4.classList.add("example4");
}