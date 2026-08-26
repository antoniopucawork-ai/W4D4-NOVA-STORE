console.log("backoffice.js collegato");

const API_URL =
  "https://striveschool-api.herokuapp.com/api/product/";

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2YTY2MmUzMzA2NDFkYTAwMTUwZTNhNzEiLCJpYXQiOjE3ODc3NTQxODcsImV4cCI6MTc4ODk2Mzc4N30.e_yyb2m726Ae7wls3ylq_WW93ML-RCdo4YCn0ctn_p4"

const params = new URLSearchParams(window.location.search);
const productId = params.get("id");

const productForm = document.getElementById("product-form");

const nameInput = document.getElementById("name");
const descriptionInput = document.getElementById("description");
const brandInput = document.getElementById("brand");
const imageUrlInput = document.getElementById("imageUrl");
const priceInput = document.getElementById("price");

const pageTitle = document.getElementById("page-title");
const pageDescription = document.getElementById("page-description");

const submitButton = document.getElementById("submit-button");
const resetButton = document.getElementById("reset-button");
const deleteButton = document.getElementById("delete-button");

const spinner = document.getElementById("loading-spinner");
const successMessage = document.getElementById("success-message");
const errorMessage = document.getElementById("error-message");

const isEditMode = Boolean(productId);

const showSpinner = () => {
  spinner.classList.remove("d-none");
};

const hideSpinner = () => {
  spinner.classList.add("d-none");
};

const hideMessages = () => {
  successMessage.classList.add("d-none");
  errorMessage.classList.add("d-none");
};

const showSuccessMessage = (message) => {
  successMessage.innerText = message;
  successMessage.classList.remove("d-none");
};

const showErrorMessage = (message) => {
  errorMessage.innerText = message;
  errorMessage.classList.remove("d-none");
};

const getFormData = () => {
  return {
    name: nameInput.value.trim(),
    description: descriptionInput.value.trim(),
    brand: brandInput.value.trim(),
    imageUrl: imageUrlInput.value.trim(),
    price: Number(priceInput.value),
  };
};

const fillForm = (product) => {
  nameInput.value = product.name;
  descriptionInput.value = product.description;
  brandInput.value = product.brand;
  imageUrlInput.value = product.imageUrl;
  priceInput.value = product.price;
};

const configurePage = () => {
  if (!isEditMode) {
    return;
  }

  pageTitle.innerText = "Modifica prodotto";

  pageDescription.innerText =
    "Modifica i dati del prodotto oppure eliminalo dal catalogo.";

  submitButton.innerText = "Salva modifiche";
  deleteButton.classList.remove("d-none");
};

const getProduct = async () => {
  if (!isEditMode) {
    return;
  }

  showSpinner();
  hideMessages();

  try {
    const response = await fetch(`${API_URL}${productId}`, {
      headers: {
        Authorization: `Bearer ${TOKEN}`,
      },
    });

    if (!response.ok) {
      throw new Error(`Errore HTTP: ${response.status}`);
    }

    const product = await response.json();

    console.log("Prodotto da modificare:", product);

    fillForm(product);
  } catch (error) {
    console.error("Errore durante il caricamento:", error);

    showErrorMessage("Impossibile caricare il prodotto da modificare.");
  } finally {
    hideSpinner();
  }
};

const createProduct = async (productData) => {
  const response = await fetch(API_URL, {
    method: "POST",

    headers: {
      Authorization: `Bearer ${TOKEN}`,
      "Content-Type": "application/json",
    },

    body: JSON.stringify(productData),
  });

  if (!response.ok) {
    throw new Error(`Errore HTTP: ${response.status}`);
  }

  return await response.json();
};

const updateProduct = async (productData) => {
  const response = await fetch(`${API_URL}${productId}`, {
    method: "PUT",

    headers: {
      Authorization: `Bearer ${TOKEN}`,
      "Content-Type": "application/json",
    },

    body: JSON.stringify(productData),
  });

  if (!response.ok) {
    throw new Error(`Errore HTTP: ${response.status}`);
  }

  return await response.json();
};

const deleteProduct = async () => {
  const confirmation = window.confirm(
    "Sei sicuro di voler eliminare questo prodotto?",
  );

  if (!confirmation) {
    return;
  }

  showSpinner();
  hideMessages();

  try {
    const response = await fetch(`${API_URL}${productId}`, {
      method: "DELETE",

      headers: {
        Authorization: `Bearer ${TOKEN}`,
      },
    });

    if (!response.ok) {
      throw new Error(`Errore HTTP: ${response.status}`);
    }

    alert("Prodotto eliminato correttamente.");

    window.location.href = "./index.html";
  } catch (error) {
    console.error("Errore durante l'eliminazione:", error);

    showErrorMessage("Non è stato possibile eliminare il prodotto.");
  } finally {
    hideSpinner();
  }
};

productForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  showSpinner();
  hideMessages();

  const productData = getFormData();

  console.log("Dati del form:", productData);

  try {
    if (isEditMode) {
      await updateProduct(productData);

      showSuccessMessage("Prodotto modificato correttamente.");
    } else {
      await createProduct(productData);

      showSuccessMessage("Prodotto aggiunto correttamente.");

      productForm.reset();
    }
  } catch (error) {
    console.error("Errore durante il salvataggio:", error);

    showErrorMessage(
      "Non è stato possibile salvare il prodotto. Controlla i dati inseriti.",
    );
  } finally {
    hideSpinner();
  }
});

resetButton.addEventListener("click", () => {
  const confirmation = window.confirm(
    "Vuoi davvero svuotare tutti i campi?",
  );

  if (!confirmation) {
    return;
  }

  if (isEditMode) {
    getProduct();
  } else {
    productForm.reset();
  }
});

deleteButton.addEventListener("click", deleteProduct);

configurePage();
getProduct();