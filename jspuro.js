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
    "flex flex-col justify-center items-center bg-white/90 backdrop-blur-sm shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-indigo-500/20 rounded-2xl w-[280px] h-[260px] border border-white/50 hover:scale-[1.02] transition-all duration-300";
  newDiv.style.backgroundColor = colorPicker.value;

  const img = document.createElement("img");
  img.src = obtenerImagen();
  img.className = "w-36 h-36 object-cover rounded-2xl shadow-md mb-5";

  const btnContainer = document.createElement("div");
  btnContainer.className = "flex gap-3";

  const changeBtn = document.createElement("button");
  changeBtn.className =
    "bg-amber-500 hover:bg-amber-400 text-white px-5 py-2 rounded-lg text-sm font-bold shadow-md shadow-amber-500/20 hover:shadow-amber-500/40 transition-all duration-200 cursor-pointer";
  changeBtn.textContent = "Cambiar";

  const deleteBtn = document.createElement("button");
  deleteBtn.className =
    "bg-rose-500 hover:bg-rose-400 text-white px-5 py-2 rounded-lg text-sm font-bold shadow-md shadow-rose-500/20 hover:shadow-rose-500/40 transition-all duration-200 cursor-pointer";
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
