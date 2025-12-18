import { Client } from 'pg'

const client = new Client({
    connectionString : "postgresql://postgres:mysecretpassword@localhost:5432/postgres"
})

async function createUserTable(){
    await client.connect();
    const result = await client.query( `
        CREATE TABLE users2(
            id SERIAL PRIMARY KEY,
            username VARCHAR(50) UNIQUE NOT NULL,
            email VARCHAR(255) UNIQUE NOT NULL,
            password VARCHAR(50) NOT NULL
        );`
    )
    console.log(result)
}
async function InsertTable(username: string, password: string, email: string ){
    await client.connect();
    const result = await client.query( `
        INSERT INTO users2(username, password, email)
        VALUES ('${username}', ' ${password}', '${email}')
        ;`
    )
    console.log(result)
}


// createUserTable();
// InsertTable("alexander", "1234", "mypassword");