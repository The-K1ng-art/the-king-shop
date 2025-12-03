function cambiaIcona(srcName) {
    imgHover = document.getElementById(srcName + "Img");
    
    if (imgHover.getAttribute("src") === "img/" + srcName + "1.png") {
        imgHover.setAttribute("src", "img/" + srcName + "2.png");
    } else {
        imgHover.setAttribute("src", "img/" + srcName + "1.png");
    }
}

function registration() {

    usernameInserita = document.getElementById("username").value;
    passwordInserita = document.getElementById("password").value;
    passwordConferma = document.getElementById("confermaPassword").value;

    users = JSON.parse(localStorage.getItem("users")) || [];
    userExist = users.find(user => user.username === usernameInserita);

    if (usernameInserita === "" || passwordInserita === "" || passwordConferma === "") {
        alert("Completare tutti i campi richiesti.");
        return false;
    }

    if (passwordInserita.length < 8) {
        alert("La password deve contenere almeno 8 caratteri.");
        return false;
    }

    if (passwordInserita !== passwordConferma) {
        alert("Le password non coincidono.");
        return false;
    } else {
        if (userExist) {
            alert("Questo username è gia stato registrato.");
            return false;
        }

        if (!userExist) {
            users.push({
                username: usernameInserita,
                password: passwordInserita
            })

            localStorage.setItem("users", JSON.stringify(users));
            alert("Hai registrato i dati correttamente.");
            window.location.href = "index.html";
        }
    }
}


attempt = 3;

function accedi() {

    body = document.getElementById("body");

    usernameInserita = document.getElementById("usernameLogin").value;
    passwordInserita = document.getElementById("passwordLogin").value;

    users = JSON.parse(localStorage.getItem("users")) || [];
    correctKeys = users.find(user => user.username === usernameInserita && user.password === passwordInserita);

    console.log(users);

    if (usernameInserita === "" || passwordInserita === "") {
        alert("Completare tutti i campi richiesti.");
        return false;
    }

    if (correctKeys) {
        localStorage.setItem("userLogged", usernameInserita);
        alert("Login effettuato correttamente.");
        window.open("home.html");
        return false;
    }

    if (!correctKeys) {
        alert("Credenziali errate.");
        attempt --;

        if (attempt <= 0) {
            alert("Hai terminato i tentativi.");
            body.style.pointerEvents = "none";
        } else {
            alert("Ti rimangono " + attempt + " tentativi.");
        }

        return false;
    }
}

function reset() {

    users = [];

    alert("Hai resettato tutti gli account con successo.");
    localStorage.setItem("users", JSON.stringify(users));
    
}

function homeStart() {

    header = document.getElementById("header");
    nav = document.getElementById("nav");
    main = document.getElementById("main");
    footer = document.getElementById("footer");

    banner = document.getElementById("banner");
    timer = document.getElementById("timer");

    secondi = 10;

    interval = setInterval(() => {

        secondi --;
        timer.innerText = secondi;

        if (secondi == 0) {closeBanner()}

    }, 1000);
}

function closeBanner() {

    clearInterval(interval);

    header.style.pointerEvents = "initial";
    nav.style.pointerEvents = "initial";
    main.style.pointerEvents = "initial";
    footer.style.pointerEvents = "initial";

    banner.classList.toggle("hidden");

    return false;
}

function apriTendina() {
    imgTendina = document.getElementById("imgTendina");
    tendina = document.getElementById("tendina");

    imgTendina.classList.toggle("rotated");
    tendina.classList.toggle("open");
}   

function addToCart(itemName, itemPrice, itemLink) {


    /* Appare il messaggio di avviso */

    header = document.getElementById("header");
    nav = document.getElementById("nav");
    main = document.getElementById("main");
    footer = document.getElementById("footer");

    avviso = document.getElementById("alert");
    

    avviso.classList.toggle("activated");

    header.style.pointerEvents = "none";
    nav.style.pointerEvents = "none";
    main.style.pointerEvents = "none";
    footer.style.pointerEvents = "none";

    setTimeout(() => {
        
        avviso.classList.toggle("activated");

        header.style.pointerEvents = "initial";
        nav.style.pointerEvents = "initial";
        main.style.pointerEvents = "initial";
        footer.style.pointerEvents = "initial";

    }, 2500);


    /* Aggiungo il prodotto nel carrello */

    users = JSON.parse(localStorage.getItem("users"));
    userLogged = localStorage.getItem("userLogged");

    utente = users.find(user => user.username === userLogged);
    utente.cart = utente.cart || []; 

    productExist = utente.cart.find(product => product.itemName === itemName);

    if (productExist) {
        
        productExist.quantity ++;

    } else {

        utente.cart.push({
            itemName: itemName,
            itemPrice: itemPrice,
            itemLink: itemLink,
            quantity: 1
        })

    }

    localStorage.setItem("users", JSON.stringify(users));

    console.log(users);
}

function vaiCarrello() {

    users = JSON.parse(localStorage.getItem("users"));
    userLogged = localStorage.getItem("userLogged");

    utente = users.find(user => user.username === userLogged);
    utente.cart = utente.cart; 

    if (!utente.cart) {
        alert("Il carrello è vuoto.");
        return false;
    } else {
        window.location.href = "cart.html";
    }
}

function showCart() {

    users = JSON.parse(localStorage.getItem("users"));
    userLogged = localStorage.getItem("userLogged");

    utente = users.find(user => user.username === userLogged);

    if (utente.cart.length == 0) {
        utente.cart = null;
        localStorage.setItem("users", JSON.stringify(users));   
        window.open("home.html");
        window.close("cart.html");
    }

    console.log(utente.cart);
    console.log(users);

    divArticoli = document.getElementById("boxArticoli");

    total = 0;

    utente.cart.forEach(item => {

        total += item.itemPrice * item.quantity;
        
        divArticoli.innerHTML += `<div class="prodotto">
                <div class="imgProdotto">
                    <img src="${item.itemLink}" alt="${item.itemName}">
                </div>
                <div class="denominazione">
                    <h2>${item.itemName}</h2>
                </div>
                <div class="prezzo">
                    <h2>${item.itemPrice} €</h2>
                </div>
                <div class="quantita">
                    <h2>x ${item.quantity}</h2>
                </div>
                <div class="rimuovi">
                    <button type="button" id="rimuovi${item.itemName}" name="rimuovi${item.itemName}" onclick="remove('${item.itemName}')">Rimuovi</button>
                </div>
            </div>`

    });

    divSconto = document.getElementById("sconto");
    divSpedizione = document.getElementById("spedizione");
    divIva = document.getElementById("iva");
    divTotale = document.getElementById("totale");

    sconto = 0;
    spedizione = 0;
    iva = 0;

    if (utente.cart.length >= 3) {

        sconto = total * 15 / 100;
        total -= sconto;

        if (total >= 5000) {

            spedizione = 0;
            iva = total * 22 / 100;
            total += iva;

        } else {

            spedizione = total * 20 / 100;
            total += spedizione;

            iva = total * 22 / 100;
            total += iva;

        }

    } else if (utente.cart.length >= 5) {

        sconto = total * 30 / 100;
        total -= sconto;

        if (total >= 5000) {

            spedizione = 0;
            iva = total * 22 / 100;
            total += iva;

        } else {

            spedizione = total * 20 / 100;
            total += spedizione;

            iva = total * 22 / 100;
            total += iva;

        }

    } else {

        sconto = 0;
        total -= sconto;

        if (total >= 5000) {

            spedizione = 0;
            iva = total * 22 / 100;
            total += iva;

        } else {

            spedizione = total * 20 / 100;
            total += spedizione;

            iva = total * 22 / 100;
            total += iva;

        }

    }

    divSconto.innerText = sconto.toFixed(2) + " €";
    divSpedizione.innerText = spedizione.toFixed(2) + " €";
    divIva.innerText = iva.toFixed(2) + " €";
    divTotale.innerText = total.toFixed(2) + " €";

}

function remove(oggettoName) {

    users = JSON.parse(localStorage.getItem("users"));
    userLogged = localStorage.getItem("userLogged");

    utente = users.find(user => user.username === userLogged);
    articolo = utente.cart.find(product => product.itemName === oggettoName);


    if (articolo.quantity > 1) {
        articolo.quantity --;
        console.log(articolo);
        localStorage.setItem("users", JSON.stringify(users));
        window.location.reload("cart.html");
    } else {
        utente.cart = utente.cart.filter(product => product.itemName !== oggettoName);
        localStorage.setItem("users", JSON.stringify(users));

        window.location.reload("cart.html");
    }
}

function apriInfo() {

    imgInfo = document.getElementById("imgInfo");
    info = document.getElementById("info");

    imgInfo.classList.toggle("rotated");
    info.classList.toggle("open");

}

function conferma() {
    users = JSON.parse(localStorage.getItem("users"));
    userLogged = localStorage.getItem("userLogged");

    utente = users.find(user => user.username === userLogged);
    utente.ordini = utente.ordini || [];

    alert("Hai confermato il tuo ordine.");

    utente.ordini.push({
        ordine: utente.cart,
        totale: total
    })

    utente.cart = null;
    localStorage.setItem("users", JSON.stringify(users));
    
    window.open("home.html");
    window.close("cart.html");
}

function loadPersonal() {

    /* Prima imposto e mostro la scheda sui dati personali */

    users = JSON.parse(localStorage.getItem("users"));
    userLogged = localStorage.getItem("userLogged");

    utente = users.find(user => user.username === userLogged);
    utente.ordini = utente.ordini;


    inputUsername = document.getElementById("username");
    inputPassword = document.getElementById("password");

    sottotitolo = document.getElementById("sottotitolo");

    btnAnnulla = document.getElementById("annulla");
    btnModifica = document.getElementById("modifica");
    btnSalva = document.getElementById("salva");

    inputUsername.disabled = true;
    inputUsername.value = utente.username;

    sottotitolo.innerText = "I tuoi dati:";

    inputPassword.disabled = true;
    inputPassword.value = utente.password;


    /* Imposta e mostra la scheda sugli ordini effettuati */

    console.log(users);
    console.log(utente.ordini);

    divOrdini = document.getElementById("ordini");
    divNulla = document.getElementById("nulla");

    if (!utente.ordini) {
        divNulla.style.display = "block";
        divOrdini.style.display = "none";
    } else {
        divNulla.style.display = "none";
        divOrdini.style.display = "block";

        n = 0;

        utente.ordini.forEach(item => {
            n ++;

            divOrdini.innerHTML += `<div class="ordine">
                    <div class="prodotti" id="info${n}" name="info${n}">
                    </div>
                    <div class="totale">
                        <img src="img/info.png" alt="" onclick="showInfo('${n}')">
                        <h2>Tot:</h2>
                        <h2 id="totOrdine${n}" name="totOrdine${n}">${item.totale.toFixed(2)} €</h2>
                    </div>
                </div>`;
        })

        i = 0;

        utente.ordini.forEach(({ordine}) => {

            i ++;

            divProdotti = document.getElementById("info" + i);

            ordine.forEach(prodotto => {
                

                divProdotti.innerHTML += `<div class="prodotto">
                            <div class="imgProdotto">
                                <img src="${prodotto.itemLink}" alt="${prodotto.itemName}">
                            </div>
                            <div class="nomeProdotto">
                                <h3>${prodotto.itemName}</h3>
                            </div>
                            <div class="prezzoProdotto">
                                <h3>${prodotto.itemPrice} €</h3>
                            </div>
                            <div class="quantitaProdotto">
                                <h3>x ${prodotto.quantity}</h3>
                            </div>
                        </div>`;
            })

            
        })

    }

}

function showPassword() {
    imgPassword = document.getElementById("eyePassword");
    inputPassword = document.getElementById("password");

    srcOpen = "img/show-password.png";
    srcClose = "img/hide-password.png";

    if (imgPassword.getAttribute("src") === srcOpen) {
        imgPassword.setAttribute("src", srcClose);
        inputPassword.setAttribute("type", "text");
    } else {
        imgPassword.setAttribute("src", srcOpen);
        inputPassword.setAttribute("type", "password");
    }
}

function change() {
    inputUsername = document.getElementById("username");
    inputPassword = document.getElementById("password");

    sottotitolo = document.getElementById("sottotitolo");

    card = document.getElementById("card");
    field1 = document.getElementById("field1");
    field2 = document.getElementById("field2");

    btnAnnulla = document.getElementById("btnAnnulla");
    btnModifica = document.getElementById("btnModifica");
    btnSalva = document.getElementById("btnSalva");


    card.classList.toggle("changed");

    sottotitolo.innerText = "Modifica i tuoi dati:";

    inputUsername.disabled = false;
    inputPassword.disabled = false;

    btnAnnulla.classList.toggle("show");
    btnModifica.classList.toggle("hide");
    btnSalva.classList.toggle("show");  

}

function annulla() {

    users = JSON.parse(localStorage.getItem("users"));
    userLogged = localStorage.getItem("userLogged");

    utente = users.find(user => user.username === userLogged);

    inputUsername = document.getElementById("username");
    inputPassword = document.getElementById("password");

    sottotitolo = document.getElementById("sottotitolo");

    card = document.getElementById("card");
    field1 = document.getElementById("field1");
    field2 = document.getElementById("field2");


    btnAnnulla = document.getElementById("btnAnnulla");
    btnModifica = document.getElementById("btnModifica");
    btnSalva = document.getElementById("btnSalva");


    card.classList.toggle("changed");

    sottotitolo.innerText = "I tuoi dati:";

    inputUsername.disabled = true;
    inputUsername.value = utente.username;

    inputPassword.disabled = true;
    inputPassword.value = utente.password;

    btnAnnulla.classList.toggle("show");
    btnModifica.classList.toggle("hide");
    btnSalva.classList.toggle("show");

}

function save() {

    users = JSON.parse(localStorage.getItem("users"));
    userLogged = localStorage.getItem("userLogged");

    utente = users.find(user => user.username === userLogged);

    inputUsername = document.getElementById("username");
    inputPassword = document.getElementById("password");

    sottotitolo = document.getElementById("sottotitolo");

    card = document.getElementById("card");
    field1 = document.getElementById("field1");
    field2 = document.getElementById("field2");

    btnAnnulla = document.getElementById("btnAnnulla");
    btnModifica = document.getElementById("btnModifica");
    btnSalva = document.getElementById("btnSalva");

    if (inputPassword.value.length < 8) {
        alert("La password deve contenere almeno 8 caratteri.");
        return false;
    }

    if (inputUsername.value === utente.username && inputPassword.value === utente.password) {
        alert("Non hai effettuato alcuna modifica.");
        return false;
    }

    userExist = users.find(user => user.username === inputUsername.value);

    if (userExist && inputUsername.value !== utente.username) {
        alert("Questo username è già stato registrato.");
        return false;
    } else {
        
        utente.username = inputUsername.value;
        utente.password = inputPassword.value;

        localStorage.setItem("users", JSON.stringify(users));

    }

    card.classList.toggle("changed");

    sottotitolo.innerText = "I tuoi dati:";

    inputUsername.disabled = true;
    inputUsername.value = utente.username;

    inputPassword.disabled = true;
    inputPassword.value = utente.password;

    btnAnnulla.classList.toggle("show");
    btnModifica.classList.toggle("hide");
    btnSalva.classList.toggle("show");

    setTimeout(() => {
        alert("Hai modificato i tuoi dati con successo.");
    }, 700);

}

function changeIcon(modifieName) {
    imgDelete = document.getElementById("imgDelete");

    imgDelete.setAttribute("src", "img/delete-" + modifieName +".png");
}

function exit() {
    localStorage.removeItem("userLogged");
    
    window.close("personale.html");
}

function cancella() {

    alert("Hai eliminato i tuoi dati con successo.");
    
    users = JSON.parse(localStorage.getItem("users"));
    userLogged = localStorage.getItem("userLogged");

    users = users.filter(user => user.username !== userLogged);

    localStorage.setItem("users", JSON.stringify(users));

    localStorage.removeItem("userLogged");

    window.close("personale.html");
}

function showInfo(nOrdine) {
    divInfo = document.getElementById("info" + nOrdine);

    divInfo.classList.toggle("open");
}