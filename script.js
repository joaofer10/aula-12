const btnPortal = document.getElementById('btn-portal')
const loader = document.getElementById('loader')
const areaResultado = document.getElementById('resultado-api')
const divCardsTop = document.createElement('div')
const divCardsDown = document.createElement('div')


btnPortal.addEventListener('click', async()=>{

    areaResultado.innerHTML = ""
    loader.classList.remove('hidden')
    
    divCardsTop.id = "top"
    divCardsDown.id = "down"

    // function EmbaralharTop(array) {
    //     for (let r = 0; r < array.length; i++) {
    //         const j =  Math.floor(Math.random() * (i+1))

    //         [array[r], array[j] = array[j], array[r]]
    //     }
    //     return array
    // }
    
    for (let i = 0; i < 4; i++) {
        try {
            const idAleatorio = Math.floor(Math.random() * 826) + 1
            const resposta = await fetch(`https://rickandmortyapi.com/api/character/${idAleatorio}`)
            const dados = await resposta.json()

            loader.classList.add('hidden')
                divCardsTop.innerHTML += `
                    <div class="char-card">
                        <img src="${dados.image}" alt="${dados.name}">
                        <div class="char-info">
                            <h3 class="font-bold text-x1 text-lime-400">${dados.name}</h3>
                            <p class="text-sm text-slate-300">Status: ${dados.status}</p>
                            <p class="text-sm text-slate-300">Espécie: ${dados.species}</p>
                        </div>
                    </div>
                `
                

                // segunda fileira
                divCardsDown.innerHTML += `
                    <div class="char-card">
                        <img src="${dados.image}" alt="${dados.name}">
                        <div class="char-info">
                            <h3 class="font-bold text-x1 text-lime-400">${dados.name}</h3>
                            <p class="text-sm text-slate-300">Status: ${dados.status}</p>
                            <p class="text-sm text-slate-300">Espécie: ${dados.species}</p>
                        </div>
                    </div>
                `

                // const cardTopEmbaralhado = EmbaralharTop([...divCardsTop])

                areaResultado.appendChild(divCardsTop)
                areaResultado.appendChild(divCardsDown)

            }catch(erro){
                loader.classList.add('hidden')
                areaResultado.innerHTML = '<p class="text-red-500">Erro no portal. Tente novamente!</p>'
                console.error(erro)}
    }

    // const EmbaralharTop = Math.floor(Math.random() * divCardsTop.lenght)
    // const EmbaralharDown = Math.floor(Math.random() * divCardsDown.lenght)

})
