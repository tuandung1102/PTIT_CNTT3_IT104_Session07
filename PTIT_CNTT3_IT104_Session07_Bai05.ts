class Account{
    public id: number;
    public userName: string;
    private password: string;
    public isLogin: boolean;
    public role: string;

    constructor(id: number, userName: string, password: string, isLogin: boolean, role: string) {
        this.id = id;
        this.userName = userName;
        this.password = password;
        this.isLogin = isLogin;
        this.role = role;
    }

    public login(): void{
        this.isLogin = true;
        console.log(`${this.userName} dang nhap thanh cong!`);
    }

    public logout(): void{
       if(this.isLogin) {
            this.isLogin = false;
            console.log(`${this.userName} da dang xuat!`);
        }
    }
}

class User extends Account {
    private status : string;

    constructor(id: number, userName: string, password: string, isLogin: boolean, role: string, status: string) {
        super(id, userName, password, isLogin, role);
        this.status = status;
    }

    public login(): void {
        if (this.status === "active") {
            super.login();
        } else if (this.status === "banned") {
            console.log(`Tai khoan da bi khoa`);
        }
    }
}

const user1 = new User(1, "user1", "password123", false, "user", "active");
user1.login(); 

