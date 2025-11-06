const submitBtn = document.getElementById("addEmployee");
const employee = document.getElementById("employee");
const getEmployeeLength= document.getElementById("employeeCount")
let employeeCount=0;
function employeeAdd(event){
	event.preventDefault();
	const employeeName = document.getElementById("name").value;
	const profession = document.getElementById("profession").value;
	const age = document.getElementById("age").value;
    
    if(employeeName==="" || profession === "" || age ===""){
        const wrongMsg = document.getElementById("wrongMsg");
        wrongMsg.textContent = "Error : Please Make sure All the fields are filled before adding in an employee!";
        wrongMsg.style.color="red";
        successMsg.style.display="none";
    }else{
        const successMsg = document.getElementById("successMsg");
        successMsg.textContent = "Success : Employee added!";
        successMsg.style.color="green";
        wrongMsg.style.display="none";

        employeeCount++;
        if(employeeCount>0) getEmployeeLength.style.display="none";
        
       // Create one employee row
        const employeeRow = document.createElement("div");
        employeeRow.classList.add("employee-row");

        // Create the info section (number + details)
        const infoDiv = document.createElement("div");
        infoDiv.classList.add("employee-info");

        const number = document.createElement("div");
        number.textContent = `${employeeCount}.`;

        const name = document.createElement("div");
        name.textContent = `Name: ${employeeName}`;

        const prof = document.createElement("div");
        prof.textContent = `Profession: ${profession}`;

        const ageDiv = document.createElement("div");
        ageDiv.textContent = `Age: ${age}`;

        infoDiv.append(number, name, prof, ageDiv);

        // Create the delete button
        const deleteBtn = document.createElement("button");
        deleteBtn.innerText = "Delete User";
        deleteBtn.classList.add("delete-row");

        // Combine info + delete button into the row
        employeeRow.append(infoDiv, deleteBtn);
        employee.appendChild(employeeRow);

        // Delete functionality
        deleteBtn.addEventListener("click", () => {
            employeeRow.remove();
            updateEmployeeNumbers();
        });
    }

}
// Helper to renumber employees when one is deleted
function updateEmployeeNumbers() {
  const numbers = document.querySelectorAll(".employee-info div:first-child");
  numbers.forEach((num, index) => {
    num.textContent = `${index + 1}.`;
  });
  employeeCount = numbers.length;
}


// const rmvCol = document.createElement("td");
// 	    const removeBtn = document.createElement("button");
// 	    removeBtn.append = "Delete User";
// 	    // Add some styling for better presentation (e.g., cursor pointer)
// 	    removeBtn.style.cursor = "pointer";
// 	    removeBtn.style.marginLeft = "10px"; // Optional styling
// 	    removeBtn.style.backgroundColor="#fffff";
// 	    removeBtn.style.color="black";
// 	    removeBtn.style.border="none";
// 	    removeBtn.classList.add("delete");
	
// 	    rmvCol.appendChild(removeBtn)
submitBtn.addEventListener("click", employeeAdd);