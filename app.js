
var maincontent = document.getElementById("main-content")
console.log(maincontent)
var para = maincontent
console.log(para.childNodes[1])
console.log(para.childNodes[3])
console.log(para.childNodes[5])
console.log(para.childNodes[7])
console.log(para.childNodes[9])
console.log(para.childNodes[11])

var renderr = document.getElementsByClassName("render")
console.log(renderr)
document.write("<br>"+renderr[0].innerHTML)
document.write("<br>"+renderr[1].innerHTML)
document.write("<br>"+renderr[2].innerHTML)
document.write("<br>"+renderr[3].innerHTML)
document.write("<br>"+renderr[4].innerHTML)


var firstname = document.getElementById("first-name").value = "Alex"
var lastname = document.getElementById("last-name").value = "Bank"
var email = document.getElementById("email").value = "alexbank@example.com"

// document.write(<br>-------------)
var formcontent = document.getElementById("form-content")
console.log(formcontent.nodeType);
var lastname1 = document.getElementById("lastName")
console.log(lastname1.nodeType);
var lastname1child =lastname1.childNodes[0]
console.log(lastname1child.nodeType)
console.log(lastname1child.nodeValue="Last name : ahmed")
console.log(maincontent.firstChild)
console.log(maincontent.lastChild)
console.log(lastname1.nextSibling)
console.log(lastname1.previousSibling)
var email1 = document.getElementById("email")
console.log(email1.parentNode)
console.log(email1.nodeType)