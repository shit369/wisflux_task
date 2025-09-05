var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
var members = [
    { name: 'Rakesh Gupta', age: 20 },
    { name: 'Yash Jangid', age: 40 },
    { name: 'Firoz Khan', age: 41 },
    { name: 'Amrit Srivastava', age: 17 },
    { name: 'Chandraprakash Sharma' },
    { name: 'Swpril Ahuja', age: 45 },
    { name: 'Yogesh Khatri', age: 51 }
];
// 1. Get array of first names of everyone
var firstNameArray = members.map(function (member) { return member.name.split(' ')[0]; });
console.log("firstNameArray - ", firstNameArray);
// 2. Make everyone's last names in UPPERCASE in given array of objects
members.forEach(function (member) {
    var _a = member.name.split(' '), firstName = _a[0], lastName = _a[1];
    member.name = firstName + " " + lastName.toUpperCase();
});
console.log("Members with updating last name to Upper Case - ", members);
// 3. Get entries where age is between 41-60
var ageBW41_60 = members.filter(function (member) { return member.age && (member.age >= 41 && member.age <= 60); });
console.log("age between 41-60 - ", ageBW41_60);
// 4. Get average age
var averageAge = members.reduce(function (sum, member) { return sum + (member.age || 0); }, 0);
console.log("Average age - ", averageAge / members.length);
// 5. Get Person with maximum age
var maxAgeMember = members.reduce(function (maxAgeMember, member) {
    if (member.age) {
        if (!maxAgeMember || (typeof maxAgeMember.age === 'undefined') || member.age > maxAgeMember.age) {
            return member;
        }
        return maxAgeMember;
    }
    return maxAgeMember;
});
console.log("Max Age member - ", maxAgeMember);
// 6. Divide persons in three groups, result should look like
//     {
//       'young': [],
//       'old': [],
//       'noage': []
//     }
//     Less than 35yrs is young, above 35 is old
var groupPersonWithAge = {
    'young': [],
    'old': [],
    'noage': []
};
members.forEach(function (member) {
    if (!member.age)
        groupPersonWithAge.noage.push(member);
    else if (member.age < 35)
        groupPersonWithAge.young.push(member);
    else if (member.age > 35)
        groupPersonWithAge.old.push(member);
});
console.log("Persons with three age groups - ", groupPersonWithAge);
// 7. add a new member to same members array instance at index 2
var newMember = { name: "Geetam", age: 24 };
members.splice(2, 0, newMember);
console.log("New member added at index 2 in same members array - ", members);
// 8. extract first and second element using destructing
var firstElement = members[0], secondElement = members[1];
console.log("First Element - ", firstElement);
console.log("Second Element - ", secondElement);
// 9. Create a new array instance adding a new member at index 0,
//    and keeping existing afterwards
// const newMember = {name: "Geetam", age: 24}
var newArray = __spreadArray([newMember], members, true);
console.log("New Array after adding new member and all - ", newArray);
// 10. Extract properties of object using destructuring
members.forEach(function (member) {
    var name = member.name, age = member.age;
    console.log("Name:- ", name, "-----", "Age:- ", age);
});
// 11. Rename extracted property of object while destructing
members.forEach(function (member) {
    var fullName = member.name, Age = member.age;
    console.log("Name:- ", fullName, "-----", "Age:- ", Age);
});
// 12. Destructure any property of an object and use spread operator to get remaining properties in an object
members.forEach(function (member) {
    var fullName = member.name, restProperties = __rest(member, ["name"]);
    console.log("Name:- ", fullName, "-----", "Rest Properties:- ", restProperties);
});
// 13. Create a new object by copying using spread operator, override
//     one of the properties to assign a new value in the same step
var newObject = __assign(__assign({}, members[0]), { age: 70 });
console.log("New object - ", newObject);
// 14. Use reduce function on array and object
// const averageAge = members.reduce((sum, member) => sum + (member.age || 0), 0);
// console.log("Average age - ", averageAge / members.length);
