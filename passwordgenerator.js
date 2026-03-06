class Password{
    
    constructor(){
        console.log("Welocme to Password Generator ")
        this.pass = " "
    }
    generatepassword(len){
    let chars = "abcdefghijklmnopqrstuvwaxyz";
    let numbers = "0123456789";
    let symbol = '`~!@#$%^\&*()./-+<>?"'
    if(len < 3) {
       console.log("Warning : Password Length Must be 3 characters long ")
    } 
    else {
        let i = 0
        while(i < len){
            this.pass += chars[Math.floor(Math.random() * chars.length)]
            this.pass += numbers[Math.floor(Math.random() * numbers.length)]
            this.pass += symbol[Math.floor(Math.random() * symbol.length)]
        i += 3     
    }
        //this.pass = this.pass.substring(0, len) {Note :- Only if integer is not stored in string }
        return this.pass
      }
    }
}

function generate() {
    let length = document.getElementById("length").value;

    let p = new Password();
    let password = p.generatepassword(length);

    document.getElementById("result").innerText = password;
}
