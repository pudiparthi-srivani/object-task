let student = {
  name: "Mahesh",
  age: 30,
  Address: {
    city:"hyderabad",
    state:"telengana",
    }
};
let student2={...student}
student2.Address.city="guntur";
 console.log(student);
 console.log(student2);
 
  