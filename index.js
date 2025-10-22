//grab your root - what we're appending to
const root = document.querySelector(".root");

//what do we want the HTML to look like (multiple cards)
{/* <div class="card">
        <img />
        <h1>puppy name</h1>
        <h2>puppy breed</h2>
        <button>Show more info</button>
    </div> */}

//Step 2: create the elements I need
    //ul
    //li
    //div
    //h1
    //h2
    //button

const ul = document.createElement("ul");
const li = document.createElement("li");
const div = document.createElement("div");
const h1 = document.createElement("h1");
const h2 = document.createElement("h2");
const button = document.createElement("button");
const img = document.createElement("img")

//classes to add
div.classList.add("card")

//TextContent - can also do innerHTML
h1.textContent = "Abigail"

//Append
root.append(h1);

//rinse and repeat
