var str =
  '{"name": "Thor Rangnarok", "cast": "Chris Hemsworth, Tom Hiddleston"}';

var obj = JSON.parse(str);

document.getElementById("result1").innerHTML = obj.name;

obj.year = "2025";
obj.rating = "7.95";

str = JSON.stringify(obj);

document.getElementById("result2").innerHTML = str;
