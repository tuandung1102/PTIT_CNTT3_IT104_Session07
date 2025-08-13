class Account {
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

    public login(): void {
        this.isLogin = true;
        console.log(`${this.userName} đăng nhập thành công!`);
    }

    public logout(): void {
        if (this.isLogin) {
            this.isLogin = false;
            console.log(`${this.userName} đã đăng xuất!`);
        }
    }
}

class User extends Account {
    private status: string;

    constructor(id: number, userName: string, password: string, isLogin: boolean, role: string, status: string) {
        super(id, userName, password, isLogin, role);
        this.status = status;
    }

    public login(): void {
        if (this.status === "active") {
            super.login();
        } else if (this.status === "banned") {
            console.log(`Tài khoản ${this.userName} đã bị khóa!`);
        }
    }

    public setStatus(status: string): void {
        this.status = status;
    }

    public getStatus(): string {
        return this.status;
    }
}

class Admin extends Account {
    constructor(id: number, userName: string, password: string, isLogin: boolean, role: string) {
        super(id, userName, password, isLogin, role);
    }

    public banUser(user: User): void {
        user.setStatus("banned");
        console.log(`Tài khoản ${user.userName} đã bị khóa!`);
    }
}

const user1 = new User(1, "user1", "password123", false, "user", "active");
console.log(`Trạng thái ban đầu của ${user1.userName}: ${user1.getStatus()}`);
user1.login();
const admin1 = new Admin(2, "admin1", "adminpass", false, "admin");
admin1.banUser(user1);
console.log(`Trạng thái sau khi bị khóa của ${user1.userName}: ${user1.getStatus()}`);
user1.login(); 
user1.logout(); 