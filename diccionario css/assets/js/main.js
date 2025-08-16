//comienza mi codigo de java para el diccionario

document.addEventListener("DOMContentLoaded", function() {
    const sendBtn = document.getElementById("sendBtn");
    const input = document.getElementById("messagesInput");
    const messages = document.getElementById("messages");

    //diccionario con propiedades css
    const propiedadesCSS ={
        color: "La propiedad 'color' cambia el color del texto.",
        margin: "La propiedad 'margin' agrega espacio/margen alrededor de un elemeto.",
        padding: "La propiedad 'padding' agrega epacio dentro de un elemento",
        backgroundcolor: "Establece el color de fondo de un elemento.",
        fontsize: "Define el tamaño del texto.",
        fontfamily: "Define la fuente tipográfica utilizada.",
        textalign: "Alinea el texto horizontalmente: izquierda, centro, derecha, o justificado.",
        fontweight: "Determina el grosor del texto (normal, bold, etc.).",
        fontstyle: " La propiedad aplica estilo como cursiva o normal.",
        textdecoration: "Agrega decoración al texto (subrayado, tachado, etc.).",
        lineheight: "Controla la altura entre líneas de texto.",
        letterspacing: "Controla el espacio entre letras.",
        wordspacing: "Controla el espacio entre palabras.",
        border: "Agrega un borde alrededor del elemento.",
        borderradius: "Define qué tan redondeadas son las esquinas del borde.",
        width: "Especifica el ancho del elemento.",
        height: "Especifica la altura del elemento.",
        maxwidth: "Define el ancho máximo permitido para el elemento.",
        minheight: "Define la altura mínima permitida para el elemento.",
        display: "Controla cómo se muestra el elemento (block, inline, flex, grid, none...).",
        position: "Define la posición del elemento (static, relative, absolute, fixed, sticky).",
        top: "Posiciona el elemento desde el borde superior.",
        right: "Posiciona el elemento desde el borde derecho.",
        bottom: "Posiciona el elemento desde el borde inferior.",
        left: "Posiciona el elemento desde el borde izquierdo.",
        zindex: "Controla el orden de apilamiento de los elementos.",
        overflow: "Define cómo manejar contenido que desborda el área (visible, hidden, scroll, auto).",
        visibility: "Establece si el elemento es visible o no.",
        opacity: "Controla la transparencia del elemento.",
        boxshadow: "Agrega sombra al contorno del elemento.",
        textshadow: "Agrega sombra al texto.",
        cursor: "Cambia la apariencia del cursor al pasar sobre el elemento.",
        transition: "Agrega animaciones suaves entre estados.",
        transform: "Aplica transformaciones como rotar, escalar o mover el elemento.",
        flexdirection: "Define la dirección de los elementos en un contenedor flex (row, column).",
        justifycontent: "Alinea los elementos horizontalmente en flex o grid.",
        alignitems: "Alinea los elementos verticalmente en flex o grid.",
        gap: "Define el espacio entre elementos en flex o grid.",
        gridtemplatecolumns: "Define la estructura de columnas para grid.",
        gridtemplaterows: "Define la estructura de filas para grid."
      

    }

    // Función para agregar el mensaje del usuario al chat
    function agregarMensaje(texto, clase){
        const msg = document.createElement("div"); // crea un nuevo elemento
        msg.classList.add("message", clase);// asignar clases
        msg.textContent = texto; // asignarel texto al div 
        messages.appendChild(msg);//Agregar el mensaje al area del chat
        messages.scrollTop = messages.scrollHeight; //Manda al final del chat
    }

    // función que analiza lo que escribio el usuario y genera una respuesta
    function analizarMensaje(texto) {
        const textoRecibido = texto.toLowerCase(); //Convertir todo a miniscula

        // Buscr si el texto recibido contiene una propiedad css del diccionario
        for(const propiedad in propiedadesCSS) {
            if(textoRecibido.includes(propiedad)) {
                return propiedadesCSS[propiedad]; //Devolver la respuesta encontrda
            }
        }

        //Si no encuentra nada
        return "La propiedad no se encuentra en el diccionario CSS.";
    }

    //funcion para enviar el mensaje
    function enviarMensaje() {
        const texto = input.value.trim();// obtenert txt sin espacios
        if(texto === "") return;
        agregarMensaje(texto, "user");//mostrar el msg del usuario
        input.value = "";
        input.focus();
    
    
    // esperar 0.5 segundos antes de mostrar la respuesta de bot
    setTimeout(function() {
        const respuesta = analizarMensaje(texto);//Obtener la respuesta del bot
        agregarMensaje(respuesta,"bot");
    },500);

}

    //capturar eventos
    sendBtn.addEventListener("click", enviarMensaje);

    input.addEventListener("keypress", function(e){
        if(e.key === "Enter"){
            enviarMensaje();
        }
    })
})