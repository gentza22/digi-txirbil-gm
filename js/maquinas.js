// Lee el CSV del parque de máquinas y crea una tarjeta por cada fila.
const estadoMaquinas = document.getElementById("estado-maquinas");
const listaMaquinas = document.getElementById("lista-maquinas");

if (typeof Papa === "undefined") {
  estadoMaquinas.textContent = "No se pudo cargar el lector CSV. Comprueba la conexión a Internet.";
} else {
  Papa.parse("datos/maquinas.csv", {
    download: true,
    header: true,
    skipEmptyLines: true,
    complete: function (resultado) {
      if (resultado.errors.length > 0) {
        estadoMaquinas.textContent = "No se pudieron leer las máquinas. Revisa el archivo CSV.";
        return;
      }

      const maquinas = resultado.data;
      const hayDatosIncompletos = maquinas.some(function (maquina) {
        return !maquina.codigo || !maquina.nombre || !maquina.anio_adquisicion;
      });

      if (maquinas.length === 0 || hayDatosIncompletos) {
        estadoMaquinas.textContent = "No se pudieron mostrar las máquinas. Revisa los datos del archivo CSV.";
        return;
      }

      maquinas.forEach(function (maquina) {
        const tarjeta = document.createElement("article");
        tarjeta.className = "border border-slate-200 bg-white p-5 shadow-sm";

        const codigo = document.createElement("p");
        codigo.className = "text-xs font-extrabold uppercase tracking-[0.18em] text-amber-700";
        codigo.textContent = maquina.codigo;

        const nombre = document.createElement("h3");
        nombre.className = "mt-3 text-lg font-bold leading-snug";
        nombre.textContent = maquina.nombre;

        const anio = document.createElement("p");
        anio.className = "mt-5 border-t border-slate-200 pt-3 text-sm text-slate-600";
        anio.textContent = "Año: " + maquina.anio_adquisicion;

        tarjeta.append(codigo, nombre, anio);
        listaMaquinas.appendChild(tarjeta);
      });

      estadoMaquinas.textContent = "Máquinas cargadas: " + maquinas.length;
    },
    error: function () {
      estadoMaquinas.textContent = "No se pudo cargar el archivo de máquinas. Comprueba la conexión y la ruta del CSV.";
    }
  });
}
