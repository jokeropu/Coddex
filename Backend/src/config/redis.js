const {createClient}=require('redis');

const {REDIS_HOST,REDIS_PORT,REDIS_PASS}=process.env;
if(!REDIS_HOST || !REDIS_PORT){
    throw new Error('REDIS_HOST and REDIS_PORT must be set');
}

const redisClient = createClient({
    username:'default',
    password:REDIS_PASS,
    socket:{
        host:REDIS_HOST,
        port:Number(REDIS_PORT)
    }
});

redisClient.on('error',(err)=>{
    console.error('Redis Client Error:',err);
});

module.exports=redisClient;