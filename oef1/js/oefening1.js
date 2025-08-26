"use strict";

let quiz = [
    {"id":1  , "vraag":"In welk werelddeel ligt China ?"  , "optie_1": "Azie" , "optie_2": "Europa","optie_3": "Afrika", "antwoord": "Azie" },
    {"id":2  , "vraag":"Welk land ligt rechts van Nederland ?"  , "optie_1": "Belgie" , "optie_2": "Duitsland","optie_3": "Polen", "antwoord": "Duitsland" },
    {"id":3  , "vraag":"In welk land ligt Los Angeles ?"  , "optie_1": "Rusland" , "optie_2": "Zweden","optie_3": "Amerika", "antwoord": "Amerika" },
    {"id":4  , "vraag":"Welk land heeft de vorm van een laars ?"  , "optie_1": "Engeland" , "optie_2": "Italie","optie_3": "Denemarken", "antwoord": "Italie" },
    {"id":5  , "vraag":"Van welk land is Moskou de hoofdstad ?"  , "optie_1": "Kroatie" , "optie_2": "Rusland","optie_3": "Spanje", "antwoord": "Rusland" }
];

	
window.addEventListener("load", handleWindowLoad);

function handleWindowLoad() {
    const button = document.getElementById("vragenKnop");
    const inputField = document.querySelector("input");

    button.addEventListener("click", function () {
        let inputValue = Number(inputField.value);

        if (Number.isNaN(inputValue) || inputValue < 1) {
            alert("U moet een geldig en positief getal ingeven! Probeer opnieuw!");
            inputField.value = "";
            inputField.focus();
        }
        else if (inputValue > 5) {
            alert("Er zijn max 5 vragen");
            inputField.value = "";
            inputField.focus();
        }
        else {
            geneertVragen(inputValue)
        }
    });
}

function geneertVragen(aantal) {
    const output = document.getElementById("vragen");
    output.innerHTML = "<h3>De grote landenquiz</h3><hr>";

    for (let i = 0; i < aantal; i++) {
        // willekeurig index kiezen (tussen 0 en 4 want je hebt 5 vragen)
        let keuzeIndex = Math.floor(quiz.length * Math.random());
        let vraagObject = quiz[keuzeIndex];


        let vraagHTML;

        // vraag tonen en drie knoppen maken (met value = juiste antwoord)
        vraagHTML = `
            <div style="display:flex; align-items:center; gap:10px; margin-bottom:10px;">
                <label>${vraagObject.vraag}</label>
                <button name="${vraagObject.optie_1}" value="${vraagObject.antwoord}">${vraagObject.optie_1}</button>
                <button name="${vraagObject.optie_2}" value="${vraagObject.antwoord}">${vraagObject.optie_2}</button>
                <button name="${vraagObject.optie_3}" value="${vraagObject.antwoord}">${vraagObject.optie_3}</button>
            </div>
        `;

        // een <hr> toevoegen om de vragen te scheiden
        vraagHTML += "<hr>";

        // toevoegen aan output
        output.innerHTML += vraagHTML;
    }

    // hier alle knoppen selecteren en listener toevoegen
    const alleKnoppen = output.querySelectorAll("button");
    alleKnoppen.forEach(knop => {
        knop.addEventListener("click", controleerAntwoord);
    });
}

function controleerAntwoord(event) {
    const knop = event.target;

    if (knop.name === knop.value) {
        knop.classList.add("groen");
    } else {
        knop.classList.add("rood");
    }

    // eventlistener uitschakelen zodat de knop niet meer van kleur verandert
    knop.removeEventListener("click", controleerAntwoord);
}