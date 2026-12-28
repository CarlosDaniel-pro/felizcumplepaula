// Música de cumpleaños.
// Los navegadores suelen bloquear el sonido hasta que la persona toca la página,
// así que se intenta al abrir y, si no se puede, arranca con el primer toque.
( function(){
	
	var musica = document.getElementById( 'musica' ),
			boton = document.getElementById( 'btnMusica' );
	
	function reproducir(){
		var intento = musica.play();
		if( intento ) intento.catch( function(){} );
	}
	
	function primerToque( e ){
		document.removeEventListener( 'click', primerToque );
		if( !boton.contains( e.target ) && musica.paused )
			reproducir();
	}
	
	musica.addEventListener( 'play', function(){ boton.textContent = '🔇 Pausar música'; } );
	musica.addEventListener( 'pause', function(){ boton.textContent = '🎵 Toca para la música'; } );
	
	boton.addEventListener( 'click', function(){
		if( musica.paused ) reproducir();
		else musica.pause();
	} );
	document.addEventListener( 'click', primerToque );
	
	reproducir();
} )();
