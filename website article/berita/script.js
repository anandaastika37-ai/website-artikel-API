let myApiKey = "2bd24961-64d8-4e58-835a-2ef1231c1c79";

fetch(`https://content.guardianapis.com/search?api-key=${myApiKey}&show-fields=thumbnail,trailText&page-size=10`)
.then(res => res.json())
.then(data => {


    let news = data.response.results || [];

    if (news.length === 0) {
        console.log("Data kosong");
        return;
    }

    const maintxt = document.getElementById('textthum');
    const mainImg = document.getElementById('img-slide');
    const miniImgs = document.querySelectorAll('.img-slide');
    const miniTexts = document.querySelectorAll('.random-text');

    let validNews = news.filter(item => item.fields && item.fields.thumbnail);

    function loadMiniNews(){
        miniImgs.forEach((img, i) => {
            let item = validNews[Math.floor(Math.random() * validNews.length)];

            if (!item) return;

            img.src = item.fields.thumbnail;
            miniTexts[i].innerText = item.webTitle;

            img.onclick = () => {
                mainImg.src = item.fields.thumbnail;
                maintxt.innerText = item.webTitle;
            };
        });
    }

    let first = validNews[0];
    if (first) {
        mainImg.src = first.fields.thumbnail;
        maintxt.innerText = first.webTitle;
    }

    loadMiniNews();
    setInterval(loadMiniNews, 70000);
});

fetch(`https://content.guardianapis.com/search?api-key=${myApiKey}&show-fields=thumbnail,trailText&page-size=17`)
.then(respon => respon.json())
.then(dberita => {
    let berita = dberita.response.results;
    let wadah = document.getElementById('berita-left');

    berita.forEach(item =>{
        if(!item.fields || !item.fields.thumbnail) return;
        let div = document.createElement('div');
        div.classList.add('thenews');

        div.innerHTML=`
                <img src="${item.fields.thumbnail}" alt="" width="300px">
                <div class="just">
                <h2 id="judul-berita">${item.webTitle}</h2>
                <p id="deskripsi-berita">${item.fields.trailText}</p>
                <h5 id="tanggal-berita">${item.webPublicationDate}</h5>
                </div>
        `
        wadah.appendChild(div)
    })

})

myApiKey2 ='pub_b852f45de0af40a98f3f644915e5fb39'

fetch(`https://newsdata.io/api/1/news?apikey=${myApiKey2}&country=id&language=id&size=10&image=1`)
.then(respon => respon.json())
.then(news => {
    let thenews = news.results;
    let kotak = document.getElementById('thecard');

    thenews.forEach(a => {
        let card = document.createElement('div');
        card.classList.add('second-card')
        
        card.innerHTML = `<img src="${a.image_url}" alt="" width="320px">
                    <div class="thetext">
                    <h2>${a.title}</h2>
                    <p>${a.description}</p>
                    <h4>${a.pubDate}</h4>
                    </div>`
        kotak.appendChild(card)
    })
})