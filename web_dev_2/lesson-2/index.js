function compute() {

            firstNumber = document.getElementById("firstNumber").value;
            op = document.getElementById("op").value;
            secondNumber = document.getElementById("secondNumber").value;

            var answer1 = 0

            if (op === "+") {
                answer1 = parseInt(firstNumber) + parseInt(secondNumber);
            } else if (op === "-") {
                answer1 = parseInt(firstNumber) - parseInt(secondNumber);
            } else if (op === "*") {
                answer1 = parseInt(firstNumber) * parseInt(secondNumber);
            } else if (op === "/") {
                answer1 = parseInt(firstNumber) / parseInt(secondNumber);
            } else {
                alert("Invalid operation");
            }

            document.getElementById("answer").innerText = answer1;

}
        