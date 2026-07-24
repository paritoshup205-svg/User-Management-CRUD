const express = require('express')
const app = express();
const path = require('path')
const userModel = require('./models/user')



app.use(express.json())
app.use(express.urlencoded({extended: true}))
app.set('view engine', 'ejs')
app.use(express.static(path.join(__dirname, 'Publics')))

app.get('/',(req,res)=>{
  res.render("index");
})


app.get("/read", async (req, res) => {
 let allUser =  await userModel.find() //find returns an array an then allUser stores that value and therefore users is an array too
  res.render("read",{users: allUser});
});


app.get("/delete/:id", async (req, res) => {
  let allUser = await userModel.findOneAndDelete({_id: req.params.id});
  res.redirect("/read");
});

app.get("/edit/:id", async (req,res)=>{
  let user = await userModel.findOne({_id: req.params.id})
  res.render("edit",{user})
})





app.post("/update/:userid" ,async (req,res)=>{
  let{url,name,email} = req.body
  let user = await userModel.findOneAndUpdate({_id: req.params.userid}, {url,name,email},{new:true})
  res.redirect("/read")
})



app.post("/create", async (req, res) => {
  let{
    name , email , url
  } = req.body;
  console.log(req.body)
  let createdUser = await userModel.create({
    name,
    email,
    url
  })

  res.redirect("/read")
});



app.listen(3000)