const members: { name: string; age?: number }[] = [
  {name: 'Rakesh Gupta', age: 20},
  {name: 'Yash Jangid', age: 40},
  {name: 'Firoz Khan', age: 41},
  {name: 'Amrit Srivastava', age: 17},
  {name: 'Chandraprakash Sharma'},
  {name: 'Swpril Ahuja', age: 45},
  {name: 'Yogesh Khatri', age: 51}
];


// 1. Get array of first names of everyone

const firstNameArray: string[] = members.map(member => member.name.split(' ')[0]);
console.log("firstNameArray - ", firstNameArray);



// 2. Make everyone's last names in UPPERCASE in given array of objects

members.forEach(member => {
  const [ firstName, lastName ] = member.name.split(' ');
  member.name = firstName + " " + lastName.toUpperCase();
});
console.log("Members with updating last name to Upper Case - ", members);



// 3. Get entries where age is between 41-60

const ageBW41_60: { name: string; age?: number }[] = members.filter(member => member.age && (member.age >= 41 && member.age <=60))
console.log("age between 41-60 - ", ageBW41_60);



// 4. Get average age

const averageAge: number = members.reduce((sum, member) => sum + (member.age || 0), 0);
console.log("Average age - ", averageAge / members.length);



// 5. Get Person with maximum age

const maxAgeMember: { name: string; age?: number } | undefined = members.reduce((maxAgeMember, member) => {
  if (member.age) {
    if (!maxAgeMember || (typeof maxAgeMember.age === 'undefined') || member.age > maxAgeMember.age) {
      return member;
    }
    return maxAgeMember;
  }
  return maxAgeMember;
});
console.log("Max Age member - ", maxAgeMember );



// 6. Divide persons in three groups, result should look like
//     {
//       'young': [],
//       'old': [],
//       'noage': []
//     }
//     Less than 35yrs is young, 35 yrs and above is old

const groupPersonWithAge: { [key: string]: { name: string; age?: number }[] } = {
  'young': [],
  'old': [],
  'noage': []
};
members.forEach((member: { name: string; age?: number }) => {
  if(!member.age) groupPersonWithAge.noage.push(member);
  else if(member.age < 35) groupPersonWithAge.young.push(member);
  else if(member.age >= 35) groupPersonWithAge.old.push(member);
});
console.log("Persons with three age groups - ", groupPersonWithAge);





// 7. add a new member to same members array instance at index 2
const newMember: { name: string; age?: number } = {name: "Geetam", age: 24}
members.splice(2, 0, newMember);
console.log("New member added at index 2 in same members array - ", members);





// 8. extract first and second element using destructing

const [ firstElement, secondElement ] = members;
console.log("First Element - ", firstElement);
console.log("Second Element - ", secondElement);




// 9. Create a new array instance adding a new member at index 0,
//    and keeping existing afterwards

// const newMember = {name: "Geetam", age: 24}
const newArray = [newMember, ...members];
console.log("New Array after adding new member and all - ", newArray)





// 10. Extract properties of object using destructuring

members.forEach(member => {
  let { name, age }: { name: string; age?: number } = member;
  console.log("Name:- ", name, "-----", "Age:- ", age);
});




// 11. Rename extracted property of object while destructing

members.forEach(member => {
  let { name: fullName, age: Age }: { name: string; age?: number } = member;
  console.log("Name:- ", fullName, "-----", "Age:- ", Age);
});





// 12. Destructure any property of an object and use spread operator to get remaining properties in an object

members.forEach(member => {
  let { name: fullName, ...restProperties }: { name: string; [key: string]: any } = member;
  console.log("Name:- ", fullName, "-----", "Rest Properties:- ", restProperties);
});



// 13. Create a new object by copying using spread operator, override
//     one of the properties to assign a new value in the same step

const newObject: { name: string; age: number } = {...members[0], age: 70};
console.log("New object - ", newObject);




// 14. Use reduce function on array and object

// const averageAge = members.reduce((sum, member) => sum + (member.age || 0), 0);
// console.log("Average age - ", averageAge / members.length);