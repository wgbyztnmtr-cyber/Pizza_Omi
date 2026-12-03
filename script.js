
const quantity = document.getElementById("quantity");
const total = document.getElementById("total");

quantity.addEventListener("input", function () {
  const count = Math.max(1, Number(quantity.value) || 1);
  total.textContent = "الإجمالي: " + (count * 55) + " ريال";
});

function orderPizza() {
  const name = document.getElementById("customerName").value.trim();
  const customerPhone = document.getElementById("customerPhone").value.trim();
  const city = document.getElementById("city").value.trim();
  const district = document.getElementById("district").value.trim();
  const address = document.getElementById("address").value.trim();

  const count = Number(quantity.value);

  if (!name || !customerPhone || !city || !district || !address ||
      !Number.isInteger(count) || count < 1) {
    alert("فضلاً أكمل جميع البيانات");
    return;
  }

  const price = count * 55;

  const message = `
🍕 طلب جديد من بيتزا أمي

اسم العميلة: ${name}
رقم الجوال: ${customerPhone}
عدد البوكسات: ${count}
عدد القطع: ${count * 24}
الإجمالي: ${price} ريال

المدينة: ${city}
الحي: ${district}
العنوان: ${address}

بانتظار تأكيد الطلب ❤️
`;

  const phone = "966531699216";
  const url = "https://wa.me/" + phone +
    "?text=" + encodeURIComponent(message);

  window.open(url, "_blank");
}
