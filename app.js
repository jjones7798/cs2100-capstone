let allCryptos= [];

const API_URL=
"https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd";

class Crypto{
    constructor(coin) {
        this.name=coin.name;
        this.symbol=coin.symbol.toUpperCase();
        this.price=coin.current_price;
        this.marketCap=coin.market_cap;
        this.image=coin.image;
        this.change24h =
        coin.price_change_percentage_24h;
    }
}
 async function fetchCryptoData(){
       try{


        const response = await fetch(API_URL);
        
        const data = await response.json();
       
        allCryptos = data.map(
            coin => new Crypto(coin)
        );

        renderCryptos(allCryptos);
    
    } catch (error) {
    
        console.error(
            "Error fetching crypto data:",
            error
        );
    }
   
}   


function renderCryptos(cryptoList){
    const container = document.getElementById("crypto-container");


    container.innerHTML="";

    const fragment = document.createDocumentFragment();

    cryptoList.forEach(crypto => {
      const card= document.createElement("div");
      card.classList.add("crypto-card");

      if(crypto.change24h>= 0){
        card.style.backgroundColor= "#90EE90"
      }
      else {

        card.style.backgroundColor="#FF4436"
      }


      const name=document.createElement("h2");
      name.textContent = crypto.name;

      const symbol= document.createElement("p");
      symbol.textContent= `Symbol: ${crypto.symbol}`;


      const price= document.createElement("p");
      price.textContent= 
      `Price: $${crypto.price.toLocaleString()}`;

      const change = document.createElement("p");

      change.textContent = 
      `24h Change: ${crypto.change24h.toFixed(2)}%`;

        const marketCap = document.createElement("p");
 marketCap.textContent = 
 `Market Cap: $${crypto.marketCap.toLocaleString()}`;

   const image = document.createElement("img");
 image.src = crypto.image;
 image.alt = `${crypto.name} logo`;

        card.appendChild(image);
       card.appendChild(name);
      card.appendChild(symbol);
      card.appendChild(price);
      card.appendChild(change);
      card.appendChild(marketCap);

      fragment.appendChild(card);

      
});


 container.appendChild(fragment);

}

const searchButton =
       document.getElementById("searchButton");

    searchButton.addEventListener("click", () => {
        const nameValue =
        document.getElementById("nameSearch")
        .value
        .toLowerCase();

        const priceValue =
        document.getElementById("priceSearch")
        .value;

        const marketCapValue =
        document.getElementById("marketCapSearch")
        .value;

        let filteredCryptos = allCryptos;

        if (nameValue !== "") {
            filteredCryptos =
            filteredCryptos.filter(crypto =>
                crypto.name
                .toLowerCase()
                .includes(nameValue)
            );
        }

        if(priceValue !== ""){
            filteredCryptos =
            filteredCryptos.filter(crypto =>
                crypto.price <= Number(priceValue)
            );
        }
        if(marketCapValue !== "") {
            filteredCryptos =
            filteredCryptos.filter(crypto =>
                crypto.marketCap >= Number(marketCapValue)
            );
        }
        renderCryptos(filteredCryptos);
    });
const sortSelect =
    document.getElementById("sortSelect");

    sortSelect.addEventListener("change", () => {

        const sortedCryptos = [... allCryptos];

        if(sortSelect.value === "price") {

            sortedCryptos.sort(
                (a, b) => b.price - a.price
            );
        } else if (sortSelect.value === "name") {

            sortedCryptos.sort(
            
            (a,b) => a.name.localeCompare(b.name)
            );
        }
        renderCryptos(sortedCryptos);
    });



const form =
document.getElementById("contactForm");

form.addEventListener("submit", event => {
     
document.getElementById("nameError").textContent= "";
document.getElementById("marketCapError").textContent="";
document.getElementById("priceError").textContent= "";
    event.preventDefault();

    let valid=true;

    const username =
    document.getElementById("username");

    const marketCap = 
    document.getElementById("marketCap");


    const maxPrice =
    document.getElementById("maxPrice");

     if (username.value.trim() === "") {

        document.getElementById("nameError")
        .textContent = "Name required";

        valid=false;
     }
     if (
        maxPrice.value === "" ||
        maxPrice.value <= 0
     )  {
        document.getElementById("priceError")
        .textContent =
        "Price must be greater than 0";

        valid=false;
     }

     if(
        marketCap.value === "" ||
        marketCap.value <= 0
     )      {

        document.getElementById("marketCapError")
        .textContent =
        "Market cap must be greater than 0";
        
        valid=false;
     }


    

     if(valid)  {
        alert("Form submitted successfully!");
     }

});

fetchCryptoData();
