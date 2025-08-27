"use strict";

let quiz = [
    {"id":1  , "vraag":"In welk werelddeel ligt China ?"  , "optie_1": "Azie" , "optie_2": "Europa","optie_3": "Afrika", "antwoord": "Azie" },
    {"id":2  , "vraag":"Welk land ligt rechts van Nederland ?"  , "optie_1": "Belgie" , "optie_2": "Duitsland","optie_3": "Polen", "antwoord": "Duitsland" },
    {"id":3  , "vraag":"In welk land ligt Los Angeles ?"  , "optie_1": "Rusland" , "optie_2": "Zweden","optie_3": "Amerika", "antwoord": "Amerika" },
    {"id":4  , "vraag":"Welk land heeft de vorm van een laars ?"  , "optie_1": "Engeland" , "optie_2": "Italie","optie_3": "Denemarken", "antwoord": "Italie" },
    {"id":5  , "vraag":"Van welk land is Moskou de hoofdstad ?"  , "optie_1": "Kroatie" , "optie_2": "Rusland","optie_3": "Spanje", "antwoord": "Rusland" }
];

	
window.addEventListener("load", handleWindowLoad);

// Deze functie wordt uitgevoerd zodra de pagina volledig geladen is
function handleWindowLoad() {
    // Zoek de knop op met id="vragenKnop" en bewaar deze in de variabele 'button'
    const button = document.getElementById("vragenKnop");

    // Zoek het eerste input-element in de pagina en bewaar dit in de variabele 'inputField'
    const inputField = document.querySelector("input");

    // Koppel een 'event listener' aan de knop.
    // - "click" = het type event (wanneer gebruiker klikt op de knop)
    // - function() { ... } = de functie die uitgevoerd moet worden bij een klik
    button.addEventListener("click", function () {
        // Haal de waarde van het inputveld op (standaard is dit een string)
        // Zet de waarde om naar een getal met Number()
        let inputValue = Number(inputField.value);

        // Controleer of de waarde ongeldig is (geen getal of kleiner dan 1)
        if (Number.isNaN(inputValue) || inputValue < 1) {
            // Toon een waarschuwing
            alert("U moet een geldig en positief getal ingeven! Probeer opnieuw!");
            // Maak het inputveld leeg
            inputField.value = "";
            // Zet de cursor terug in het inputveld zodat de gebruiker opnieuw kan typen
            inputField.focus();
        }
        // Controleer of de waarde groter is dan 5 (want er zijn maar 5 vragen in de quiz)
        else if (inputValue > 5) {
            alert("Er zijn max 5 vragen");
            inputField.value = "";
            inputField.focus();
        }
        // Als de waarde geldig is (tussen 1 en 5), roep de functie 'geneertVragen' aan
        else {
            geneertVragen(inputValue)
        }
    });
}

// Functie om een aantal vragen (aantal = parameter) op het scherm te tonen
function geneertVragen(aantal) {
    // Zoek het element met id="vragen" waar we de quiz in zullen plaatsen
    const output = document.getElementById("vragen");

    // Vul het output-element met een titel en een horizontale lijn
    output.innerHTML = "<h3>De grote landenquiz</h3><hr>";

    // Herhaal dit 'aantal' keer (aantal is wat gebruiker invulde)
    for (let i = 0; i < aantal; i++) {
        // Kies willekeurig een index uit de array 'quiz'
        // quiz.length * Math.random() geeft een decimaal getal tussen 0 en lengte van quiz
        // Math.floor() rondt dit af naar beneden zodat het een geldige index wordt (0-4)
        let keuzeIndex = Math.floor(quiz.length * Math.random());

        // Haal het vraag-object op met deze index
        let vraagObject = quiz[keuzeIndex];

        let vraagHTML;

        // Maak HTML-code voor de vraag en de 3 antwoordknoppen
        // - elke knop krijgt een 'name' = de tekst van de optie zelf
        // - elke knop krijgt een 'value' = het juiste antwoord
        // Zo kan later gecontroleerd worden of de knop gelijk is aan het juiste antwoord
        vraagHTML = `
            <div style="display:flex; align-items:center; gap:10px; margin-bottom:10px;">
                <label>${vraagObject.vraag}</label>
                <button name="${vraagObject.optie_1}" value="${vraagObject.antwoord}">${vraagObject.optie_1}</button>
                <button name="${vraagObject.optie_2}" value="${vraagObject.antwoord}">${vraagObject.optie_2}</button>
                <button name="${vraagObject.optie_3}" value="${vraagObject.antwoord}">${vraagObject.optie_3}</button>
            </div>
        `;

        // Voeg een extra horizontale lijn toe om vragen van elkaar te scheiden
        vraagHTML += "<hr>";

        // Plak deze HTML onder de bestaande inhoud van 'output'
        output.innerHTML += vraagHTML;
    }

    // Selecteer alle knoppen die in 'output' staan (dus alle antwoordknoppen)
    const alleKnoppen = output.querySelectorAll("button");

    // Voor elke knop: voeg een 'click'-listener toe
    // Als er geklikt wordt, wordt de functie 'controleerAntwoord' uitgevoerd
    alleKnoppen.forEach(knop => {
        knop.addEventListener("click", controleerAntwoord);
    });
}

// Functie die wordt uitgevoerd wanneer een antwoordknop wordt aangeklikt
function controleerAntwoord(event) {
    // 'event.target' verwijst naar het element waarop geklikt is (de knop zelf)
    const knop = event.target;

    // Controleer of de naam van de knop (de gekozen optie) gelijk is aan de value (het juiste antwoord)
    if (knop.name === knop.value) {
        // Als het juist is: voeg de CSS-klasse "groen" toe aan de knop
        knop.classList.add("groen");
    } else {
        // Als het fout is: voeg de CSS-klasse "rood" toe aan de knop
        knop.classList.add("rood");
    }

    // Haal de eventlistener weg van deze knop
    // Dit zorgt ervoor dat de knop niet meer opnieuw van kleur kan veranderen
    knop.removeEventListener("click", controleerAntwoord);
}
