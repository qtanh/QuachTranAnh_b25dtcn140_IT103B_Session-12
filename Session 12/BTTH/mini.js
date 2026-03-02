let students = [
  { id: 1, name: "Nguyen Van An", age: 20, gpa: 8.5, status: "active", createdAt: null, updatedAt: null, deletedAt: null },
  { id: 2, name: "Tran Thi Bich", age: 17, gpa: 7.2, status: "active", createdAt: null, updatedAt: null, deletedAt: null },
  { id: 3, name: "Le Hoang Cuong", age: 22, gpa: 9.1, status: "inactive", createdAt: null, updatedAt: null, deletedAt: null },
  { id: 4, name: "Pham Thi Dung", age: 19, gpa: 6.8, status: "active", createdAt: null, updatedAt: null, deletedAt: null },
];
let choice;
do {
    choice = +prompt(`
       ==== STUDENT MANAGER ADVANCED ====
1. Create Student
2. Update Student
3. Soft Delete Student
4. Restore Student
5. View Students
6. Analytics Dashboard
7. Exit

        `)
        switch (choice) {
            case 1:
                let askId = +prompt("Id: ");
                let askName = prompt("Name: ");
                let askAge = +prompt("Age: ");
                let askGpa = +prompt("Gpa: ");
                let askStatus = prompt("Status: ");
                let pushpush = {
                    id: askId,
                    name: askName,
                    age: askAge,
                    gpa: askGpa,
                    status: askStatus,
                    createdAt: new Date(),
                }
                students.push(pushpush);
                break;
            case 2:
                let updId = prompt("Enter student's id that you want to update information: ");
                let result = students.filter((value)=>{
                    return value.id==updId;
                })
                if(!result){
                    alert("Id not exist!");
                }else{
                    let updName = prompt("Name: ");
                    let updAge = prompt("Age: ");
                    let updGpa = prompt("Gpa: ");
                    let updStatus = prompt("Status: "); 
                    result.name = updName || result.name;
                    result.age = updAge || result.age;
                    result.gpa = updGpa || result.gpa;
                    result.status = updStatus || result.status;
                    result.updatedAt = new Date();
                }
                alert("Updated information");
                break;
            case 3:
                let delId = prompt("Enter student's id that you want to update information: ");
                let contri = students.filter((value)=>{
                    return value.id==delId;
                })
                if(!contri){
                    alert("Id not exist!");
                }else{
                    
                   let decision =  confirm("You really want to soft delete this student? ");
                    if(!decision){
                        alert('bye')
                    }else{
                        contri.status = "inactive";
                        deletedAt = new Date();
                    }
                }

                break;
            case 4:
                let restoreId = prompt("Enter student's id that you want to update information: ");
                let restorerestore = students.filter((value)=>{
                    return value.id==restoreId;
                })
                if(!restorerestore){
                    alert("Id not exist!");
                }else{
                    restorerestore.status = "Active";
                    updatedAt = new Date();
                }
                break;
            case 5:
                let find = prompt("Enter student's name that you want to find: ").toLowerCase();
                    let search = students.filter((value)=>{
                        return value.name.toLowerCase().includes(find);
                    })
                    if(!search){
                        alert("Not found")
                    }else{
                        console.table(search);  

                    }
                break;
            case 6:
                console.log("1. Dashboard Overview");
                
                console.log(`Total student: ${students.length}`);
                let findActive = students.filter((value)=>{
                    return value.status == "active";
                })
                let countActive = findActive.reduce((acc,value)=>{
                    return acc+value;
                },0)
                console.log(`Total active account: ${countActive}`);
                let findInactive = students.filter((value)=>{
                    return value.status == "inactive";
                })
                let countInactive = findInactive.reduce((acc,value)=>{
                    return acc+value;
                },0)
                console.log(`Total inactive student: ${countInactive}`);
                console.log(`There are ${countActive/students.length*100}% active accounts and ${countInactive/students.length*100}% inactive account`);
                console.log("2. GPA Metrics");
                
                let findActiveGpa = students.filter((value)=>{
                    return value.status == "active";
                })
                let totalActiveGpa = findActiveGpa.reduce((acc,value)=>{
                    return acc+value.gpa;
                },0)
                console.log(`Avarage gpa of all active account: ${totalActiveGpa}`);
                let findInactiveGpa = students.filter((value)=>{
                    return value.status == "inactive";
                })
                let totalInactiveGpa = findInactiveGpa.reduce((acc,value)=>{
                    return acc+value.gpa;
                },0)
                console.log(`Average gpa of all inactive account: ${totalInactiveGpa}`);
                
                console.log(`Avarage gpa of all inactive and active student: ${totalActiveGpa + totalInactiveGpa}`);
                console.log("3. Leaderboard");
                
                let leaderBoard = students.sort((valuea,valueb)=>{
                    return valuea.gpa  - valueb.gpa;
                })
                let topStu = leaderBoard.slice(0,3);
                console.table(topStu);
                console.log("4. Risk Report");
                let filterZeroGpa = students.filter((value)=>{
                    return value.gpa == 0;
                })
                console.log(`Zero gpa student list`);
                    console.table(filterZeroGpa);
                    
                let totalZeroGpa = filterZeroGpa.reduce((acc,value)=>{
                    return acc+value;
                },0)
                let filterBelowGpa = students.filter((value)=>{
                    return value.gpa<3.0;
                })
                totalBelowThree = filterBelowGpa.reduce((acc,value)=>{
                    return acc+value;
                },0)
                console.log(`Below 3.0 gpa student list`);
                    console.table(filterBelowGpa);
                console.log(`Total at risk students: ${totalZeroGpa + totalBelowThree}`);
                
                console.log("5. Academic Distribution");
                console.log("Good student");
                let findGS = students.filter((value)=>{
                    return value.gpa<8.0;
                })
                console.table(findGS);
                console.log("Mid students");
                
                let findMS = students.filter((value)=>{
                    return value.gpa<7.5;

                })
                console.table(findMS);
                console.log("Bad students");
                
                let findBS = students.filter((value)=>{
                    return value.gpa<5.5;
                })
                console.table(findBS)
                break;
            case 7:
                alert("See ya")
                break;
            default:
                alert("Invailid choice!");
                break;
        }
} while (choice!=7);