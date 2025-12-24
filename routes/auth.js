router.post("/login", async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if(!user) return res.status(400).json("User not found");

    const validPassword = (password === user.password); // or bcrypt if hashed
    if(!validPassword) return res.status(400).json("Wrong password");

    res.status(200).json(user);
});
