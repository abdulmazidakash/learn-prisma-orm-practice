import { prisma } from './lib/prisma';
import app from './app';

const port = process.env.PORT || 4000;

async function main(){
    try {
        await prisma.$connect();
        console.log('learn prisma orm successfully connected');

        app.listen(port, ()=>{
            console.log(`learn prisma orm server http://localhost:${port}`)
        })

    } catch (error) {
        console.error('An error occurred', error);
        await prisma.$disconnect();
        process.exit(1);

    }
};

main();