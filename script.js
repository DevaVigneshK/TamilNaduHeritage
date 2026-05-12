console.log("Tamil Nadu Heritage Website Loaded");function showFood(type){

    const content = document.getElementById("food-content");

    if(type === "breakfast"){

        content.innerHTML = `
        <h3>தமிழர் காலை உணவு</h3>

        <p>
        Idli, dosa, pongal, vada, and appam are famous Tamil breakfast foods.
        These foods are healthy and traditionally served with chutney and sambar.
        </p>
        `;
    }

    else if(type === "meals"){

        content.innerHTML = `
        <h3>Traditional Tamil Meals</h3>

        <p>
        Tamil meals are served on banana leaves with rice,
        sambar, rasam, curd, poriyal, kootu, and pickles.
        </p>
        `;
    }

    else if(type === "snacks"){

        content.innerHTML = `
        <h3>Tamil Snacks</h3>

        <p>
        Murukku, mixture, sundal, and thattai are popular Tamil snacks
        enjoyed during festivals and celebrations.
        </p>
        `;
    }

    else if(type === "sweets"){

        content.innerHTML = `
        <h3>Tamil Sweets</h3>

        <p>
        Payasam, adhirasam, jangiri, and mysore pak are famous Tamil sweets.
        </p>
        `;
    }
}