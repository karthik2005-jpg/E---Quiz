

let btn = document.querySelector(".btn1")

btn.addEventListener("click",()=>{

    let userlogin = document.createElement("div")
    userlogin.classList.add("user")    

    userlogin.innerHTML = ` 

        <h1>Login</h1>

        <form>
        <label>Enter your name:</label>
        <input type="text" id="name" placeholder="Enter your name">

        <label>Enter your password:</label>
        <input type="password" id="pass" placeholder="Enter your password">

        <button type="button" class="login">Login</button>
        </form> 
    `
    
    let inner = document.querySelector(".inner")
    inner.replaceChildren(userlogin)

    let name = userlogin.querySelector("#name")
    let pass = userlogin.querySelector("#pass")
    let form = userlogin.querySelector("form")

        let loginbut = userlogin.querySelector(".login")

        loginbut.addEventListener("click", () => {

        let existName = localStorage.getItem("signupName");
        let existPass = localStorage.getItem("signupPass");

        if (!existName || !existPass) {
            alert("No user found. Please sign up first.");
            return;
        }

        if (name.value === existName && pass.value === existPass) {
            alert("Login Successful 🎉");
            form.reset();
            open("home.html")
        } else {
            alert("Invalid username or password");
            form.reset();
        }

    })

})


let btn2 = document.querySelector(".btn2")

btn2.addEventListener("click",()=>{

    let usersignin = document.createElement("div")
    usersignin.classList.add("user")    

    usersignin.innerHTML = ` 

        <h1>Sign-Up</h1>

        <form>
        <label>Enter your name:</label>
        <input type="text" id="name" placeholder="Enter your name" >

        <label>Enter your password:</label>
        <input type="password" id="pass" placeholder="Enter your password" >

        <button type="button" class="login">Sign-Up</button>
        </form> 

    `
    let inner = document.querySelector(".inner")

    let name = usersignin.querySelector("#name")

    name.addEventListener("input",()=>{
        
        localStorage.setItem("signupName",name.value)

    })

    let pass = usersignin.querySelector("#pass")

    pass.addEventListener("input",()=>{
        localStorage.setItem("signupPass",pass.value)
    })

    let signupbut = usersignin.querySelector(".login")
    let form = usersignin.querySelector("form")

    signupbut.addEventListener("click",()=>{
        alert("Sign-Up Done Successfully...")
        form.reset()
        open("home.html")
    })
    inner.replaceChildren(usersignin)  
})

