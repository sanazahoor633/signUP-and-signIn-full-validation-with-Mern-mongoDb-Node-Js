import User from "../model/userModel.js"
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

export const signUp = async (req, res) => {
    const  {username, email, password} = req.body;
    try{

const existUserr = await User.findOne({email});
if(existUserr) return   res.status(501).json({message: 'User already exist'})
    const saltedEnv = Number(process.env.SALTED)
const saltedPassword = bcrypt.genSaltSync(saltedEnv);
const hashPassword = bcrypt.hashSync(password, saltedPassword)
  const userDeta = new User({
username,
email,
password: hashPassword
    })
    await userDeta.save();
const jwtSecret = process.env.JWT_SECRET
const token = jwt.sign({id: userDeta._id}, jwtSecret);
res.cookie('token', token)

    res.status(200).json({message: 'user has been created', user: userDeta})
    }
  catch(err){
 res.status(501).json({error: err.message})
  }
}

export const signIn = async (req, res) => {
    const {email, password} = req.body
    try{
  const exsitUser = await User.findOne({email});
  if(!exsitUser){ return  res.status(501).json({message: 'user not registered'});}
  const validPassword = bcrypt.compareSync(password, exsitUser.password)
   if(!validPassword){ return  res.status(501).json({message: 'Incorrect password'});}
//   else  res.status(200).json({message: 'Login sucessfull'});
const jwtSecret = process.env.JWT_SECRET
const token = jwt.sign({id: exsitUser._id}, jwtSecret);
res.cookie('token', token)
res.status(200).json({message: 'login sucessfull', token: token})

    } catch(err){
 res.status(501).json({error: err.message})
    }
  

}



