

let voto = prompt('inserisci qui il tuo voto');

switch (true) {
    case voto < 18:
        console.log('insufficiente');
        break;
        case voto >=18 && voto <21:
            console.log('sufficiente');
        break;
        case voto >=21 && voto <24:
            console.log('buono');
        break;
        case voto >=24 && voto <27:
            console.log('distinto');
        break;
        case voto >=27 && voto <30:
            console.log('ottimo');
        break;
        case voto == 30:
            console.log('eccellente');
        break;

    default:
        console.log('voto non valido');
        break;
}