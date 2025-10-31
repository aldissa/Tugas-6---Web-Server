const http = require('http');
const port = 8000;

var motoGP = [
    {
        circuit: 'Losail',
        location: 'Qatar',
        winner: {
            firstName: 'Andrea',
            lastName: 'Dovizioso',
            country: 'Italy'
        }
    },
    {
        circuit: 'Autodromo',
        location: 'Argentine',
        winner: {
            firstName: 'Cal',
            lastName: 'Crutchlow',
            country: 'UK'
        }
    },
    {
        circuit: 'De Jerez',
        location: 'Spain',
        winner: {
            firstName: 'Valentino',
            lastName: 'Rossi',
            country: 'Italy'
        }
    },
    {
        circuit: 'Mugello',
        location: 'Italy',
        winner: {
            firstName: 'Andrea',
            lastName: 'Dovizioso',
            country: 'Italy'
        }
    }
];

var country = {}
var name = {}

for (let i = 0; i < motoGP.length; i++) {
    let negara = motoGP[i].winner.country;
    if (country[negara] === undefined) {
        country[negara] = [];
    }

    let firstName = motoGP[i].winner.firstName
    let lastName = motoGP[i].winner.lastName
    let fullName = firstName + " " + lastName
    if (name[fullName] === undefined) {
        name[fullName] = [];
    }
    
    name[fullName].push(motoGP[i])
    country[negara].push(motoGP[i])
}

const server = http.createServer((req, res) => {
    if (req.url == '/') {
        res.writeHead(200);
        res.write(JSON.stringify(motoGP, null, 2))
    } else if (req.url == '/country') {
        res.writeHead(200);
        res.write(JSON.stringify(country, null, 2))
    } else if (req.url == '/name') {
        res.writeHead(200);
        res.write(JSON.stringify(name, null, 2))
    }
    else {
        res.writeHead(404);
        res.write("<h1>Bad Request</h1>");
    }
    res.end();
});

server.listen(port, () => {
    console.log(`Server Run at http://localhost:${port}`);
    
});