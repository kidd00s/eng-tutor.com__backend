async function checkTheme(req, res, next) {
    if(!req.body) return res.status(400).send("Введіть повну інформацію")
    
    const {name, context} = req.body
    
    if(!name || typeof name !== "string" || name.length < 8) return res.status(400).send("Введіть тему статті довшу ніж 8 символів")

    if(context && typeof context !== "string") return res.status(400).send("Контекст має бути текстовим полем")

    const newTheme = {
        name
    }

    if(context) newTheme.context = context

    req.newTheme = newTheme
    next()
}

export {checkTheme}