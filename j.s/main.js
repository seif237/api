// هنعمل ركوست لي apiمن علي السيرفر
var alldata = [];
var surchinput=document.getElementById('searchinput')
var surchbttn=document.getElementById('searchbttn')

var alllinks= document.querySelectorAll('.nav-links')
    for(var i=0;i<alllinks.length;i++){
        alllinks[i].addEventListener('click',function(e){
            console.log(e.target.innerHTML)
            getpizza(e.target.innerHTML)
        })
    }


// for(var i=0;i<alllinks.length;i++){
//     alllinks[i].addEventListener('click',function(e){
//         console.log(e.target.innerHTML);
//         console.log(e.target.innerHTML);
//         getpizza(e.target.innerHTML)
//     })
//  }

async function getpizza(recipes) {
    var req = await fetch(`https://forkify-api.jonas.io/api/v2/recipes?search=${recipes}`)
    var data = await req.json();
    console.log(data.data.recipes);
    alldata = data.data.recipes;
    displaydata();
}

surchbttn.addEventListener('click' , function(e){
      e.preventDefault();
      getpizza(surchinput.value)
});

// هنعرض ال api في html 
function displaydata() {
    var cartona = '';
    for (var i = 0; i < alldata.length; i++) {
        cartona += `
         <div class="col-md-3 border shadow mt-3">
            <div class="p-2">
                <img src="${alldata[i].image_url}" width="100%" alt="">
                <h1>${alldata[i].title.split(' ').slice(0, 2).join(' ')}</h1>
            </div>
        </div>
        `;
    }

    document.querySelector('.contpizza').innerHTML = cartona;
}

getpizza();
console.log("Hello, World!");