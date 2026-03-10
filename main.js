// كود الجافا سكريبت الخاص بمشروع Loving Homes
// الهدف: التحقق من البيانات (Validation) وتحسين التفاعل

document.addEventListener('DOMContentLoaded', () => {
    console.log("الموقع جاهز للعمل!");

    const form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // جلب البيانات من الفورم
            const name = document.getElementById('petName').value;
            const email = document.getElementById('userEmail').value;

            // التحقق من صحة البيانات (مطلب أساسي في المعايير)
            if (name.length < 2) {
                alert("يرجى إدخال اسم أليفك بشكل صحيح.");
                return;
            }

            if (!email.includes("@")) {
                alert("يرجى إدخال بريد إلكتروني صحيح.");
                return;
            }

            // رسالة تنبيه للمستخدم (Alert Prompt)
            alert("شكراً لك! تم استلام طلبك لـ " + name + ". سنتواصل معك قريباً.");
            form.reset();
        });
    }
});