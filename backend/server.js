const dns = require('node:dns');

// Use public DNS servers for DNS lookups.
dns.setServers(['8.8.8.8', '1.1.1.1']);
const express=require('express')
const {MongoClient,ObjectId}=require('mongodb')
const jwt=require('jsonwebtoken')
const bcrypt=require('bcrypt')
require('dotenv').config()
const cors=require('cors')
const multer=require('multer')
let app=express()
app.use(cors())
app.use(express.json())

let client=new MongoClient(process.env.mongo_uri)
async function main(){
    await client.connect()
    console.log('Database Connected successfully')
    let db=client.db('lost_found')
    let items=db.collection('items')
    let users=db.collection('users')
    let storage=multer.memoryStorage()
    let upload=multer({storage:storage})
    function authenticateToken(req,res,next){
            const authHeader=req.headers['authorization'];
            const token=authHeader && authHeader.split(' ')[1];
            if(!token){
                return res.status(401).send("Access denied");
            }
            jwt.verify(token,process.env.jsonwebtoken_secret,(err,user)=>{
                if(err){
                    return res.status(401).send("Invalid token");
                }
            
                req.user=user;
                next();
            });
        }
    app.post("/register",async (req,res)=>{
            const {username,email,password}=req.body;
            const is_validuser=await users.findOne({username:username});
            const is_validemail=await users.findOne({email:email});
            if(is_validuser){
                return res.status(409).send("username is already exist");
            }
            if(is_validemail){
                return res.status(409).send("email already exist");
            }
            const hashpass=await bcrypt.hash(password,10);
            const user={
                username:username,
                email:email,
                password:hashpass
            }
            await users.insertOne(user);
            res.status(201).send("User registered successfully");
        });
    app.post("/login",async (req,res)=>{
            const {username,password}=req.body;
            const user=await users.findOne({username:username});
        
            if(!user){
                return res.status(401).send("Invalid username or password");
            }
            const is_validpass= await bcrypt.compare(password,user.password);
            if(!is_validpass){
                return res.status(401).json("Invalid username or password");
            }
           
            const token=jwt.sign({userId:user._id.toString(),username:username},process.env.jsonwebtoken_secret,{expiresIn:"1h"});
            res.send({token:token,
                message:"Login successful"});
    });
    app.post('/add_item',authenticateToken,upload.single('image'),async (req,res)=>{
        let item={...req.body,
            image:req.file?req.file.buffer:null,
            mimetype:req.file?req.file.mimetype:null,
            ReportedBy:req.user.userId,
            status:'active',
            createdAt:new Date()
        }
        await items.insertOne(item)
        res.status(201).send('item added successfully')
    }
    )
    app.get('/myItems',authenticateToken,async (req,res)=>{
        let item=await items.find({ReportedBy:req.user.userId}).toArray()
        res.send(item)
    })
    app.get('/getRecentitems',async (req,res)=>{
        let item=await items.find({status:'active'})
        let sortitems=item.sort({createdAt:-1})
        let result=await sortitems.limit(10).toArray()
        res.status(200).send(result)
    })
    app.get('/getAllLostitems',async (req,res)=>{
        let item=await items.find({type:"Lost",status:'active'}).toArray()
        res.status(200).send(item)
    })
    app.get('/getAllFounditems',async (req,res)=>{
        let item=await items.find({type:'Found',status:'active'}).toArray()
        res.status(200).send(item)
    })
    app.get('/image/:id',async (req,res)=>{
        try{
        let item=await items.findOne({_id:new ObjectId(req.params.id)})
        if (!item) {
            return res.status(404).send('Item not found')
        }
        if (!item.image) {
            return res.status(404).send('Image not found')
        }
        res.set('Content-Type',item.mimetype || 'image/jpeg')
        if(!item){
            return res.status(404).send('Item not found')
        }

        if(!item.image){
            return res.status(404).send('Image not found')
        }
        let image = Buffer.from(item.image.buffer)

        res.end(image)
        }
        catch(err){
            console.log(err)
            res.status(500).send('error occured')
        }
    })
    app.get('/search',async (req,res)=>{
        let search=await req.query.search
        let type=await req.query.type 
        let query={
            $or: [
            { name: { $regex: search, $options: 'i' } },
            { description: { $regex: search, $options: 'i' } },
            { location: { $regex: search, $options: 'i' } }
        ],
        status:'active'

        }
        if(type){
           query.type=type 
        }
        
        let item=await items.find(query).toArray()
        res.send(item)
    })
    app.get('/item_details/:id',async (req,res)=>{
        let item=await items.findOne({_id:new ObjectId(req.params.id)})
        res.send(item)
    })
    app.put('/mark_returned/:id',authenticateToken,async (req,res)=>{
        let id = new ObjectId(req.params.id)

        let item = await items.findOne({ _id: id })

        if (!item) {
            return res.status(404).send('Item not found')
        }

        if (item.ReportedBy !== req.user.userId) {
            return res.status(403).send('You cannot update this item')
        }

        if (item.status === 'returned') {
            return res.status(400).send('Item is already returned')
        }
       await items.updateOne({_id:new ObjectId(req.params.id)},
    {$set:{status:'returned'}})
     res.send('item set as returned')
    })
    app.get("/lost&found",async (req,res)=>{
        let lost=(await items.find({type:'Lost'}).toArray()).length
        let found=(await items.find({type:'Found'}).toArray()).length
        let returned=(await items.find({status:'returned'}).toArray()).length
        res.send({
            lost:lost,
            found:found,
            returned:returned
        })
        
    })
    app.listen(3000,()=>{
    console.log('server running at port 3000')
})
}
main()