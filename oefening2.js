"use strict";

const students = [
    {
        name: 'Alice',
        age: 20,
        subjects: ['Math', 'Physics', 'Chemistry'],
        city: 'New York',
        grade: 85
    },
    {
        name: 'Bob',
        age: 22,
        subjects: ['English', 'History', 'Geography'],
        city: 'San Francisco',
        grade: 92
    },
    {
        name: 'Charlie',
        age: 21,
        subjects: ['Biology', 'Chemistry', 'Physics'],
        city: 'Los Angeles',
        grade: 78
    },
    {
        name: 'David',
        age: 19,
        subjects: ['Computer Science', 'Math', 'Physics'],
        city: 'Chicago',
        grade: 90
    },
    {
        name: 'Emily',
        age: 20,
        subjects: ['English', 'Art', 'Music'],
        city: 'Boston',
        grade: 88
    },
    {
        name: 'Frank',
        age: 23,
        subjects: ['Chemistry', 'Biology', 'Math'],
        city: 'Houston',
        grade: 81
    },
    {
        name: 'Grace',
        age: 21,
        subjects: ['History', 'English', 'Geography'],
        city: 'Seattle',
        grade: 95
    },
    {
        name: 'Hannah',
        age: 19,
        subjects: ['Physics', 'Chemistry', 'Biology'],
        city: 'Miami',
        grade: 87
    },
    {
        name: 'Isaac',
        age: 22,
        subjects: ['Math', 'Computer Science', 'Physics'],
        city: 'Dallas',
        grade: 79
    },
    {
        name: 'Jane',
        age: 20,
        subjects: ['Chemistry', 'English', 'Art'],
        city: 'Philadelphia',
        grade: 93
    }
];

//Functie 1
function filterLetters(name, lettersToFilter) {
    if (!name || typeof name !== 'string') {
        return "name is niet geldig of geen string"
    }

    name = name.toLowerCase();
    let lettersInTheName = name.split("");

    if (!lettersToFilter || !Array.isArray(lettersToFilter)) {
        return "lettersToFilter is niet geldig of geen array!"
    }

    let lengthOfName = name.length;
    for (let i = 0; i < lengthOfName; i++) {
        let letter = lettersInTheName[i];

        if (lettersToFilter.indexOf(letter) > -1) {
            lettersInTheName.splice(i, 1);
        }
    }

    let newName = lettersInTheName.join('');

    return newName;
}

console.log(filterLetters("charlie", ['a', 'e', 'c']));


//--------------------------------------------------------------------------------------
//Functie 2
function nameAndCitySortedByAge(input) {
    if ( !input || !Array.isArray(input)) {
        return "invoer is niet geldig of geen array!"
    }

    let lengthOfArray = input.length;

    let newArray = new Array(lengthOfArray);

    for (let i = 0; i < lengthOfArray; i++) {
        let student = input[i];

        let newObject = {
            naam: student.name,
            stad: student.city,
            leeftijd: student.age
        };

        newArray[i] = newObject;
    }

    newArray.sort((a, b) => a.leeftijd - b.leeftijd);

    return newArray;
}

console.log(nameAndCitySortedByAge(students));


//--------------------------------------------------------------------------------------
//Functie 3

function subjectCount(input) {
    let lengthOfArray = input.length;

    let result = [];

    for (let i = 0; i < lengthOfArray; i++) {
        let followedSubjects = input[i].subjects;

        let followedSubjectsLength = followedSubjects.length;
        let subject;

        for (let j = 0; j < followedSubjectsLength; j++) {
            subject = followedSubjects[j];

            let subjectAlreadyExists = false;

            for (let k = 0; k < result.length; k++) {
                if (result[k].subject === subject) {
                    result[k].count++;
                    subjectAlreadyExists = true
                    break;
                }
            }

            if (!subjectAlreadyExists) {
                result.push({subject: subject, count: 1});
            }
        }
    }

    return result;
}


console.log(subjectCount(students));