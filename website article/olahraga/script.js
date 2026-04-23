fetch(`https://www.thesportsdb.com/api/v1/json/3/eventsnextleague.php?id=4328`)
.then(res => res.json())
.then(data => {
    let event = data.events || [];
    let html = ""
    let jadwal = document.getElementById('jadwal-card')

    event.forEach((e ,i)=> {
        if(i < 6){
        html += `
        <div class="jadwal">
                    <div class="vs">
                    <div class="home team">
                            <img src="${e.strHomeTeamBadge}" width="30">
                            <h3>${e.strHomeTeam}</h3>
                        </div>
                        <h5>VS</h5>
                        <div class="away team">
                            <img src="${e.strAwayTeamBadge}" width="30">
                            <h3>${e.strAwayTeam}</h3>
                        </div>
                    </div>
                        <div class="ket">
                            <h4>${e.strVenue}</h4>
                            <h6>${e.dateEvent} - ${e.strTime}</h6>
                        </div>
        </div>
        `
        }

    });

    jadwal.innerHTML = html
})

fetch("https://www.thesportsdb.com/api/v1/json/3/lookuptable.php?l=4328&s=2024-2025")
.then(res => res.json())
.then(data => {
    let klasemen = data.table || [];
    let card ="";
    let container = document.getElementById('klasemen-cards')

    klasemen.forEach(e => {
        card += `<div class="a">
        <h1>${e.intRank}</h1>
        <img src="${e.strBadge}" alt="" width="70px">
        <div class="card-klasemen">
                    <h3>${e.strTeam}</h3>
                    <h5>Poin :${e.intPoints}</h5>
                    <h6>Menang :${e.intWin}</h6>
                    <h6>Kalah :${e.intLoss}</h6>
                </div>
            
        </div>`
        console.log(e)
    })

    container.innerHTML = card
});


let apikey = 'pub_fb37fb5998f642b996998258a2136903'

fetch(`https://newsdata.io/api/1/news?apikey=${apikey}&category=sports&country=id&language=id`)
.then(res => res.json())
.then(data => {
    let result = data.results;
    let card = "";
    let news = document.getElementById('sport-news');

    for(var i = 0 ; i < 5 ; i++){
        card += `<div class="l-card">
                    <img src="${result[i].image_url || 'P.jpg'} " alt="" width="350px" height="200px">
                    <div class="teks-l">
                        <h1>${result[i].title}</h1>
                        <p>${result[i].description}</p>
                        <h6>${result[i].source_id}</h6>
                        <a href="${result[i].link}">Baca</a>
                    </div>
                    
                </div>`
    }

    news.innerHTML = card
})