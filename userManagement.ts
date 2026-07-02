export namespace UserManagement {
  export namespace Admin {
    export class AdminUser {
      name: string;
      email: string;
      isSuperAdmin: boolean;

      constructor(name: string, email: string, isSuperAdmin: boolean = false) {
        this.name = name;
        this.email = email;
        this.isSuperAdmin = isSuperAdmin;
      }

      setSuperAdminStatus(status: boolean): void {
        this.isSuperAdmin = status;
        console.log(
          `Права администратора ${this.name} изменены. SuperAdmin: ${this.isSuperAdmin}`,
        );
      }
    }
  }
}
