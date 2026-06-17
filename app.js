   function showData(event) {
            event.preventDefault();

            let name = document.getElementById("name").value;
            let email = document.getElementById("email").value;

            document.getElementById("result").innerHTML =
                "Name: " + name + "<br>Email: " + email;}
    function readMore() {
            document.getElementById("more").style.display = "inline";
        }

        let currentRow;

        function addStudent() {

            let name = document.getElementById("name").value;
            let age = document.getElementById("age").value;

            let table = document.getElementById("studentTable");

            let row = table.insertRow();

            row.insertCell(0).innerHTML = name;
            row.insertCell(1).innerHTML = age;

            row.insertCell(2).innerHTML =
                '<button onclick="deleteRow(this)">Delete</button>';

            row.insertCell(3).innerHTML =
                '<button onclick="editRow(this)">Edit</button>';
        }

        function deleteRow(btn) {
            btn.parentNode.parentNode.remove();
        }

        function editRow(btn) {

            currentRow = btn.parentNode.parentNode;

            document.getElementById("editName").value =
                currentRow.cells[0].innerHTML;

            document.getElementById("editAge").value =
                currentRow.cells[1].innerHTML;

            document.getElementById("editForm").style.display = "block";
        }

        function updateStudent() {

            currentRow.cells[0].innerHTML =
                document.getElementById("editName").value;

            currentRow.cells[1].innerHTML =
                document.getElementById("editAge").value;

            document.getElementById("editForm").style.display = "none";
        }