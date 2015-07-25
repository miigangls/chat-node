/*=============================================
Servidor del chat en tiempo real
=============================================*/

var express = require('express');
var app = express();
var server = require('http').Server(app);
var io = require('socket.io')(server);

app.use(express.static('public'));

var usuarios = 0;

io.on('connection', function(socket){

	usuarios++;

	// Avisa a todos que entró alguien
	io.emit('usuarios', usuarios);
	socket.broadcast.emit('mensaje', {
		usuario: 'Chat',
		texto: 'Alguien se ha conectado',
		hora: horaActual()
	});

	console.log('Usuario conectado. Total: ' + usuarios);

	// Avisa a los demás que alguien está escribiendo
	socket.on('escribiendo', function(usuario){
		socket.broadcast.emit('escribiendo', usuario);
	});

	// Reenvía el mensaje a todos los conectados
	socket.on('mensaje', function(datos){

		io.emit('mensaje', {
			usuario: datos.usuario,
			texto: datos.texto,
			hora: horaActual()
		});

	});

	socket.on('disconnect', function(){

		usuarios--;

		io.emit('usuarios', usuarios);
		socket.broadcast.emit('mensaje', {
			usuario: 'Chat',
			texto: 'Alguien se ha desconectado',
			hora: horaActual()
		});

		console.log('Usuario desconectado. Total: ' + usuarios);

	});

});

function horaActual(){

	var fecha = new Date();
	var horas = ('0' + fecha.getHours()).slice(-2);
	var minutos = ('0' + fecha.getMinutes()).slice(-2);

	return horas + ':' + minutos;

}

var puerto = process.env.PORT || 3000;

server.listen(puerto, function(){
	console.log('Chat corriendo en el puerto ' + puerto);
});
