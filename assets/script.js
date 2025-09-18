const bottoneNatura = document.getElementById("natura");
const bottoneOrsi = document.getElementById("orsi");
const contenitoreAlbum = document.getElementById("contenitore-album");
//Qui genero la natura
bottoneNatura.addEventListener("click", () => {
  fetch("https://api.pexels.com/v1/search?query=nature", {
    headers: {
      Authorization: "sostituire con chiave",
    },
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error("Errore HTTP: " + response.status);
      }
      return response.json();
    })
    .then((dataApiNatura) => {
      console.log("Risultato:", dataApiNatura);
      //svuoto il contenitore
      contenitoreAlbum.innerText = "";
      dataApiNatura.photos.forEach((foto) => {
        //inizio a collocare le immagini
        const colImg = document.createElement("div");
        colImg.className = "col-md-4 d-flex";
        const cardImg = document.createElement("div");
        cardImg.className = "card mb-4 shadow-sm flex-fill d-flex flex-column";
        const imgNatura = document.createElement("img");
        imgNatura.src = foto.src.medium;
        imgNatura.alt = foto.photographer;
        imgNatura.className = "card-img-top h-100";
        const cardBodyNatura = document.createElement("div");
        cardBodyNatura.className = "card-body";
        const h5Natura = document.createElement("h5");
        h5Natura.style.cursor = "pointer";
        h5Natura.textContent = foto.photographer;
        const btnNaturaView = document.createElement("button");
        btnNaturaView.className = "btn btn-primary";
        btnNaturaView.textContent = "View";
        const btnNaturaHide = document.createElement("button");
        btnNaturaHide.className = "btn btn-primary";
        btnNaturaHide.textContent = "Hide";
        const pNatura = document.createElement("p");
        pNatura.textContent = foto.id;
        //qui appendo tutto
        cardBodyNatura.appendChild(h5Natura);
        cardBodyNatura.appendChild(btnNaturaView);
        cardBodyNatura.appendChild(btnNaturaHide);
        cardBodyNatura.appendChild(pNatura);
        cardImg.appendChild(imgNatura);
        cardImg.appendChild(cardBodyNatura);
        colImg.appendChild(cardImg);
        contenitoreAlbum.appendChild(colImg);
        //Qui metto la funzione di hide
        btnNaturaHide.addEventListener("click", () => {
          colImg.remove();
        });
        imgNatura.addEventListener("click", () => {
          window.location.href = `dettaglio.html?id=${foto.id}`;
        });
        h5Natura.addEventListener("click", () => {
          window.location.href = `dettaglio.html?id=${foto.id}`;
        });
      });
    })
    .catch((error) => {
      console.error("Qualcosa è andato storto:", error);
    });
});
//Qui genero gli Orsi
bottoneOrsi.addEventListener("click", () => {
  fetch("https://api.pexels.com/v1/search?query=bear", {
    headers: {
      Authorization: "OYLsrE4v1VgEQhUPuLnMGnd3W9AUAjtQ2ABolsQYTO6A1sOqDSVBG3te",
    },
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error("Errore HTTP: " + response.status);
      }
      return response.json();
    })
    .then((dataApiOrsi) => {
      console.log("Risultato:", dataApiOrsi);
      //svuoto il contenitore
      contenitoreAlbum.innerText = "";
      dataApiOrsi.photos.forEach((foto) => {
        //inizio a collocare le immagini
        const colImg = document.createElement("div");
        colImg.className = "col-md-4 d-flex";
        const cardImg = document.createElement("div");
        cardImg.className = "card mb-4 shadow-sm flex-fill d-flex flex-column";
        const imgOrsi = document.createElement("img");
        imgOrsi.src = foto.src.medium;
        imgOrsi.alt = foto.photographer;
        imgOrsi.className = "card-img-top h-100";
        const cardBodyOrsi = document.createElement("div");
        cardBodyOrsi.className = "card-body";
        const h5Orsi = document.createElement("h5");
        h5Orsi.style.cursor = "pointer";
        h5Orsi.textContent = foto.photographer;
        const btnOrsiView = document.createElement("button");
        btnOrsiView.className = "btn btn-primary";
        btnOrsiView.textContent = "View";
        const btnOrsiHide = document.createElement("button");
        btnOrsiHide.className = "btn btn-primary";
        btnOrsiHide.textContent = "Hide";
        const pOrsi = document.createElement("p");
        pOrsi.textContent = foto.id;
        //qui appendo tutto
        cardBodyOrsi.appendChild(h5Orsi);
        cardBodyOrsi.appendChild(btnOrsiView);
        cardBodyOrsi.appendChild(btnOrsiHide);
        cardBodyOrsi.appendChild(pOrsi);
        cardImg.appendChild(imgOrsi);
        cardImg.appendChild(cardBodyOrsi);
        colImg.appendChild(cardImg);
        contenitoreAlbum.appendChild(colImg);
        //Qui metto la funzione di hide
        btnOrsiHide.addEventListener("click", () => {
          colImg.remove();
        });
        imgOrsi.addEventListener("click", () => {
          window.location.href = `dettaglio.html?id=${foto.id}`;
        });
        h5Orsi.addEventListener("click", () => {
          window.location.href = `dettaglio.html?id=${foto.id}`;
        });
      });
    })
    .catch((error) => {
      console.error("Qualcosa è andato storto:", error);
    });
});

window.addEventListener("DOMContentLoaded", () => {});
