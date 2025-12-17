const colorPicker = document.querySelector("#inp-color");
const btnColor = document.querySelector("#btn-color");
const btnAdd = document.querySelector("#btn-add");

btnColor.addEventListener("click", () => {
  const color = colorPicker.value;

  const elementos = document.querySelectorAll("#galeria > div");

  elementos.forEach((e) => {
    e.style.backgroundColor = color;
  });

  document.body.style.backgroundColor = color + "33";
});

btnAdd.addEventListener("click", () => {
  const newDiv = document.createElement("div");
  newDiv.className =
    "flex flex-col justify-center items-center shadow p-3 rounded-lg w-[250px] h-[200px]";
  newDiv.style.backgroundColor = colorPicker.value;

  const img = document.createElement("img");
  img.src = obtenerImagen();
  img.className = "size-30 object-cover rounded";

  const btnContainer = document.createElement("div");
  btnContainer.className = "space-x-2";

  const changeBtn = document.createElement("button");
  changeBtn.className =
    "bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded-lg cursor-pointer hover:-translate-y-1 transition duration-300";
  changeBtn.textContent = "Cambiar";

  const deleteBtn = document.createElement("button");
  deleteBtn.className =
    "bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-lg cursor-pointer hover:-translate-y-1 transition duration-300";
  deleteBtn.textContent = "Borrar";

  changeBtn.addEventListener("click", () => (img.src = obtenerImagen()));
  deleteBtn.addEventListener("click", () => newDiv.remove());

  btnContainer.appendChild(changeBtn);
  btnContainer.appendChild(deleteBtn);

  newDiv.appendChild(img);
  newDiv.appendChild(btnContainer);

  document.querySelector("#galeria").appendChild(newDiv);
});

const obtenerImagen = () => {
  const imagenes = ["comida0.png", "comida1.png", "comida2.png"];
  const indice = Math.floor(Math.random() * imagenes.length);
  return imagenes[indice];
};
