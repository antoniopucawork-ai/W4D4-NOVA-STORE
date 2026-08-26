const API_URL =
  "https://striveschool-api.herokuapp.com/api/product/";

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2YTY2MmUzMzA2NDFkYTAwMTUwZTNhNzEiLCJpYXQiOjE3ODc3NTQxODcsImV4cCI6MTc4ODk2Mzc4N30.e_yyb2m726Ae7wls3ylq_WW93ML-RCdo4YCn0ctn_p4"

const params = new URLSearchParams(window.location.search);
const productId = params.get("id");

const productContainer = document.getElementById("product-container");
const spinner = document.getElementById("loading-spinner");
const errorMessage = document.getElementById("error-message");

const showSpinner = () => {
  spinner.classList.remove("d-none");
};

const hideSpinner = () => {
  spinner.classList.add("d-none");
};

const getProduct = async () => {
  showSpinner();

  try {
    const response = await fetch(`${API_URL}${productId}`, {
      headers: {
        Authorization: `Bearer ${TOKEN}`,
      },
    });

    console.log("Status:", response.status);

    if (!response.ok) {
      throw new Error(`Errore HTTP: ${response.status}`);
    }

    const product = await response.json();

    console.log(product);

    showProduct(product);
  } catch (error) {
    console.error(error);

    errorMessage.classList.remove("d-none");
  } finally {
    hideSpinner();
  }
};

const showProduct = (product) => {
  productContainer.innerHTML = "";

  const row = document.createElement("div");
  row.classList.add("row", "align-items-center", "g-5");

  const imageCol = document.createElement("div");
  imageCol.classList.add("col-12", "col-md-6");

  const image = document.createElement("img");
  image.src = product.imageUrl;
  image.alt = product.name;
  image.classList.add("img-fluid", "product-detail-image");

  imageCol.appendChild(image);

  const infoCol = document.createElement("div");
  infoCol.classList.add("col-12", "col-md-6");

  const brand = document.createElement("p");
  brand.classList.add("text-secondary", "text-uppercase", "fw-semibold");
  brand.innerText = product.brand;

  const title = document.createElement("h1");
  title.innerText = product.name;

  const description = document.createElement("p");
  description.innerText = product.description;

  const price = document.createElement("h3");
  price.innerText = `${Number(product.price).toFixed(2)} €`;

  const editButton = document.createElement("a");
  editButton.href = `./backoffice.html?id=${product._id}`;
  editButton.classList.add("btn", "btn-dark", "me-2");
  editButton.innerText = "Modifica";

  const homeButton = document.createElement("a");
  homeButton.href = "./index.html";
  homeButton.classList.add("btn", "btn-outline-dark");
  homeButton.innerText = "Torna alla Home";

  infoCol.appendChild(brand);
  infoCol.appendChild(title);
  infoCol.appendChild(description);
  infoCol.appendChild(price);
  infoCol.appendChild(editButton);
  infoCol.appendChild(homeButton);

  row.appendChild(imageCol);
  row.appendChild(infoCol);

  productContainer.appendChild(row);
};

getProduct();