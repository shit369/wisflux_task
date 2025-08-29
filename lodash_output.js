const _ = require("lodash");

const members = [
  {name: 'Rakesh Gupta', age: 20},
  {name: 'Yash Jangid', age: 40},
  {name: 'Firoz Khan', age: 41},
  {name: 'Amrit Srivastava', age: 17},
  {name: 'Chandraprakash Sharma'},
  {name: 'Swpril Ahuja', age: 45},
  {name: 'Yogesh Khatri', age: 51}
];


// 1. Get array of first names of everyone

// const firstNameArray = _.map(members, member => member.name.split(' ')[0]);
// console.log("firstNameArray - ", firstNameArray);



// 2. Make everyone's last names in UPPERCASE in given array of objects

// _.each(members, member => {
//   const [ firstName, lastName ] = member.name.split(' ');
//   member.name = firstName + " " + _.toUpper(lastName);
// });
// console.log("Members with updating last name to Upper Case - ", members);



// 3. Get entries where age is between 41-60

// const ageBW41_60 = _.filter(members, member => _.inRange(member.age, 41, 61));
// console.log("age between 41-60 - ", ageBW41_60);



// 4. Get average age

// const averageAge = _.meanBy(members, 'age');
// console.log("Average age - ", averageAge);



// 5. Get Person with maximum age

// const maxAge = _.maxBy(members, 'age');
// console.log("Max Age member - ", maxAge);




// 6. Divide persons in three groups, result should look like
//     {
//       'young': [],
//       'old': [],
//       'noage': []
//     }
//     Less than 35yrs is young, above 35 is old

// const groupPersonWithAge = _.groupBy(members, member => member.age ? (member.age < 35 && "young") || member.age > 35 && "old" : "noage");
// console.log("Persons with three age groups - ", groupPersonWithAge);





// 7. add a new member to same members array instance at index 2

// const newMember = {name: "Geetam", age: 24}
// members.splice(2, 0, newMember);
// console.log("New member added at index 2 in same members array - ", members);





// 8. extract first and second element using destructing

// const [ firstElement, secondElement ] = members;
// console.log("First Element - ", firstElement);
// console.log("Second Element - ", secondElement);

// const picked = _.pick(members, 1, 2);
// console.log("First 2 elements are picked - ", picked);




// 9. Create a new array instance adding a new member at index 0,
//    and keeping existing afterwards

// const newMember = {name: "Geetam", age: 24}
// const newArray = _.concat(newMember, members);
// console.log("New Array after adding new member and all - ", newArray);





// 10. Extract properties of object using destructuring

// _.each(members, member => {
//   let { name, age } = member;
//   console.log("Name:- ", name, "-----", "Age:- ", age);
// });




// 11. Rename extracted property of object while destructing

// _.each(members, member => {
//   let { name: fullName, age: Age } = member;
//   console.log("Name:- ", fullName, "-----", "Age:- ", Age);
// });





// 12. Destructure any property of an object and use spread operator to get remaining properties in an object

// members.forEach(member => {
//   let { name: fullName, ...restProperties } = member;
//   console.log("Name:- ", fullName, "-----", "Rest Properties:- ", restProperties);
// });




// 13. Create a new object by copying using spread operator, override
//     one of the properties to assign a new value in the same step

// const newObject = _.merge({}, members[0], {age: 70});
// console.log("New object - ", newObject);




// 14. Use reduce function on array and object

// const averageAge = _.reduce(members, (sum, member) => sum + (member.age || 0), 0);
// console.log("Average age - ", averageAge / members.length);
