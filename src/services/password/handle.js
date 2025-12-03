import permittedCharacters from "./utils/permittedCharacters.js"

async function handle() {
    let characters = []
    characters = await permittedCharacters()
    let password = ""

    const passwordLength = process.env.PASSWORD_LENGTH

    //console.log(characters)

    for (let i = 0; i < passwordLength; i++) {
        const index = Math.floor(Math.random() * characters.length)
        password += characters[index]
    }

    return password

}

export default handle;