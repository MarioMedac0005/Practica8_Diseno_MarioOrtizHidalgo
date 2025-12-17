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
      <div class="flex flex-col justify-center items-center bg-white/90 backdrop-blur-sm shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-indigo-500/20 rounded-2xl w-[280px] h-[260px] border border-white/50 hover:scale-[1.02] transition-all duration-300" style="background-color:${color}">
        <img src="${imagen}" class="w-36 h-36 object-cover rounded-2xl shadow-md mb-5">
        <div class="flex gap-3">
          <button class="bg-amber-500 hover:bg-amber-400 text-white px-5 py-2 rounded-lg text-sm font-bold shadow-md shadow-amber-500/20 hover:shadow-amber-500/40 transition-all duration-200 cursor-pointer">Cambiar</button>
          <button class="bg-rose-500 hover:bg-rose-400 text-white px-5 py-2 rounded-lg text-sm font-bold shadow-md shadow-rose-500/20 hover:shadow-rose-500/40 transition-all duration-200 cursor-pointer">Borrar</button>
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
