import jwt from "jsonwebtoken"

export const middleware = (req, res, next) => {
    try {
        const header = req.headers.authorization;
        console.log("header" , header);

        if (!header || !header.startsWith("Bearer ")) {
            return res.status(401).json({ msg: "Invalid or missing token" });
        }

        const token = header.split(" ")[1];

        console.log("token===>" , token);

        const decoded =  jwt.verify(token , process.env.SECRETE_KEY);

        req.user = decoded


        next();
    } catch (error) {
        return res.status(500).json({ msg: "Internal Server Error", error: error.message });
    }
};