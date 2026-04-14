/* bài 2: Tính giá trị trung bình 
nhập 5 số thực : a,b,c,d,e
tính trung bình = (a+b+c+d+e)/5
Xử lý:
    tạo biến a,b,c,d,e nhập 5 số thực
    tạo biến trung bình = (a+b+c+d+e)/5
    tạo biến rs thiết kế câu thông báo
đầu ra: giá trị trung bình của 5 số thực
*/
let numA = document.getElementById("num_2a");
let numB = document.getElementById("num_2b");
let numC = document.getElementById("num_2c");
let numD = document.getElementById("num_2d");
let numE = document.getElementById("num_2e");
let btnAverage = document.getElementById("btnAverage");
let p__Info2 = document.getElementById("p__Info2");
btnAverage.onclick = () => {
  let a = Number(numA.value);
  let b = Number(numB.value);
  let c = Number(numC.value);
  let d = Number(numD.value);
  let e = Number(numE.value);
  let average = (a + b + c + d + e) / 5;
  p__Info2.innerHTML = `Giá trị trung bình của 5 số thực là: ${average}`;
    p__Info2.classList.add("example2");
};