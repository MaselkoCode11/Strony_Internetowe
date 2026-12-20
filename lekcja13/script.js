"use strict";

let stickers = ["Panda", "Delfin", "Koliber", "bober", "Wydra", "Wiewiórka", "świstak", "pies", "kot", "małpa", "bombat", "papuga"];

let adjective = ["gigant", "Maluch", "kolos", "śpioch"];

let emoji = ["🎮", "🍟", "🍔", "🚩", "🍚", "🍤"]

console.log(stickers[0]);
console.log(stickers.length);

function drawSticker() {
    let index = Math.floor(Math.random() * stickers.length);
    let index2 = Math.floor(Math.random() * adjective.length);
    let index3 = Math.floor(Math.random() * emoji.length)
    let name = stickers[index] + " " + adjective[index2] + " " + emoji[index3]
    return name;
}

let counter = 0
let table = document.getElementById("album");

function addToAlbum() {
    let sticker = drawSticker();
    let rank = drawRank();
    counter += 1;
    let row = table.insertRow();
    row.insertCell().textContent = counter;
    row.insertCell().textContent = sticker;
    row.insertCell().textContent = rank;
    row.classList.add(rank);
}

let btn = document.getElementById("draw-btn");
btn.addEventListener("click", addToAlbum);

function drawRank() {
    let roll  = Math.random();
    if (roll < 0.1) {
        return "legendarna";
    } else if (roll < 0.3) {
        return "epicka";
    } else if (roll < 0.6) {
        return "dobra";
    } else if (roll < 0.9) {
        return "zwykła";
    }
}