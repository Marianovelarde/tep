/* 

        Usa el reproductor nativo del navegador, por defecto toma el ancho del contenedor

        Ejemplo 
        import u3_m2 from "../src/assets/modalMedia/A1/unit-3/audios/A1_Unit_3_Modal_2.mp3"
        ...
        <AudioPlayer archive={u3_m2} />

*/
export default function AudioPlayer({ archive, width = '100%' }) {
	return (
		<audio controls style={{ width: width }} controlsList="nodownload">
			<source
				id='audio-player'
				name='audio-player'
				src={archive}
				type='audio/mp3'
			/>
			Your browser does not support the audio element.
		</audio>
	)
}
