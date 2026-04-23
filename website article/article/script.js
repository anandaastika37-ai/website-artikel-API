let apikey = "2bd24961-64d8-4e58-835a-2ef1231c1c79";

fetch(`https://content.guardianapis.com/search?show-fields=thumbnail&show-tags=contributor&api-key=${apikey}`)
.then(res => res.json())
.then(data => {

    let result = data.response.results;
    let cardRekomen = document.getElementById("rekomen");

    let isi = "";

    for(let i = 0; i < 3; i++){

            let author = result[i].tags.length > 0 
            ? result[i].tags[0].webTitle 
            : "Unknown";

        isi += `
        <div class="rekomendasi-card" id="card-rekomen">
            <h2>${i + 1}</h2>
            <img src="${result[i].fields?.thumbnail || ''}" width="100px">
            <div class="text-rekomen">
                <h4>${result[i].webTitle}</h4>
                <h6>${result[i].webPublicationDate} ${author}</h6>
                <h5>${result[i].sectionName}</h5>
            </div>
        </div>
        `;
    }

    cardRekomen.innerHTML = isi;
});

fetch(`https://content.guardianapis.com/search?section=education&show-fields=thumbnail,trailText&show-tags=contributor&api-key=${apikey}`)
.then(res => res.json())
.then(data => {

    let result = data.response.results;
    let second = document.getElementById('thesecond');

    let card = "";
    for(let i = 0; i < 4; i++){

        let author = result[i].tags.length > 0 
            ? result[i].tags[0].webTitle 
            : "Unknown";

        card += `
        <div class="card-artikel">
            <img src="${result[i].fields?.thumbnail || ''}" width="270px">
            <div class="text-card">
                <h3>${result[i].webTitle}</h3>
                <p>${result[i].fields?.trailText || "Tidak ada deskripsi"}</p>
                <h6>${result[i].webPublicationDate} - ${author}</h6>
                <h4>#${result[i].sectionName}</h4>
            </div>
            <button onclick="window.open('${result[i].webUrl}', '_blank')">
                Baca
            </button>
        </div>
        `;
    }

    second.innerHTML = card;
    
});

fetch(`https://content.guardianapis.com/search?section=business&show-fields=thumbnail,trailText&show-tags=contributor&api-key=${apikey}`)
.then(res => res.json())
.then(data => {
    let result = data.response.results || [];
    let item = result[0]
    let pencipta = item.tags.length > 0 
    ? item.tags[0].webTitle 
    : "unknown";
    let thethird = document.getElementById('thethird')
    let conten = `<div class="third-elemen">
            <img src="${item.fields?.thumbnail || ''}" alt="" width="500px">
            <div class="theconten">
                <div class="third-text">
                <h3>${item.webTitle}</h3>
                <h5>${item.fields?.trailText || 'descipsi tidak ada'}</h5>
                <h6>${item.webPublicationDate} - ${pencipta}</h6>
                </div>
                <div class="third-respon">
                    <i class="fa-regular fa-heart" id="like"></i>
                    <i class="fa-solid fa-comment-dots"></i>
                    <i class="fa-regular fa-bookmark" id="save"></i>
                    <i class="fa-solid fa-share"></i>
                </div>
                <button onclick="window.open('${item.webUrl}', '_blank')">selengkapnya</button>
            </div>
            </div>`
    thethird.innerHTML = conten
let like = document.getElementById('like')
let save = document.getElementById('save')

like.addEventListener("click" , function(){
    like.classList.toggle("fa-solid")
})

save.addEventListener("click" , function(){
    save.classList.toggle("fa-solid")
})


})

let newsIOKey = 'pub_b852f45de0af40a98f3f644915e5fb39'
fetch(`https://newsdata.io/api/1/news?apikey=${newsIOKey}&category=entertainment&q=music`)
.then(res => res.json())
.then(data => {
  let result = data.results;
  let music = document.getElementById('music-article')
  let card = ""
  for(var i = 0; i < 8;i++){
  function img(gambar){
  if(gambar.image_url ){
    return gambar.image_url
  }else{
    return "p.jpg"
  }
  }
    card += `<div class="card-music">
                    <img src="${img(result[i])}" alt="" width="300px" heigth="250px">
                    <div class="text-four">
                        <h1>${result[i].title}</h1>
                        <p>${result[i].description}</p>
                        <h4>${result[i].pubDate}-${result[i].source_id}</h4>
                        <a href="${result[i].link}">selengkapnya</a>
                    </div>
                </div>`
  }

  music.innerHTML = card
})

fetch(`https://newsdata.io/api/1/news?apikey=${newsIOKey}&category=entertainment&q=film`)
.then(res => res.json())
.then(data => {
  let result = data.results
  let film = document.getElementById('film-article')
  let  card = ""
  img = ""
  if(result.image_url = 0){
    img = img.innerHTML = "tidak ada gambar"
  }else{
    img = result.image_url
  }
  for(var i = 0; i < 8;i++){
  function img(gambar){
  if(gambar.image_url ){
    return gambar.image_url
  }else{
    return "p.jpg"
  }
  }
  

    card += `<div class="card-music">
                    <img src="${img(result[i])}" alt="" width="300px" heigth="250px">
                    <div class="text-four">
                        <h1>${result[i].title}</h1>
                        <p>${result[i].description}</p>
                        <h4>${result[i].pubDate}-${result[i].source_id}</h4>
                        <a href="${result[i].link}">selengkapnya</a>
                    </div>
                </div>`
  }
  film.innerHTML = card
})

fetch(`https://newsdata.io/api/1/news?apikey=${newsIOKey}&category=entertainment&q=event`)
.then(res => res.json())
.then(data => {
  console.log(data)
  let result = data.results
  let film = document.getElementById('event-article')
  let  card = ""
  img = ""
  if(result.image_url = 0){
    img = img.innerHTML = "tidak ada gambar"
  }else{
    img = result.image_url
  }
  for(var i = 0; i < 8;i++){
  function img(gambar){
  if(gambar.image_url ){
    return gambar.image_url
  }else{
    return "p.jpg"
  }
  }
  

    card += `<div class="card-music">
                    <img src="${img(result[i])}" alt="" width="300px" heigth="250px">
                    <div class="text-four">
                        <h1>${result[i].title}</h1>
                        <p>${result[i].description}</p>
                        <h4>${result[i].pubDate}-${result[i].source_id}</h4>
                        <a href="${result[i].link}">selengkapnya</a>
                    </div>
                </div>`
  }
  film.innerHTML = card
})