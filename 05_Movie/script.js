const searchInput = document.querySelector("#searchInput");
const button = document.querySelector("#searchButton");
const results = document.querySelector("#results");

button.addEventListener("click",function(){
    const movieName = searchInput.value.trim();
    if(movieName ===""){
        results.innerHTML = "<p>Please enter a movie name.</p>";
        return;
    }
    const apiKey = "YOUR_API_KEY" ;
    const url = `https://www.omdbapi.com/?s=${movieName}&apikey=${apiKey}`;
     
    fetch(url)
    .then(response => response.json())
    .then(data => {
        results.innerHTML = "";
        if(data.Response === "False"){
            results.innerHTML = `<p>${data.Error}</p>`;
            return;
        }
        data.Search.forEach(movie => {
            const movieElement = document.createElement("div");
            movieElement.innerHTML = `
                 <img src="${movie.Poster}" alt="${movie.Title}">
                <h3>${movie.Title}</h3>
                <p>Year: ${movie.Year}</p>
                <p>Type: ${movie.Type}</p>
            `;
            results.appendChild(movieElement);
        }) ;
    }) 
    .catch(error => {
        console.error("Error fetching movie data:", error);
        results.innerHTML = "<p>Error fetching movie data.</p>";
    });
})
    