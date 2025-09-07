const toggle_darkmode = document.getElementById("toggle");
const dialog = document.getElementById("dialog");
const openDialog = document.getElementById("openDialog");
const closeDialog = document.getElementById("closeDialog");
//thêm sự kiện toggle class dark-theme vào thẻ body
toggle_darkmode.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");
    //kiểm tra trong body có class dark-them không
    //nêu có thì đổi icon mặt trời, không thì đổi icon mặt trăng
    if (document.body.classList.contains("dark-theme")) {
        //đổi xong thì lưu vào localstorage
        localStorage.setItem("theme", "dark-theme");
    } else {
        localStorage.setItem("theme", "light-theme");
    }
});

//kiểm tra giá trị trong localstorage
if (localStorage.getItem("theme") === "dark-theme") {
    document.body.classList.add("dark-theme");
}

//thêm sự kiện dialog vào button
openDialog.addEventListener("click", () => {
    dialog.showModal();
})
//thêm sự kiện tắt dialog
closeDialog.addEventListener("click", () => {
    dialog.close();
})

