var faceDownURL = "https://img.geocaching.com/cache/bf4e6430-8665-4dd5-8a51-2be39b1d5977.jpg";

window.onload = function() // it is triggered when the content document is displayed
{
	var gameboard = document.getElementById("gameboard");	
	for (let index = 0; index < amountOfCards; index ++)
	{
		var newDiv = document.createElement("div");
		newDiv.className = "cardContainer";
		gameboard.appendChild(newDiv);
		var newFigure = document.createElement("figure");
		newDiv.appendChild(newFigure);
		var newImg = document.createElement("img");
		newFigure.appendChild(newImg);
		newImg.className = "card";
		newImg.id = "card".concat(index.toString());
		newImg.src = faceDownURL;
		newImg.setAttribute("onclick", "flipCard(this)");
	}
}

class Card 
{
	constructor (faceup, deckNumber, cardMatchId)
	{
		this.faceup = faceup;
		this.deckNumber = deckNumber;
		this.cardMatchId = cardMatchId;
	}
}
const card1 = new Card("https://tattoosandscarssaloon.com/cdn/shop/products/b6eaeca7e466f2767ad763451deab923_2000x.jpg?v=1662575692", 1, "A_picas");
const card2 = new Card("https://png.pngtree.com/png-clipart/20230822/original/pngtree-poker-card-icon-minimal-outline-picture-image_8170884.png", 1, "4_picas");
const card3 = new Card("https://previews.123rf.com/images/pandawild/pandawild1509/pandawild150900104/45128542-poker-playing-card-4-heart.jpg", 1, "4_corazones");
const card4 = new Card("https://tattoosandscarssaloon.com/cdn/shop/products/b6eaeca7e466f2767ad763451deab923_2000x.jpg?v=1662575692", 2, "A_picas");
const card5 = new Card("https://png.pngtree.com/png-clipart/20230822/original/pngtree-poker-card-icon-minimal-outline-picture-image_8170884.png", 2, "4_picas");
const card6 = new Card("https://previews.123rf.com/images/pandawild/pandawild1509/pandawild150900104/45128542-poker-playing-card-4-heart.jpg", 2, "4_corazones");

var cardsFlipped = 0;

var cardDeck1 = [card1, card2, card3];
var cardDeck2 = [card4, card5, card6];

var amountOfCards = cardDeck1.length * 2;

var arrangedCardSet = shuffle(cardDeck1.concat(cardDeck2));
 
var cardsMatched = [];

function getRandomInt(max) 
{
  return Math.floor(Math.random() * max);
}

function shuffle(originalArray)
{
	var newArray = [];
	while (originalArray.length > 0)
	{
		var randomIndex = getRandomInt(originalArray.length);
		newArray.push(originalArray[randomIndex]); //ingresa un elemento de index random 
		originalArray.splice(randomIndex, 1); // erases the random index from the original array
	}
	return newArray;
} 

function flipCard(element)
{	
	if (cardsFlipped < 2 && !cardsMatched.includes(element.id)) // verifica que no hayan más de 2 cartas flipped y que la  nueva carta seleccionada no esté flipped previamente
	{
		flipFaceUp(element);
		if (cardsFlipped == 2)
		{
			if (isMatch(cardsMatched[cardsMatched.length-1], cardsMatched[cardsMatched.length-2])) // en javascript no se puede buscar el último elemento de un array con index -1
			{
				setTimeout(function()
				{
					alert("it is a match!");
					cardsFlipped = 0; // setTimeout() is an asynchronous function, meaning that the timer function will not pause execution of other functions in the functions stack // el código después del timeout se ejectua de manera simultánea al timeout, por eso cardsFlipped = 0 no puede estar al final de este bloque if-else  
				}, 10)
			}
			else
			{
				setTimeout(function()
				{
					flipFaceDown(cardsMatched.pop());
					flipFaceDown(cardsMatched.pop()); 
					cardsFlipped = 0;				
				}, 1000)
				
			}	
		}		
	}
}

function isMatch(cardId1, cardId2)
{
	var indexCard1 = parseInt(cardId1.substr(4)); // elimina "card" del id y lo convierte en int
	var indexCard2 = parseInt(cardId2.substr(4));
	return arrangedCardSet[indexCard1].cardMatchId == arrangedCardSet[indexCard2].cardMatchId;
}

function flipFaceUp(element)
{
		var cardIndex = parseInt(element.id.substr(4)); // elimina "card" del id y lo convierte en int
		element.src = arrangedCardSet[cardIndex].faceup; // cambia la imagen de la carta en el mismo orden del array barajeado 
		cardsFlipped++;
		cardsMatched.push(element.id); //adds the id to the end of the array
}

function flipFaceDown(id)
{
	var card = document.getElementById(id);
	card.src = faceDownURL; 
}
