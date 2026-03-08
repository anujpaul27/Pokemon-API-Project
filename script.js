// Theme Controller
function Theme() {
  let html = document.querySelector("html");
  let current = html.getAttribute("data-theme");
  html.setAttribute("data-theme", current === "dim" ? "retro" : "dim");
}

// static and animation
let check;
const Selected = document.querySelector("select");
Selected.addEventListener("change", async (e) => {
  check = e.target.value;
  const res = await fetch("https://pokeapi.co/api/v2/pokemon");
  const data = await res.json();
  if (check === "Animation") {
    ImageLoadPokemon2(data.results)
  }
  else if (check === 'Static') {
    ImageLoadPokemon(data.results)
  }
  
});

const loadPokemonInfo = async () => {
  const res = await fetch("https://pokeapi.co/api/v2/pokemon");
  const data = await res.json();
  ImageLoadPokemon(data.results);
};

const ImageLoadPokemon = async (CardInfo) => {
  const cardContainer = document.querySelector("#card-container");
  setLoading(true)
  cardContainer.innerHTML = ''
  for (let item of CardInfo) { 
    const res = await fetch(item.url);
    const CardInfo = await res.json();
    // console.log(CardInfo.sprites.back_default);
    // DisplayCard(CardInfo)
    const div = document.createElement("div");
    div.innerHTML = `
        <div class="w-50 h-55 bg-gray-700 rounded-lg mt-4 ">
            <img class="w-30 mx-auto h-30 object-cover "
                src="${CardInfo.sprites.other.home.front_default}" alt="">

            <h1 class="text-xl font-bold text-center ">${CardInfo.name}</h1>
            <div class="w-full flex justify-center gap-3 py-3  ">
                <button onClick='viewDetail(${CardInfo.id})' class="btn btn-success btn-sm  ">View</button>
                <button class="btn btn-secondary btn-sm  ">Book</button>
            </div>
        </div>
        
        `;
        setLoading(false)
    cardContainer.appendChild(div);
  }
};

const ImageLoadPokemon2 = async (CardInfo) => {
  const cardContainer = document.querySelector("#card-container");
  cardContainer.innerHTML = ''
  for (let item of CardInfo) {
    const res = await fetch(item.url);
    const CardInfo = await res.json();
    // console.log(CardInfo.sprites.back_default);
    // DisplayCard(CardInfo)
    const div = document.createElement("div");
    div.innerHTML = `
        <div class="w-50 h-55 bg-gray-700 rounded-lg mt-4 ">
            <img class="w-30 mx-auto h-30 object-cover "
                src="${CardInfo.sprites.other.showdown.front_shiny}" alt="">

            <h1 class="text-xl font-bold text-center ">${CardInfo.name}</h1>
            <div class="w-full flex justify-center gap-3 py-3  ">
                <button onClick='viewDetail(${CardInfo.id})' class="btn btn-success btn-sm  ">View</button>
                <button class="btn btn-secondary btn-sm  ">Book</button>
            </div>
        </div>
        
        `;
    cardContainer.appendChild(div);
  }
};

loadPokemonInfo();

const viewDetail = async (id) => {
  // Specific data fetching
  let res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
  let data = await res.json();

  const modal = document.querySelector("#my_modal_1");
  modal.showModal();
  modal.innerHTML = `
    <div class="modal-box w-80 text-center">
            
            <img class='w-40 h-40 ml-10 ' src="${data.sprites.other.home.front_default}" alt=""/>
            <p class="py-2 mt-7  text-lg">Pokemon Details </p>
            <div class="text-center ">
              <p class="text-left ">Name: ${data.name} </p>
              <p class="text-left ">Height: ${data.height} </p>
              <p class="text-left ">Weight: ${data.weight} </p>
            </div>
            <div class="modal-action">
                <form method="dialog">
                    <!-- if there is a button in form, it will close the modal -->
                    <button class="btn">Close</button>
                </form>
            </div>
        </div>
  
  `;
};

// Search show specific part card
document.querySelector('#input').addEventListener('keyup', async e=> {
  const inputValue = e.target.value.toLowerCase();

  const res = await fetch('https://pokeapi.co/api/v2/pokemon?limit=100')
  const data = await res.json()
  const allCard = data.results
  console.log(allCard);
  if (check === 'Animation')
  {
    const filterCard = allCard.filter(card=> {
      return card.name.toLowerCase().includes(inputValue)
    })
    ImageLoadPokemon2(filterCard)
  }
  else 
  {
    const filterCard = allCard.filter(card=> {
      return card.name.toLowerCase().includes(inputValue)
    })
    ImageLoadPokemon(filterCard)
  }
})

const setLoading = (status) =>
{
  if (status)
  {
    const cardContainer = document.querySelector("#card-container");
    const cardContainer2 = document.querySelector("#card-container2");
    cardContainer.classList.add('hidden')
    cardContainer2.innerHTML = `
    <span class="loading loading-spinner text-secondary"></span>
    `
  }
  else 
  {
    const cardContainer = document.querySelector("#card-container");
    const cardContainer2 = document.querySelector("#card-container2");
    cardContainer.classList.remove('hidden')
    cardContainer2.classList.add('hidden')
  }
}
