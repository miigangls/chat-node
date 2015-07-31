/*=============================================
Cliente del chat
=============================================*/

var socket = io();
var nombre = '';

$('#entrar').on('click', entrar);

$('#nombre').on('keypress', function(e){
	if(e.which === 13){
		entrar();
	}
});

function entrar(){

	nombre = $.trim($('#nombre').val());

	if(nombre === ''){
		return;
	}

	$('#login').addClass('hidden');
	$('#sala').removeClass('hidden');
	$('#texto').focus();

}

$('#formulario').on('submit', function(e){

	e.preventDefault();

	var texto = $.trim($('#texto').val());

	if(texto === ''){
		return;
	}

	socket.emit('mensaje', {
		usuario: nombre,
		texto: texto
	});

	$('#texto').val('');

});

socket.on('mensaje', function(datos){

	var item = $('<li>').append(
		$('<span class="hora">').text('[' + datos.hora + '] '),
		$('<strong>').text(datos.usuario + ': '),
		$('<span>').text(datos.texto)
	);

	// Resalta los mensajes que envié yo
	if(datos.usuario === nombre){
		item.addClass('propio');
	}

	$('#mensajes').append(item);

	// Baja el scroll hasta el último mensaje
	var lista = $('#mensajes');
	lista.scrollTop(lista.prop('scrollHeight'));

	// Cuenta los no leídos en el título si la pestaña está oculta
	if(document.hidden){
		noLeidos++;
		document.title = '(' + noLeidos + ') Chat en tiempo real';
	}

});

var noLeidos = 0;

document.addEventListener('visibilitychange', function(){

	if(!document.hidden){
		noLeidos = 0;
		document.title = 'Chat en tiempo real';
	}

});

socket.on('usuarios', function(total){

	$('#conectados').text(total + (total === 1 ? ' conectado' : ' conectados'));

});

/*--------- Aviso de "está escribiendo" ---------*/

var avisoEscritura = null;
var ocultarEscritura = null;

$('#texto').on('input', function(){

	// Avisa una vez cada 2 segundos como máximo
	if(avisoEscritura){
		return;
	}

	socket.emit('escribiendo', nombre);

	avisoEscritura = setTimeout(function(){
		avisoEscritura = null;
	}, 2000);

});

socket.on('escribiendo', function(usuario){

	$('#escribiendo').text(usuario + ' está escribiendo...');

	clearTimeout(ocultarEscritura);

	ocultarEscritura = setTimeout(function(){
		$('#escribiendo').text('');
	}, 2500);

});
