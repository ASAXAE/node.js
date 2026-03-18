import { createServer } from "http";
const PORT = process.env.PORT;

const users = [
    {id: 1, name: 'Adrian'},
    {id: 2, name: 'John'},
    {id: 3, name: 'Jane'},
];
//Logger middleware
const Logger = (req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
}
//JSON middleware
const JSONMiddleware = (req, res, next) => {
    res.setHeader('Content-Type', 'application/json');
    next();
}

//Route handler for GET /api/users
const getUsersHandler = (req, res) => {
    res.write(JSON.stringify(users));
    res.end();
}

//Route handler for GET /api/users/:id
const getUserByIdHandler = (req, res) => {
    const id = req.url.split('/')[3];
    const user = users.find(user => user.id === parseInt(id));
    if (user) {
        res.write(JSON.stringify(user));
        res.end();
    } else {
        res.statusCode = 404;
        res.end(JSON.stringify({message: 'User not found'}));
    }
}
// Rout handler for POST /api/users
const createUserHandler = (req, res) => {
    let body = '';
    //Listen for data event
    req.on('data', (chunk) => {
        body += chunk.toString();
    });
    req.on('end', () => {
        const newUser = JSON.parse(body);
        newUser.id = users.length + 1;
        users.push(newUser);
        res.statusCode = 201;
        res.end(JSON.stringify(newUser));
    });
}

//Not found handler
const notFoundHandler = (req, res) => {
    res.statusCode = 404;
    res.end(JSON.stringify({message: 'Route not found'}));
}

const server =  createServer((req,res) => {
    Logger(req, res, () => {
        JSONMiddleware(req, res, () => {
            if (req.url === '/api/users' && req.method === 'GET') {
                getUsersHandler(req, res);
            } else if (req.url.match(/\/api\/users\/([0-9]+)/) && req.method === 'GET') {
                getUserByIdHandler(req, res);
            } else if(req.url === '/api/users' && req.method === 'POST') {
                createUserHandler(req, res);
            } else {
                notFoundHandler(req, res);
            }
        });
    });
});

server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});