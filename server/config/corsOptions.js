const allowedOrigins=[
    'http://localhost:3000',
    'http://localhost:3001',
    'http://localhost:1234'
]
const corsOptions={
    origin:(origin,callback)=>{
        if(allowedOrigins.indexOf(origin)!==-1||!origin){
            callback(null,true)
        }
        else{
            callback(new Error('not allowed by Cors'))
        }
    },
    credentinals:true,
    optionsSuccessStatus: 200
}
module.exports=corsOptions