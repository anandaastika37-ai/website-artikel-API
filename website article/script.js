// imgberubah
let gambar =['imgthum/thum 1.png' ,'imgthum/thum 2.png' , 'imgthum/thum 3.jpg'];
let index = 0;
setInterval (function (){
    index++;
    if(index >= gambar.length){
        index = 0
    }
    document.getElementById('thum').src= gambar[index];
}, 2000)
//end


function iconcuaca(kondisi){
    switch(kondisi){
        case "Clear" :
        return "imgweather/clear-sky.png";
        case "Rain" :
        return "imgweather/rainy-day.png";
        case "Thunderstorm":
        return "imgweather/thunder.png";
        case "Snow":
        return "imgweather/snowy.png";
        case "Clouds":
        return "imgweather/cloudy.png";
        default:
        return "imgweather/cloudy.png";
}
}

let apikey = "8ed4cafbcb4434484994ed5abbbaa5de";
let btn = document.getElementById("submit");
let search = document.getElementById("search");

btn.addEventListener("click" , function(e){
    e.preventDefault();
    let value = search.value;

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${value}&appid=${apikey}&units=metric`)
    .then(res => res.json())
    .then(data => {
            if (data.cod !== 200) {
            throw new Error("Kota tidak ditemukan");
            }

        document.getElementById('temp').innerHTML = data.main.temp + "°C";
        document.getElementById('angin').innerHTML = data.wind.speed + "km/h";
        document.getElementById('kota').innerHTML = data.name;
        document.getElementById('cuaca').innerHTML = data.weather[0].main;

        let kond = data.weather[0].main;
        let iconnya = iconcuaca(kond);
        document.getElementById('theicon').src = iconnya;
        let wind = document.getElementById('wind');
        wind.style.display = 'inline-block';
        document.querySelector('.alert').style.display = "none";
        function updetetime(){
            let date = new Date();
            let strdate = date.toLocaleDateString();
            document.getElementById('tanggal').innerHTML = strdate;
        }
        setInterval(() => {
            updetetime();
        }, 1000);

    })
    .catch(() => {
    let wadah = document.getElementById('a');
    wadah.innerHTML = '<h1 class="alert">Kota tidak ditemukan</h1>';
    })

})