var quotes = [
{'quotes' : "The best way to predict the future is to invent it" , 'author' : "— Alan Kay"},
{'quotes' : "Stay hungry, stay foolish" , 'author' : "— Steve Jobs"},
{'quotes' : "Happiness depends upon ourselves" , 'author' : "— Aristotle"},
{'quotes' : "It always seems impossible until it’s done" , 'author' : "— Nelson Mandela"}






]




function getQuotes() {
 var num = Math.floor(Math.random()*quotes.length)
 document.getElementById("quote").innerHTML = quotes[num].quotes 
 document.getElementById("author").innerHTML = quotes[num].author

     
}