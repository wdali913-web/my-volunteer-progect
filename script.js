// 1. تفعيل خاصية طلب المساعدة
const modal = document.getElementById("helpModal");
const helpBtns = document.querySelectorAll(".help-btn");
const closeBtn = document.querySelector(".close");

helpBtns.forEach(btn => {
    btn.onclick = () => {
        modal.style.display = "block";
    }
});

closeBtn.onclick = () => modal.style.display = "none";

document.getElementById("confirmHelp").onclick = function() {
    alert("تم إرسال طلب المساعدة للمتطوع بنجاح!");
    modal.style.display = "none";
}

// 2. تفعيل خاصية التسجيل الجديد
document.getElementById("registrationForm").onsubmit = function(e) {
    e.preventDefault(); // منع الصفحة من إعادة التحميل
    alert("أهلاً بك معنا! تم إنشاء حسابك كمتطوع جديد بنجاح.");
    this.reset(); // مسح البيانات من الخانات بعد التسجيل
};

// إغلاق النافذة عند الضغط خارجها
window.onclick = (event) => {
    if (event.target == modal) modal.style.display = "none";
}