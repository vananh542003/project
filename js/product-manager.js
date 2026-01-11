// Load sp 
let products = JSON.parse(localStorage.getItem("products")) || [];
let isEditing = false;


// DOM
const tbody = document.getElementById("tbody");
const form = document.querySelector("#form-add-category form");

// Hiển thị modal
function handleShowModal() {
  document.getElementById("form-add-category").style.display = "block";
}

// Đóng modal
function handleCloseModal() {
  document.getElementById("form-add-category").style.display = "none";
  form.reset();

}


// Thêm / Cập nhật sản phẩm
function handleSubmit(event) {
  event.preventDefault();

  const inputs = form.querySelectorAll("input");
  const statusInput = form.querySelector('input[name="status"]:checked');

  const code = inputs[0].value.trim();
  const name = inputs[1].value.trim();
  const category = inputs[2].value.trim();
  const price = parseFloat(inputs[4].value) || 0;
  const quantity = parseInt(inputs[5].value) || 0;
  const discount = parseFloat(inputs[6].value) || 0;
  const status = statusInput.value;

  if (!code || !name) {
    alert("Mã sản phẩm và tên sản phẩm không được để trống!");
    return;
  }

  const product = { code, name, category, price, quantity, discount, status };
  products.push(product);
    
  saveAndRender();
  isEditing = true;   
  handleCloseModal();
  if (isEditing) {
    alert("cap nhap san pham thanh cong");
    isEditing = false;
  }
}


// Render bảng 
function renderTable() {
  tbody.innerHTML = "";

  products.forEach((p, index) => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${p.code}</td>
      <td>${p.name}</td>
      <td>${p.category}</td>
      <td>${p.price}</td>
      <td>${p.quantity}</td>
      <td>${p.discount}</td>
      <td>${p.status === "active" ? "Đang hoạt động" : "Ngừng hoạt động"}</td>
      <td>
        <button onclick="editProduct(${index})">Sửa</button>
        <button onclick="deleteProduct(${index})">Xoá</button>
      </td>
    `;

    tbody.appendChild(tr);
  });
}

//  Xoá sản phẩm 
function deleteProduct(index) {
  if (confirm("Bạn có chắc muốn xoá sản phẩm này?")) {
    products.splice(index, 1);
    saveAndRender();
  }
}

// Sửa sản phẩm 
function editProduct(index) {
  const p = products[index];
  const inputs = form.querySelectorAll("input");
  const statusActive = form.querySelector('input[value="active"]');
  const statusInactive = form.querySelector('input[value="inactive"]');

  inputs[0].value = p.code;
  inputs[1].value = p.name;
  inputs[2].value = p.category;
  inputs[4].value = p.price;
  inputs[5].value = p.quantity;
  inputs[6].value = p.discount;

  if (p.status === "active") statusActive.checked = true;
  else statusInactive.checked = true;
 
  
  handleShowModal();
  
  // Xoá sản phẩm cũ để submit là cập nhật mới
  products.splice(index, 1);
  
    
  //  Render lại danh sách mới nhất
  renderCategories();
  
  
}

// tìm kiếm sản phẩm 
const searchInput = document.getElementById("searchInput")
searchInput.addEventListener("input",function(){
const keyword = searchInput.value.toLowerCase()
const rows = tbody.querySelectorAll("tr"); // lấy tất cả biến trong ô tr 

rows.forEach((row)=>{
  const text = row.innerText.toLowerCase(); // để mục tìm kiếm không phân biệt viết hoa hay thường 
  
      if (text.includes(keyword)) {
        row.style.display = "";
      } else {
        row.style.display = "none";
      }
})

})

// lọc trạng thái hoạt động  
const filterStatus = document.getElementById("filterStatus");

filterStatus.addEventListener("change", function () {
  const selectedStatus = filterStatus.value;
  const rows = tbody.querySelectorAll("tr");

  rows.forEach((row) => {
    const statusText = row.children[6].innerText.toLowerCase();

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

//  Lưu  localStorage và render lại bảng 
function saveAndRender() {
  localStorage.setItem("products", JSON.stringify(products));
  renderTable();
}


// Render bảng khi load trang 
window.onload = function () {
  renderTable();
};
