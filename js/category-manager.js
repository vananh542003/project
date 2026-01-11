

// Các phần tử trong DOM
const formCategory = document.querySelector("#form-add-category");
const categoryCodeInput = document.querySelector("#category-code");
const categoryNameInput = document.querySelector("#category-name");
const tbodyElement = document.querySelector("#tbody");
const searchInput =document.querySelector(".searchInput")
// Lấy ra danh sách các radio có name=status

const categoryStatues = document.querySelectorAll("input[name=status]");
let categoryStatusValue = "active";

let editingId = null; 


// Mảng chứa danh sách danh mục
let categories = JSON.parse(localStorage.getItem("categories")) || [];

// Lắng nghe sự kiện thay đổi khi người dùng chọn trạng thái
categoryStatues.forEach(function (item) {
  //   Lắng nghe sự kiện khi người dùng change
  item.addEventListener("change", function (event) {
    // Input nào được checked, thì sẽ lấy giá trị của input đó
    if (event.target.checked) {
      categoryStatusValue = event.target.value;
    }
  });
});


// Hàm mở model thêm mới/ cập nhật danh mục
function handleShowModal() {
  // Thay đổi style để hiển thị form thêm mới danh mục
  formCategory.style.display = "flex";
}

// Hàm đóng modal thêm mới / cập nhật danh mục
function handleCloseModal() {
  // Thay đổi style để ẩn form thêm mới danh mục
  formCategory.style.display = "none";
}


// Hàm submit form
function handleSubmit(event) {
  // Ngăn chặn sự kiện load lại trang khi submit form
  event.preventDefault();
  

  //   Validate dữ liệu đầu vào
  if (!categoryCodeInput.value) {
    alert("Mã danh mục không được để trống");
    return;
  }

  if (!categoryNameInput.value) {
    alert("Tên danh mục không được để trống");
    return;
  }

  // Chuyển đổi tất cả dữ liệu từ input thành 1 đối tượng
  if (editingId === null) {
    // ===== THÊM =====
    const newCategory = {
      id: Math.ceil(Math.random() * 10000000),
      name: categoryNameInput.value,
      code: categoryCodeInput.value,
      status: categoryStatusValue,
    };
    categories.unshift(newCategory);
  } else {
    // ===== SỬA =====
    const index = categories.findIndex(c => c.id === editingId);
    if (index !== -1) {
      categories[index].code = categoryCodeInput.value;
      categories[index].name = categoryNameInput.value;
      categories[index].status = categoryStatusValue;
    }
    editingId = null; 
  }
  

  // Lưu trữ dữ liệu lên localStorage
  localStorage.setItem("categories", JSON.stringify(categories));

  //   Reset giá trị trong Form
  categoryNameInput.value = "";
  categoryCodeInput.value = "";
  document.querySelector("input[name=status][value=active]").checked = true;

  // Đóng form
  handleCloseModal();

  
  //  Render lại danh sách mới nhất
  renderCategories();
  alert("da cap nhap thanh cong ")
  
}

// Hàm render danh sách danh mục
function renderCategories() {
  // Xóa tbody cũ
  tbodyElement.innerHTML = "";

  // Duyệt qua mảng categories
  categories.forEach(function (category) {
    // Convert trạng thái từ tiếng anh sang tiếng việt
    const statusText =
      category.status === "active" ? "Đang hoạt động" : "Ngừng hoạt động";
    // Tạo 1 thẻ tr
    const trElement = document.createElement("tr");

    trElement.innerHTML = `
        <td>${category.code}</td>
        <td>${category.name}</td>
        <td>${statusText}</td>
       <td>
        <button onclick="handleEdit(${category.id})">Sửa</button>
        <button onclick="handleDelete(${category.id})">Xóa</button>
      </td>
    `;

    // Gán từng thẻ tr đã có dữ liệu vào trong tbody
    tbodyElement.appendChild(trElement);
  });
}

// Sua
function handleEdit(id) {
    const category = categories.find(c => c.id === id);
    if (!category) return;
  
    categoryCodeInput.value = category.code;
    categoryNameInput.value = category.name;
    categoryStatusValue = category.status;
  
    document.querySelector(
      `input[name=status][value=${category.status}]`
    ).checked = true;
  
    editingId = id;
    handleShowModal();
  }
  
  //  Xoas
  function handleDelete(id) {
    const isConfirm = confirm(" ban co chac muon xoa khong  be");
    if (!isConfirm) return;
  
    categories = categories.filter(c => c.id !== id);
    localStorage.setItem("categories", JSON.stringify(categories));
    renderCategories();
  }
  // tìm kiếm danh mục theo mã 
  searchInput.addEventListener("input", function () {
    const keyword = searchInput.value.toLowerCase();
    const rows = tbodyElement.querySelectorAll("tr");// lấy tất cả biến trong ô tr 
  
    rows.forEach((row) => {
      const text = row.innerText.toLowerCase(); // để mục tìm kiếm không phân biệt viết hoa hay thường 
  
      if (text.includes(keyword)) {
        row.style.display = "";
      } else {
        row.style.display = "none";
      }
      /*  rows.forEach((row) => {
            const nameCell = row.children[1]; // nếu chỉ muốn tìm kiếm 1 côt vd cột tên 
            const nameText = nameCell.innerText.toLowerCase();
            row.style.display = nameText.includes(keyword) ? "" : "none";
      
    }); */
        
    });
  });

  // lọc trạng thái hoạt động  
  const filterStatus = document.getElementById("filterStatus");

filterStatus.addEventListener("change", function () {
  const selectedStatus = filterStatus.value;
  const rows = tbodyElement.querySelectorAll("tr");

  rows.forEach((row) => {
    const statusText = row.children[2].innerText.toLowerCase();

    if (selectedStatus === "all") {
      row.style.display = "";
    } else if (
      selectedStatus === "active" &&
      statusText.includes("đang")
    ) {
      row.style.display = "";
    } else if (
      selectedStatus === "inactive" &&
      statusText.includes("ngừng")
    ) {
      row.style.display = "";
    } else {
      row.style.display = "none";
    }
  });
});

  
  

renderCategories();



  
  