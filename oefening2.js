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

// --------------------------------------------------------------------------------------
// Functie 1 - filterLetters
// Doel: Verwijdert opgegeven letters uit een naam en geeft de nieuwe naam terug.
function filterLetters(name, lettersToFilter) {
    // Controle: als 'name' leeg is of geen string → foutmelding teruggeven
    if (!name || typeof name !== 'string') {
        return "name is niet geldig of geen string"
    }

    // Zet de naam om naar kleine letters (handig om hoofdletters te negeren)
    name = name.toLowerCase();

    // Zet de string om naar een array van letters, zodat we ze apart kunnen bewerken
    let lettersInTheName = name.split("");

    // Controle: lettersToFilter moet bestaan en een array zijn
    if (!lettersToFilter || !Array.isArray(lettersToFilter)) {
        return "lettersToFilter is niet geldig of geen array!"
    }

    // Bepaal de lengte van de naam voor de loop
    let lengthOfName = name.length;

    // Loop door elke letter van de naam
    for (let i = 0; i < lengthOfName; i++) {
        let letter = lettersInTheName[i]; // neem de huidige letter

        // Controleer of de huidige letter voorkomt in de lijst van te verwijderen letters
        if (lettersToFilter.indexOf(letter) > -1) {
            // Als de letter voorkomt → verwijder deze uit de array
            lettersInTheName.splice(i, 1);
        }
    }

    // Plak de overgebleven letters weer samen tot een string
    let newName = lettersInTheName.join('');

    // Geef de nieuwe naam terug
    return newName;
}

// Voorbeeld: haalt 'a', 'e' en 'c' uit "charlie" → resultaat = "hrli"
console.log(filterLetters("charlie", ['a', 'e', 'c']));


// --------------------------------------------------------------------------------------
// Functie 2 - nameAndCitySortedByAge
// Doel: Maakt een nieuwe array met alleen naam, stad en leeftijd van studenten,
// en sorteert die array op leeftijd (jongste → oudste).
function nameAndCitySortedByAge(input) {
    // Controle: input moet een array zijn
    if (!input || !Array.isArray(input)) {
        return "invoer is niet geldig of geen array!"
    }

    // Bepaal de lengte van de array
    let lengthOfArray = input.length;

    // Maak een nieuwe lege array met dezelfde lengte
    let newArray = new Array(lengthOfArray);

    // Loop door de originele lijst van studenten
    for (let i = 0; i < lengthOfArray; i++) {
        let student = input[i]; // neem de i-de student

        // Maak een nieuw object met alleen de nodige gegevens
        let newObject = {
            naam: student.name,
            stad: student.city,
            leeftijd: student.age
        };

        // Stop dit object in de nieuwe array
        newArray[i] = newObject;
    }

    // Sorteer de nieuwe array op leeftijd (ascending)
    newArray.sort((a, b) => a.leeftijd - b.leeftijd);

    // Geef de gesorteerde array terug
    return newArray;
}

// Voorbeeld: toont studenten gesorteerd op leeftijd (jong → oud)
console.log(nameAndCitySortedByAge(students));


// --------------------------------------------------------------------------------------
// Functie 3 - subjectCount
// Doel: Telt hoe vaak elk vak (subject) voorkomt bij alle studenten.
function subjectCount(input) {
    // Bepaal de lengte van de array (aantal studenten)
    let lengthOfArray = input.length;

    // Hier slaan we het resultaat in op: [{subject: 'Math', count: 3}, ...]
    let result = [];

    // Loop door alle studenten
    for (let i = 0; i < lengthOfArray; i++) {
        // Haal de lijst van vakken op die de student volgt
        let followedSubjects = input[i].subjects;

        // Hoeveel vakken heeft deze student?
        let followedSubjectsLength = followedSubjects.length;
        let subject;

        // Loop door alle vakken van deze student
        for (let j = 0; j < followedSubjectsLength; j++) {
            subject = followedSubjects[j]; // neem het huidige vak

            let subjectAlreadyExists = false; // vlag om te checken of vak al in resultaat zit

            // Loop door de result-array om te zien of dit vak al bestaat
            for (let k = 0; k < result.length; k++) {
                if (result[k].subject === subject) {
                    // Vak bestaat al → verhoog de teller
                    result[k].count++;
                    subjectAlreadyExists = true; // markeer dat het vak gevonden is
                    break; // stop deze innerlijke loop, want we zijn klaar
                }
            }

            // Als vak nog niet bestaat in result → voeg nieuw object toe met count 1
            if (!subjectAlreadyExists) {
                result.push({subject: subject, count: 1});
            }
        }
    }

    // Geef de lijst terug met alle vakken en hun telling
    return result;
}

// Voorbeeld: telt hoe vaak elk vak voorkomt bij alle studenten
console.log(subjectCount(students));


// --------------------------------------------------------------------------------------
// Functie 4 - getStudentByGradeAndNameLength
// Doel: Vind de student met de hoogste score (grade).
// Gebruik de lengte van zijn/haar naam als index om een student uit de array te kiezen.
// Als die index niet geldig is → geef de beste student zelf terug.
function getStudentByGradeAndNameLength() {
    // 1. Zoek student met hoogste grade
    let bestStudent = students[0]; // begin met de eerste student

    // Loop door alle studenten om de beste te vinden
    for (let i = 1; i < students.length; i++) {
        if (students[i].grade > bestStudent.grade) {
            bestStudent = students[i]; // vervang als je een betere vindt
        }
    }

    // 2. Bepaal de lengte van de naam van de beste student
    let nameLength = bestStudent.name.length;

    // 3. Controleer of deze lengte als index in de array past
    if (nameLength >= 0 && nameLength < students.length) {
        // Als index geldig is → return de student op die positie
        return students[nameLength];
    } else {
        // Anders → return gewoon de beste student
        return bestStudent;
    }
}

// Voorbeeld: geeft een student terug afhankelijk van naamlengte of beste score
console.log(getStudentByGradeAndNameLength());
