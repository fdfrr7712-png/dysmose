// ======================== API CONFIG & INITIALIZATION ========================
const API_BASE = "http://127.0.0.1/Student-api";

document.addEventListener("DOMContentLoaded", function () {
  loadStudents();
  loadStudyPayments(); // ហៅមុខងារ Study Payment
  loadPaymentBooks();  // ហៅមុខងារ Payment Books
});

// ======================== LOGIN & NAVIGATION ========================
document.getElementById("form").addEventListener("submit", function (e) {
  e.preventDefault();
  let user = document.getElementById("username").value;
  let password = document.getElementById("password").value;

  if (user === "admin" && password === "123") {
    document.getElementById("form").style.display = "none";
    document.getElementById("Content").style.display = "block";
  } else {
    document.getElementById("result").textContent = " Your Password incorrect please agian !";
  }
});

function showPage(pageId) {
  const pages = document.querySelectorAll(".page");
  pages.forEach((p) => p.classList.add("hidden"));
  document.getElementById(pageId).classList.remove("hidden");
}

// ======================== STUDENT CRUD ========================
let students = JSON.parse(localStorage.getItem("students")) || [];

async function loadStudents() {
  try {
    const res = await fetch(`${API_BASE}/student_info.php`);
    const data = await res.json();

    if (data.success) {
      students = (data.data || []).map(s => ({
        id: s.id || s.studentID || '',
        name: s.studentName || '',
        gender: s.studentGender || '',
        dob: s.studentDob || '',
        contact: s.studentPhone || '',
        address: s.studentAddress || '',
        Class: s.studentClass || '',
        grade: s.studentGrade || ''
      }));

      updateStudentTable();
      summaryRegister();
    }
  } catch (err) {
    console.error("Load students error:", err);
  }
}

document.getElementById("student-form").addEventListener("submit", async function (e) {
  e.preventDefault();

  let studentname = document.getElementById("student-name").value.trim();
  let studentdob = document.getElementById("student-dob").value;
  let studentGender = document.getElementById("student-gender").value;
  let studentPhonenum = document.getElementById("student-contact").value.trim();
  let studentAddress = document.getElementById("student-address").value;
  let studentGrade = document.getElementById("studentGrade").value;
  let studentClass = document.getElementById("StudentClass").value;

  if (
    studentname === "" ||
    studentdob === "" ||
    studentGender === "" ||
    studentPhonenum === "" ||
    studentAddress === "" ||
    studentGrade === "" ||
    studentClass === ""
  ) {
    alert("សូមបំពេញព័ត៌មានអោយគ្រប់!");
    return;
  }

  const url = `${API_BASE}/student_info.php`;
  const postData = {
    studentName: studentname,
    studentGender: studentGender,
    studentDob: studentdob,
    studentPhone: studentPhonenum,
    studentAddress: studentAddress,
    studentClass: studentClass,
    studentGrade: studentGrade
  };

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(postData)
    });

    const data = await response.json();
    console.log("API Response:", data);

    const outputDiv = document.getElementById("output");
    if (outputDiv) {
      outputDiv.innerHTML = `
              <p><strong>Status:</strong> ${data.success ? 'Success' : 'Failed'}</p>
              <p><strong>Message:</strong> ${data.message || 'No message'}</p>
              ${data.data && data.data.id ? `<p><strong>New Post ID:</strong> ${data.data.id}</p>` : ""}`;
    }

    if (data.success) {
      alert("បញ្ចូលទិន្នន័យទៅកាន់ API ជោគជ័យ!");
    }
  } catch (error) {
    console.error("Error:", error);
    if (document.getElementById("output")) {
      document.getElementById("output").textContent = "Error: " + error.message;
    }
  }

  const student = {
    id: students.length + 1,
    name: studentname,
    dob: studentdob,
    gender: studentGender,
    contact: studentPhonenum,
    address: studentAddress,
    grade: studentGrade,
    Class: studentClass,
  };

  students.push(student);
  localStorage.setItem("students", JSON.stringify(students));
  alert("save Data in Localstorage");

  updateStudentTable();
  summaryRegister();
  this.reset();
});

function updateStudentTable() {
  const tbody = document.querySelector("#student-table tbody");
  if (!tbody) return;

  tbody.innerHTML = "";
  students.forEach((s, index) => {
    const tr = document.createElement("tr");
    tr.classList.add("text-black", "hover:bg-white/10");
    tr.innerHTML = `
      <td class="border px-2 py-1 text-center dark:text-white dark:bg-black">${s.id}</td>
      <td class="border px-2 py-1 text-center dark:text-white dark:bg-black">${s.name}</td>
      <td class="border px-2 py-1 text-center dark:text-white dark:bg-black">${s.gender}</td>
      <td class="border px-2 py-1 text-center dark:text-white dark:bg-black">${s.dob}</td>
      <td class="border px-2 py-1 text-center dark:text-white dark:bg-black">${s.contact}</td>
      <td class="border px-2 py-1 text-center dark:text-white dark:bg-black">${s.address}</td>
      <td class="border px-2 py-1 text-center dark:text-white dark:bg-black">${s.Class}</td>
      <td class="border px-2 py-1 text-center dark:text-white dark:bg-black">${s.grade}</td>
      <td class="border px-2 py-1 text-center dark:text-white dark:bg-black">
        <button class="py-1 px-2 border hover:border-none rounded-md text-yellow-500 hover:text-black hover:bg-orange-500 cursor-pointer" onclick="Edit(${index})">
          កែប្រែ <i class="fa-regular fa-pen-to-square"></i>
        </button>
        <button class="py-1 px-2 border rounded-md text-red-500 hover:bg-red-500 hover:text-white font-bold cursor-pointer" onclick="deleteStudent(${index})"> 
          <i class="fa-regular fa-trash-can"></i> លុប
        </button>
      </td>`;
    tbody.appendChild(tr);
  });
}

function deleteStudent(index) {
  students.splice(index, 1);
  localStorage.setItem("students", JSON.stringify(students));
  updateStudentTable();
  summaryRegister();
}

function Edit(index) {
  let Editname = prompt("Edite name", students[index].name);
  let EditGender = prompt("Edite Gender", students[index].gender);
  let EditDob = prompt("Edite DateBirt", students[index].dob);
  let EditPhone = prompt("Edite Phone", students[index].contact);
  let EditAdrees = prompt("Edite Adress", students[index].address);
  let Editeclass = prompt("Edie Class :", students[index].Class);
  let EditeGrad = prompt("Edite Grade:", students[index].grade);

  if (Editname !== null) students[index].name = Editname;
  if (EditGender !== null) students[index].gender = EditGender;
  if (EditDob !== null) students[index].dob = EditDob;
  if (EditPhone !== null) students[index].contact = EditPhone;
  if (EditAdrees !== null) students[index].address = EditAdrees;
  if (Editeclass !== null) students[index].Class = Editeclass;
  if (EditeGrad !== null) students[index].grade = EditeGrad;

  localStorage.setItem("students", JSON.stringify(students)); //Store in Localstorage
  updateStudentTable();
}

function summaryRegister() {
  let totalRegister = students.length;
  const sEl = document.getElementById("Students");
  if (sEl) { sEl.innerText = totalRegister; }
}

                     //  STUDENT PAYMENT STUDY 
let PayementStudy = JSON.parse(localStorage.getItem("PayementStudy")) || [];

// មុខងារទាញទិន្នន័យពី API ផ្នែក Study Payments
async function loadStudyPayments() {
  try {
    const res = await fetch(`${API_BASE}/payment-study.php`);

    if (!res.ok) {
      throw new Error("API មានបញ្ហា: " + res.status);
    }

    const data = await res.json();
    let items = data.data || data || [];

    if (Array.isArray(items)) {
      PayementStudy = items.map(p => ({
        id: p.id || p.ID || '',
        studentId: p.StudentID || p.studentID || p.student_id || '',
        name: p.studentName || p.name || '',
        Grad: p.Grade || p.Grad || '',
        Clas: p.Class || p.Clas || '',
        payment: p.Book || p.Per || p.paymentYear || p.payment || '',
        price: p.Price || p.price || '',
        date: p.Date || p.date || '',
        status: p.status || ''
      }));

      localStorage.setItem("PayementStudy", JSON.stringify(PayementStudy));

      updatePaymentStudent();
      updateSummaries();
    } else {
      console.error("ទិន្នន័យមិនមែនជា array:", items);
    }

  } catch (err) {
    console.error("Load StudyPayment error:", err);
  }
}

document.getElementById("Study-form").addEventListener("submit", async function (e) {
  e.preventDefault();

  let studentId = document.getElementById("student-id").value;
  let payment = document.getElementById("Pay-year").value;
  let price = document.getElementById("Price").value;
  let date = document.getElementById("student-Date").value;
  let status = document.getElementById("student-Status").value;
  let Clas = document.getElementById("Clas").value;
  let nameInput = document.getElementById("student-Name").value;
  let Grad = document.getElementById("student-Grade").value;

  const postData = {
    studentId: studentId,
    studentName: nameInput,
    studentGrade: Grad,
    studentClass: Clas,
    paymentYear: payment,
    price: price,
    date: date,
    status: status
  };

  try {
    const response = await fetch(`${API_BASE}/payment-study.php`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(postData)
    });

    const data = await response.json();
    console.log("API Response Study:", data);

    if (data.success) {
      alert("បញ្ចូលទៅ API ជោគជ័យ!");
      await loadStudyPayments();
      this.reset();
      return;
    }

    throw new Error(data.message || "API error");

  } catch (error) {
    console.error("API failed → using localStorage", error);

    const newPayment = {
      id: PayementStudy.length > 0 ? Math.max(...PayementStudy.map(p => p.id || 0)) + 1 : 1,
      studentId: studentId,
      name: nameInput,
      Grad: Grad,
      Clas: Clas,
      payment: payment,
      price: price,
      date: date,
      status: status
    };

    PayementStudy.push(newPayment);
    localStorage.setItem("PayementStudy", JSON.stringify(PayementStudy));

    updatePaymentStudent();
    updateSummaries();

    alert("Save ទៅ LocalStorage (API មិនដំណើរការ)");
    this.reset();
  }
});

function updatePaymentStudent() {
  const tbody = document.querySelector("#study-Payment tbody");
  if (!tbody) return;

  tbody.innerHTML = "";

  PayementStudy.forEach((p, index) => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
            <td class="border px-2 py-1 text-center dark:text-white dark:bg-black">${p.id || index + 1}</td>
            <td class="border px-2 py-1 text-center dark:text-white dark:bg-black">${p.studentId || ''}</td>
            <td class="border px-2 py-1 text-center dark:text-white dark:bg-black">${p.name || p.studentName || ''}</td>
            <td class="border px-2 py-1 text-center dark:text-white dark:bg-black">${p.Grad || p.studentGrade || ''}</td>
            <td class="border px-2 py-1 text-center dark:text-white dark:bg-black">${p.Clas || p.studentClass || ''}</td>
            <td class="border px-2 py-1 text-center dark:text-white dark:bg-black">${p.payment || p.paymentYear || ''}</td>
            <td class="border px-2 py-1 text-center dark:text-white dark:bg-black">${p.price || ''}</td>
            <td class="border px-2 py-1 text-center dark:text-white dark:bg-black">${p.date || ''}</td>
            <td class="border px-2 py-1 text-center dark:text-white dark:bg-black">${p.status || ''}</td>
            <td class="border px-2 py-1 text-center dark:text-white dark:bg-black">
            <button class="py-1 px-2 border hover:border-none rounded-md text-yellow-500 hover:text-black hover:bg-orange-500 cursor-pointer" onclick="Edite(${index})">
                កែប្រែ <i class="fa-regular fa-pen-to-square"></i>
            </button>
                <button class="py-1 px-2 border rounded-md text-red-500 hover:bg-red-500 hover:text-white font-bold cursor-pointer" onclick="deletePayment(${index})"> 
                    <i class="fa-regular fa-trash-can"></i> លុប
                </button>
            </td>
        `;

    tbody.appendChild(tr);
  });
}

function deletePayment(index) {
  PayementStudy.splice(index, 1);
  localStorage.setItem("PayementStudy", JSON.stringify(PayementStudy));
  updatePaymentStudent();
  updateSummaries();
  alert('ការលុបទិន្នន័យបានជោគជ៍យ')
  
}
// មុខងារ Edit
async function Edite(index) {
  const payment = PayementStudy[index];
  if (!payment) return;

  //  ចាប់តម្លៃចាស់មកបង្ហាញ
  let EditstudentId = prompt("Edit Student ID", payment.studentId);
  let EditName = prompt("Edit Name", payment.studentName || payment.name);
  let EditGrade = prompt("Edit Grade", payment.studentGrade || payment.Grad);
  let EditClass = prompt("Edit Class", payment.studentClass || payment.Clas);
  let EditPayment = prompt("Edit Payment", payment.paymentYear || payment.payment);
  let EditPrice = prompt("Edit Price", payment.price);
  let EditDate = prompt("Edit Date", payment.date);
  let EditStatus = prompt("Edit Status", payment.status);

  //  ផ្ទៀងផ្ទាត់ និងអាប់ដេតទិន្នន័យក្នុង Array
  if (EditstudentId !== null) payment.studentId = EditstudentId;
  if (EditName !== null) payment.studentName = payment.name = EditName;
  if (EditGrade !== null) payment.studentGrade = payment.Grad = EditGrade;
  if (EditClass !== null) payment.studentClass = payment.Clas = EditClass;
  if (EditPayment !== null) payment.paymentYear = payment.payment = EditPayment;
  if (EditPrice !== null) payment.price = EditPrice;
  if (EditDate !== null) payment.date = EditDate;
  if (EditStatus !== null) payment.status = EditStatus;

  try {
    // ផ្ញើទិន្នន័យទៅកាន់ Server/API
    if (payment.id) {
      const res = await fetch(`${API_BASE}/payment-study.php?id=${payment.id}`, {
        method: "PUT", // ប្រើ PUT ដើម្បី Update
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payment)
      });

      const data = await res.json();

      if (!data.success) {
        alert("Edit failed: " + data.message);
        return;
      }
    }

    //  រក្សាទុកក្នុង LocalStorage និងបង្ហាញនៅលើអេក្រង់ឡើងវិញ
    PayementStudy[index] = payment;
    localStorage.setItem("PayementStudy", JSON.stringify(PayementStudy));

    updatePaymentStudent();
    updateSummaries();

    alert("ការកែប្រែជោគជ័យ!");

  } catch (error) {
    console.error("Edit error:", error);
  }
}

// មុខងារលុប (Delete)
async function deletePayment(index) {
  const payment = PayementStudy[index];
  if (!payment) return;

  try {
    if (payment.id) {
      const res = await fetch(`${API_BASE}/payment-study.php?id=${payment.id}`, {
        method: "DELETE" // ប្រើ DELETE ដើម្បីលុបលើ Server
      });

      const data = await res.json();

      if (!data.success) {
        alert("លុបមិនជោគជ័យ: " + data.message);
        return;
      }
    }

    PayementStudy.splice(index, 1);
    localStorage.setItem("PayementStudy", JSON.stringify(PayementStudy));

    updatePaymentStudent();
    updateSummaries();

    alert("លុបទិន្នន័យជោគជ័យ!");

  } catch (error) {
    console.error("Delete error:", error);
  }
}

function updateSummaries() {
  let totalIncomeStudy = 0;
  PayementStudy.forEach((p) => {
    const price = parseFloat(p.price);
    if (!isNaN(price)) {
      totalIncomeStudy += price;
    }
  });

  const balancesEl = document.getElementById("balances");
  if (balancesEl) {
    balancesEl.innerText = totalIncomeStudy.toFixed(2);
  }
}

                          //  STUDENT PAYMENT BOOK CRUD 

let payments = JSON.parse(localStorage.getItem("payments")) || [];

async function loadPaymentBooks() {
  try {
    const res = await fetch(`${API_BASE}/payment-books.php`);
    const data = await res.json();

    if (data.success) {
      payments = (data.data || []).map(p => ({
        id: p.id || p.StudentID || '',
        StudentId: p.StudentID || p.studentID || p.studentId || '',
        StudentName: p.studentName || p.StudentName || '',
        Price: p.Price || p.price || '',
        db: p.Date || p.date || p.db || '',
        Book: p.Book || p.book || '',
        Status: p.status || p.Status || ''
      }));
    }
  } catch (err) {
    console.error("Load PaymentBooks error, using local storage instead:", err);
    payments = JSON.parse(localStorage.getItem("payments")) || [];
  }

  updatePaymentTable();
  updateSummary();
}

document.getElementById("Payment-form").addEventListener("submit", async function (e) {
  e.preventDefault();

  let StudentId = document.getElementById("student-ID").value;
  let Price = document.getElementById("student-price").value;
  let db = document.getElementById("dob").value;
  let Book = document.getElementById("student-book").value;
  let Status = document.getElementById("student-status").value;
  let StudentName = document.getElementById("StudentName").value;

  if (StudentId === "" || Price === "" || db === "" || StudentName === "") {
    alert("សូមបំពេញព័ត៌មានអោយគ្រប់!");
    return;
  }

  const postData = {
    studentId: StudentId,
    studentName: StudentName,
    price: Price,
    date: db,
    book: Book,
    status: Status
  };

  try {
    const response = await fetch(`${API_BASE}/payment-books.php`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(postData)
    });

    const data = await response.json();
    console.log("API Response Books:", data);

    if (data.success) {
      alert("បញ្ចូលទិន្នន័យទៅកាន់ API ជោគជ័យ!");
      loadPaymentBooks();
      this.reset();
      return;
    }
  } catch (error) {
    console.error("Error connecting to API, saving to LocalStorage:", error);
  }

  const payment = {
    id: payments.length + 1,
    StudentId: StudentId,
    Price: Price,
    db: db,
    Book: Book,
    Status: Status,
    StudentName: StudentName,
  };

  payments.push(payment);
  localStorage.setItem("payments", JSON.stringify(payments));

  updatePaymentTable();
  updateSummary();
  this.reset();
});

function updatePaymentTable() {
  const tbody = document.querySelector("#student-Payment tbody");
  if (!tbody) return;
  tbody.innerHTML = "";

  payments.forEach((p, index) => {
    const tr = document.createElement("tr");
    tr.classList.add("text-black");
    tr.innerHTML = `
      <td class="border px-2 py-1 text-center dark:text-white dark:bg-black">${p.id || index + 1}</td>
      <td class="border px-2 py-1 text-center dark:text-white dark:bg-black">${p.StudentId}</td>
      <td class="border px-2 py-1 text-center dark:text-white dark:bg-black">${p.StudentName}</td>
      <td class="border px-2 py-1 text-center dark:text-white dark:bg-black">${p.Price}</td>
      <td class="border px-2 py-1 text-center dark:text-white dark:bg-black">${p.db}</td>
      <td class="border px-2 py-1 text-center dark:text-white dark:bg-black">${p.Book}</td>
      <td class="border px-2 py-1 text-center dark:text-white dark:bg-black">${p.Status}</td>
      <td class="border px-2 py-1 text-center dark:text-white dark:bg-black">
        <button class="py-1 px-2 border hover:border-none rounded-md text-yellow-500 hover:text-black hover:bg-orange-500 cursor-pointer" onclick="editPayment(${index})">
          កែប្រែ <i class="fa-regular fa-pen-to-square"></i>
        </button>
        <button class="py-1 px-2 border hover:border-none rounded-md text-red-500 hover:bg-red-500 hover:text-white font-bold cursor-pointer" onclick="deletPayment(${index})">
          <i class="fa-regular fa-trash-can"></i> លុប
        </button>
      </td>`;
    tbody.appendChild(tr);
  });
}

function deletPayment(index) {
  payments.splice(index, 1);
  localStorage.setItem("payments", JSON.stringify(payments));
  updatePaymentTable();
  updateSummary();
}

window.editPayment = function (index) {
  const EditStudentId = prompt("Edite ID", payments[index].StudentId);
  const EditName = prompt("Edite Name", payments[index].StudentName);
  const EditPrice = prompt("Edite Price", payments[index].Price);
  const EditeDB = prompt("Edit Datebirth", payments[index].db);
  const Editbook = prompt("Edite Book", payments[index].Book);
  const Editstatus = prompt("Edite Status", payments[index].Status);

  if (EditStudentId !== null) payments[index].StudentId = EditStudentId;
  if (EditName !== null) payments[index].StudentName = EditName;
  if (EditPrice !== null) payments[index].Price = EditPrice;
  if (EditeDB !== null) payments[index].db = EditeDB;
  if (Editbook !== null) payments[index].Book = Editbook;
  if (Editstatus !== null) payments[index].Status = Editstatus;

  localStorage.setItem("payments", JSON.stringify(payments));
  updatePaymentTable();
  updateSummary();
};

function updateSummary() {
  let totalBalance = 0;
  let totalStudents = payments.length;
  let totalBooks = 0;

  payments.forEach((p) => {
    totalBalance += parseFloat(p.Price) || 0;
    if (p.Book) {
      totalBooks++;
    }
  });

  const bEl = document.getElementById("balance");
  const sEl = document.getElementById("Student");
  const bookEl = document.getElementById("books");
  if (bEl) bEl.innerText = totalBalance.toFixed(2);
  if (sEl) sEl.innerText = totalStudents;
  if (bookEl) bookEl.innerText = totalBooks;

  const summary = {
    totalBalance,
    totalStudents,
    totalBooks,
  };
  localStorage.setItem("summary", JSON.stringify(summary));
}

                      //  Mode Light  //
const toggleBtn = document.getElementById("theme-toggle");
const html = document.documentElement;

if (localStorage.getItem("theme") === "dark") {
  html.classList.add("dark");
  if (toggleBtn) {
    toggleBtn.innerHTML = `<i class="fa-solid fa-sun text-gray-500 dark:text-white "></i>`;
  }
}

if (toggleBtn) {
  toggleBtn.addEventListener("click", () => {
    html.classList.toggle("dark");

    if (html.classList.contains("dark")) {
      localStorage.setItem("theme", "dark");
      toggleBtn.innerHTML = `<i class="fa-solid fa-moon dark:text-black "></i>`;
    } else {
      localStorage.setItem("theme", "light");
      toggleBtn.innerHTML = `<i class="fa-solid fa-sun text-gray-500 dark:text-white "></i>`;
    }
  });
}

// ហៅមុខងារដំបូង
updatePaymentTable();
updateSummary();
updateStudentTable();
summaryRegister();
updatePaymentStudent();
updateSummaries();