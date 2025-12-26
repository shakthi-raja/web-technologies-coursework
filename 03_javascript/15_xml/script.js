// XML string
var text =
  "<bookstore>" +
  "<book>" +
  "<title>Everyday Italian</title>" +
  "<author>Giada De Laurentiis</author>" +
  "<year>2005</year>" +
  "</book>" +
  "</bookstore>";

// Parse XML string into XML DOM
var parser = new DOMParser();
var xmlDOM = parser.parseFromString(text, "text/xml");

var title = xmlDOM.getElementsByTagName("title")[0];

title.childNodes[0].nodeValue += " - Modified";

document.getElementById("result").innerText = title.childNodes[0].nodeValue;

// Convert XML DOM back to string
var oSerializer = new XMLSerializer();
var sXML = oSerializer.serializeToString(xmlDOM);

console.log(sXML);
