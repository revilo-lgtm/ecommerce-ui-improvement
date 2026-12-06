/* code goes here */
var stories = document.getElementById("stories");
for (i = 0; i < stories.childNodes.length; i++) {
    console.log("child " + i + " =" + stories.childNodes[i] +
                " nodeType=" + stories.childNodes[i].nodeType);
    // nodeType 3 là text (khoảng trắng), chỉ tô màu các node còn lại
    if (stories.childNodes[i].nodeType != 3) {
        stories.childNodes[i].style.backgroundColor = "green";
    }
}
