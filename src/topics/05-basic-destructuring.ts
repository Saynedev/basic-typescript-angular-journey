interface AudioPlayer {
    audioVolume: number; 
    songDuration: number; 
    song: string; 
    details: Details; 
}

interface Details {
    author: string;
    year: number;
}

const audioPlayer: AudioPlayer = {
    audioVolume: 90,
    songDuration: 36,
    song: 'Mess',
    details: {
        author: 'Vince Staples',
        year: 2018
    }
}

// const song = 'new song'

const { song: anotherSong} = audioPlayer;
const { author } = audioPlayer.details;


console.log({ anotherSong })
console.log({ author })


const [ g, v, trunks = 'Not Found']: string[] = ['Goku', 'Vegetta', 'Trunks'];
//const trunks = dbz[3] || 'No se encontró el personaje';

console.error('Personaje 3:', trunks);
 








export{}