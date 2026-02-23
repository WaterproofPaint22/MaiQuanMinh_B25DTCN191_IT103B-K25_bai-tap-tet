let dayNumber = Number(prompt("Nhập một số từ 1 đến 7 để xác định ngày trong tuần:"));

switch (dayNumber) {
  case 1:
    console.log("Thứ hai");
    break;
  case 2:
    console.log("Thứ ba");
    break;
  case 3:
    console.log("Thứ tư");
    break;
  case 4:
    console.log("Thứ năm");
    break;
  case 5:
    console.log("Thứ sáu");
    break;
  case 6:
    console.log("Thứ bảy");
    break;
  case 7:
    console.log("Chủ nhật");
    break;
  default:
    console.log("Số không hợp lệ. Vui lòng nhập một số từ 1 đến 7.");
}