let note_card = localStorage.getItem("list_card")
  ? JSON.parse(localStorage.getItem("list_card"))
  : [];

const toggle_darkmode = document.getElementById("toggle");
const dialog = document.getElementById("dialog");
const dialogForm = document.getElementById("dialog_form");
const notesList = document.getElementById("notes_list");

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

dialogForm.addEventListener("submit", function (e) {
  e.preventDefault();
  //tạo biến cho id title để lấy giá trị không chứa khoảng trắng
  const title = document.getElementById("title").value.trim();
  //tạo biến cho id content để lấy giá trị không chưa khoảng trắng
  const content = document.getElementById("content").value.trim();
  //tạo note mới với gồm title, content, id được lấy từ thời gian thực
  const note = {
    id: Date.now(),
    title,
    content,
  };
  console.log("note", note);
  note_card.push(note);
  saveNoteCard();
  closeDialog();
  renderNoteCard();
});



//tạo function lấy list_card từ localStorage render vào notesList
function renderNoteCard() {
  //kiểm tra list_card trong localStorage, nếu rỗng thì nodeList có text = "rỗng"
  if (note_card.length === 0) {
    notesList.innerHTML = `
    <div class="notes__list-empty">
          <h2>No notes yet</h2>
          <p>Create your fist note to get started!</p>
          <button class="button button--primary" onClick="openDialog()">
            + Add Your Fist Note
          </button>
        </div>`
  } else {
    notesList.innerHTML = note_card
      .map((note) => {
        return `
      <article id="card-${note.id}" class="note-card">
      <div class="card__title">
        <h2 class="note-card__title">${note.title}</h2>
        <div class="card__title-right">
          <div class="card__title-edit" onclick="openDialogEdit(${note.id})">
            <svg width="24" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M100.4 417.2C104.5 402.6 112.2 389.3 123 378.5L304.2 197.3L338.1 163.4C354.7 180 389.4 214.7 442.1 267.4L476 301.3L442.1 335.2L260.9 516.4C250.2 527.1 236.8 534.9 222.2 539L94.4 574.6C86.1 576.9 77.1 574.6 71 568.4C64.9 562.2 62.6 553.3 64.9 545L100.4 417.2zM156 413.5C151.6 418.2 148.4 423.9 146.7 430.1L122.6 517L209.5 492.9C215.9 491.1 221.7 487.8 226.5 483.2L155.9 413.5zM510 267.4C493.4 250.8 458.7 216.1 406 163.4L372 129.5C398.5 103 413.4 88.1 416.9 84.6C430.4 71 448.8 63.4 468 63.4C487.2 63.4 505.6 71 519.1 84.6L554.8 120.3C568.4 133.9 576 152.3 576 171.4C576 190.5 568.4 209 554.8 222.5C551.3 226 536.4 240.9 509.9 267.4z"/></svg>
          </div>
          <div class="card__title-close" onclick="deleteNote(${note.id})">
            <svg
                width="24"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 640 640"
              >
                <path
                  d="M183.1 137.4C170.6 124.9 150.3 124.9 137.8 137.4C125.3 149.9 125.3 170.2 137.8 182.7L275.2 320L137.9 457.4C125.4 469.9 125.4 490.2 137.9 502.7C150.4 515.2 170.7 515.2 183.2 502.7L320.5 365.3L457.9 502.6C470.4 515.1 490.7 515.1 503.2 502.6C515.7 490.1 515.7 469.8 503.2 457.3L365.8 320L503.1 182.6C515.6 170.1 515.6 149.8 503.1 137.3C490.6 124.8 470.3 124.8 457.8 137.3L320.5 274.7L183.1 137.4z"
                />
              </svg>
          </div>
        </div>
      </div>
      <p class="note-card__content">${note.content}</p>
    </article>
    `;
      })
      .join("");
  }
}
renderNoteCard();

//tạo function deleteNote
//xóa note có id trùng id trong id của list_note trong localstorage
function deleteNote(id) {
  note_card = note_card.filter((note) => note.id !== id);
  saveNoteCard();
  renderNoteCard();
}


function closeDialog() {
  dialog.close();
  dialogForm.reset();
}
function openDialog() {
  dialog.showModal();
}
//tạo function lưu note_card
function saveNoteCard() {
  localStorage.setItem("list_card", JSON.stringify(note_card));
}

//viết sự kiện submit cho dialogForm

