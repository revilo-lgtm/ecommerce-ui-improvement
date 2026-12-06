/* add code here */
var daysOfWeek = new Array("Mon", "Tues", "Wed", "Thur", "Fri");
daysOfWeek.push("Sat");
daysOfWeek.unshift("Sun");
//document.write(daysOfWeek + "<br/>");

document.write("<table border=1>");
document.write("<tr>");
for (i = 0; i < daysOfWeek.length; i++) {
    if (daysOfWeek[i].length < 4)
        day = daysOfWeek[i];
    else
        day = "<em>" + daysOfWeek[i] + "</em>";
    document.write("<th>" + day + "</th>");
}
document.write("</tr>");

// các ngày từ 1 đến 30, giả sử tháng bắt đầu từ Chủ nhật
var ngay = 1;
for (var hang = 0; hang < 5; hang++) {
    document.write("<tr>");
    for (var cot = 0; cot < 7; cot++) {
        if (ngay <= 30) {
            document.write("<td>" + ngay + "</td>");
            ngay++;
        }
    }
    document.write("</tr>");
}
document.write("</table>");
