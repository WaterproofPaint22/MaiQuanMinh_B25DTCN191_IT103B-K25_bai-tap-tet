let person = {
  name: "Minh",
  age: 19,
  city: "Ha Noi"
};
let htmlString = "<ul>";
for (let key in person) {
  htmlString += "<li>" + key + ": " + person[key] + "</li>";
}
htmlString += "</ul>";
console.log(htmlString);