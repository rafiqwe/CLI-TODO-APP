const readline = require('node:readline/promises');
import { stdin, stdout } from 'node:process';

const rl = readline.createInterface({ input: stdin, output: stdout });

const askQuestion = async (query: string): Promise<string> => {
  const answer = await rl.question(query);
  return answer.trim();
};

const todo: string[]  = ['hii','hello']

const main = async () => {
  console.log('\n Welcome Back to the Todo TS CLI! 🗽');

    console.log(` 1. Add taks`);
    console.log(` 2. view all task.`);
    console.log(` 3. exist`);
    const userSend = await askQuestion('choose what you want:')
    handleInput(Number(userSend))
};

const handleInput = async (number : number) => {
    if(number === 1){
        try{
            const task = await  askQuestion('Write your task:')
            todo.push(task);
            console.log('\nTask Added:', task);
            main()
        }
        finally{
            main()
        }
    }else if(number === 2){
        console.log('\nYour all task: ⤵');        
        todo.map((task,idx) => {
            console.log(`${idx +1}. ${task}`);

        })
        main()
    }else{
        console.log("Good By");
        rl.close();
    }
}

main();
