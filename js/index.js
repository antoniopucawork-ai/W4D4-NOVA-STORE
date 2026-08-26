const API_URL =
  "https://striveschool-api.herokuapp.com/api/product/";

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2YTY2MmUzMzA2NDFkYTAwMTUwZTNhNzEiLCJpYXQiOjE3ODc3NTQxODcsImV4cCI6MTc4ODk2Mzc4N30.e_yyb2m726Ae7wls3ylq_WW93ML-RCdo4YCn0ctn_p4"

const productsContainer = document.getElementById("products-container");
const spinner = document.getElementById("loading-spinner");
const errorMessage = document.getElementById("error-message");
const emptyMessage = document.getElementById("empty-message");

const showSpinner = () => {
  spinner.classList.remove("d-none");
};

const hideSpinner = () => {
  spinner.classList.add("d-none");
};

const getProducts = async () => {
  showSpinner();

  errorMessage.classList.add("d-none");
  emptyMessage.classList.add("d-none");

  try {
    const response = await fetch(API_URL, {
      headers: {
        Authorization: `Bearer ${TOKEN}`,
      },
    });

    if (!response.ok) {
      throw new Error(`Errore HTTP: ${response.status}`);
    }

    const products = await response.json();

    console.log("Prodotti ricevuti:", products);

    showProducts(products);
  } catch (error) {
    console.error("Errore durante il recupero dei prodotti:", error);

    errorMessage.classList.remove("d-none");
  } finally {
    hideSpinner();
  }
};

const showProducts = (products) => {
  productsContainer.innerHTML = "";

  if (products.length === 0) {
    emptyMessage.classList.remove("d-none");
    return;
  }

  products.forEach((product) => {
    const col = document.createElement("div");
    col.classList.add(
      "col-12",
      "col-md-6",
      "col-lg-4",
      "col-xl-3",
    );

    const card = document.createElement("div");
    card.classList.add("card", "h-100", "shadow-sm");

    const image = document.createElement("img");
    image.src = product.imageUrl;
    image.alt = product.name;
    image.classList.add("card-img-top", "product-image");

    const cardBody = document.createElement("div");
    cardBody.classList.add("card-body", "d-flex", "flex-column");

    const brand = document.createElement("p");
    brand.classList.add("text-secondary", "text-uppercase", "small");
    brand.innerText = product.brand;

    const title = document.createElement("h5");
    title.classList.add("card-title");
    title.innerText = product.name;

    const description = document.createElement("p");
    description.classList.add("card-text", "text-secondary");
    description.innerText = product.description;

    const price = document.createElement("p");
    price.classList.add("fs-5", "fw-bold", "mt-auto");
    price.innerText = `${Number(product.price).toFixed(2)} €`;

    const buttonsContainer = document.createElement("div");
    buttonsContainer.classList.add("d-grid", "gap-2");

    const detailsButton = document.createElement("a");
    detailsButton.href = `./product.html?id=${product._id}`;
    detailsButton.classList.add("btn", "btn-dark");
    detailsButton.innerText = "Scopri di più";

    const editButton = document.createElement("a");
    editButton.href = `./backoffice.html?id=${product._id}`;
    editButton.classList.add("btn", "btn-outline-secondary");
    editButton.innerText = "Modifica";

    buttonsContainer.appendChild(detailsButton);
    buttonsContainer.appendChild(editButton);

    cardBody.appendChild(brand);
    cardBody.appendChild(title);
    cardBody.appendChild(description);
    cardBody.appendChild(price);
    cardBody.appendChild(buttonsContainer);

    card.appendChild(image);
    card.appendChild(cardBody);

    col.appendChild(card);
    productsContainer.appendChild(col);
  });
};

getProducts();