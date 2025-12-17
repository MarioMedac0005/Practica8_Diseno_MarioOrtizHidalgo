$(document).ready(() => {
  const imagenes = ["comida0.png", "comida1.png", "comida2.png"];

  $("#btn-color").click(() => {
    const color = $("#inp-color").val();
    $("#galeria > div").css("background-color", color);
    $("body").css("background-color", color + "33");
  });

  $("#btn-add").click(() => {
    const color = $("#inp-color").val();
    const imagen = imagenes[Math.floor(Math.random() * imagenes.length)];

    const $newDiv = $(`
      <div class="flex flex-col justify-center items-center shadow p-3 rounded-lg w-[250px] h-[200px]" style="background-color:${color}">
        <img src="${imagen}" class="size-30 object-cover rounded mb-2">
        <div class="space-x-2">
          <button class="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded-lg cursor-pointer hover:-translate-y-1 transition duration-300">Cambiar</button>
          <button class="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-lg cursor-pointer hover:-translate-y-1 transition duration-300">Borrar</button>
        </div>
      </div>
    `);

    $newDiv
      .find("button")
      .eq(0)
      .click(() => {
        const nuevaImagen =
          imagenes[Math.floor(Math.random() * imagenes.length)];
        $newDiv.find("img").attr("src", nuevaImagen);
      });

    $newDiv
      .find("button")
      .eq(1)
      .click(() => {
        $newDiv.remove();
      });

    $("#galeria").append($newDiv);
  });
});
