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

});

socket.on('usuarios', function(total){

	$('#conectados').text(total + (total === 1 ? ' conectado' : ' conectados'));

});
