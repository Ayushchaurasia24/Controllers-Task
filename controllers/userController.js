exports.getAllUsers = (req,res)=> {
    res.send("Fetching all users");
};

exports.addUser = (req,res) =>{
    res.send("adding new user");
};

exports.getUserById = (req,res)=>{
    res.send(`fetching id: ${req.params.id}`);
};