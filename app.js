// answer 1
let num
function ans1() {
     let num = prompt("enter number!")
    document.write("the value of num is : ", num, "<br>")
    document.write("................................<br>")
    document.write("<br>")
    document.write("the value of ++num is : ", ++num, "<br>")
    document.write("now the value of num is : ", num, "<br>")
    document.write("<br>")
    document.write("the value of num++ is : ", num++, "<br>")
    document.write("now the value of num is : ", num, "<br>")
    document.write("<br>")
    document.write("the value of --num is : ", --num, "<br>")
    document.write("now the value of num is : ", num, "<br>")
    document.write("<br>")
    document.write("the value of num-- is : ", num--, "<br>")
    document.write("now the value of num is : ", num, "<br>")
}

// answer 2
function ans2() {
    var a, b;
    a = 2
    b = 1
    document.write("a is ", a, "<br>")
    document.write("b is ", b, "<br>")
    document.write("result is ", --a - --b + ++b + b--)
}

// answer 3
function ans3() {
    let name = prompt("Enter your name!!!")
    document.write("Hello ", name, ", welcome to this website!!")
}

// answer 4
function ans4() {
let number = prompt("Enter a number:");
 
    if (number === "" || number === null) {
        number = 5;
    } else {
        number = Number(number);
    }

    for (let i = 1; i <= 10; i++) {
        document.write(number + " x " + i + " = " + (number * i) + "<br>");
    }

}

// answer 5
function ans5() {
let sub1 = prompt("Enter first subject name:");
    let sub2 = prompt("Enter second subject name:");
    let sub3 = prompt("Enter third subject name:");

    // b) Total marks for each subject is 100
    let totalMarks = 100;

    // c) Take obtained marks for each subject
    let obt1 = Number(prompt("Enter obtained marks for " + sub1 + ":"));
    let obt2 = Number(prompt("Enter obtained marks for " + sub2 + ":"));
    let obt3 = Number(prompt("Enter obtained marks for " + sub3 + ":"));

    // d) Calculate total obtained & percentage
    let totalObtained = obt1 + obt2 + obt3;
    let grandTotal = totalMarks * 3;
    let percentage = (totalObtained / grandTotal) * 100;

    // e) Show results in a table
    document.write("<h2>Marks Sheet</h2>");

    document.write("<table border='1' width='50%' cellspacing='0' cellpadding='5'>");
    document.write("<tr><th>Subject</th><th>Total Marks</th><th>Obtained Marks</th><th>Percentage</th></tr>");

    document.write("<tr><td>" + sub1 + "</td><td>" + totalMarks + "</td><td>" + obt1 + "</td><td>" + (obt1/totalMarks)*100 + "%" + "</td></tr>");
    document.write("<tr><td>" + sub2 + "</td><td>" + totalMarks + "</td><td>" + obt2 + "</td><td>" + (obt2/totalMarks)*100 + "%" + "</td></tr>");
    document.write("<tr><td>" + sub3 + "</td><td>" + totalMarks + "</td><td>" + obt3 + "</td><td>" + (obt3/totalMarks)*100 + "%" + "</td></tr>");

    document.write("</table>");

    document.write("<br><b>Total Marks: </b>" + grandTotal + "<br>");
    document.write("<b>Obtained Marks: </b>" + totalObtained + "<br>");
    document.write("<b>Percentage: </b>" + percentage.toFixed(2) + "%");
}
