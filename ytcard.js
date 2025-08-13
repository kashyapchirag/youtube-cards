// https://i.ytimg.com/vi/tVzUXW6siu0/hqdefault.jpg?sqp=-oaymwEnCNACELwBSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLDf-xrqgUw55JSfKsoykKVhngkzRA



function createCard(title, cName, views, monthsOld, duration , image) {
    if (views >=1000 && views < 1000000 ){
        views = views/1000;
        views += "K";
    }
    else if (views >=1000000 && views <1000000000){
        views = views/1000000;
        views +="M"
    }
    else if (views >=1000000000){
        views = views/1000000000;
        views +="B";
    }


    let html = `<div class="card">
            <div class="img">
                <img src=${image} alt="">

                <div class="duration"><b>${duration}</b></div>
            </div>

            <div class="text">
                <h1>${title}</h1>
                <p>${cName} • ${views} views • ${monthsOld}</p>
            </div>
        </div>`

        return html;
}

let title = "Installing VS Code & How Websites Work | Sigma Web Development Course - Tutorial #1";
let cName = "CodeWithHarry";
let views = 727000;
let monthsOld = "1 year ago"
let duration = "31:20";
let image = "https://i.ytimg.com/vi/tVzUXW6siu0/hqdefault.jpg?sqp=-oaymwEnCNACELwBSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLDf-xrqgUw55JSfKsoykKVhngkzRA";



let card = createCard(title, cName, views, monthsOld, duration , image);

document.querySelector(".container").insertAdjacentHTML("afterbegin",card);
document.querySelector(".container").insertAdjacentHTML("afterbegin",card);
